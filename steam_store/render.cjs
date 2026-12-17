// Offline art export. Only the authoring tool needs Node and a Chromium browser.
// Nothing in this file is loaded by the game.
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { pathToFileURL } = require("node:url");
const { spawnSync } = require("node:child_process");
const assert = require("node:assert/strict");

const root = path.dirname(__dirname);
const read = file => fs.readFileSync(path.join(root, file), "utf8").trim();
const source = read("index.html");
const scene = source.match(/<svg class="title-art"[^>]*>([\s\S]*?)<\/svg>/)[1];
const emblem = source.match(/<symbol id="emblem"[^>]*>([\s\S]*?)<\/symbol>/)[1];
const lettering = source.match(/<svg viewBox="0 0 567 200"[^>]*>([\s\S]*?)<\/svg>/)[1];
const glyphs = lettering.match(/<path id="lg-n"[\s\S]+?(?=<\/defs>)/)[0];
const [border, control] = lettering.match(/<g class="word-en"[^>]*>([\s\S]+?)<\/g>/)[1].split(/(?=<path d="M360 25)/);
const year = lettering.match(/<g fill="#e2a255"[^>]*>([\s\S]+?)<path opacity/)[1];
const desk = read("steam_store/desk.svg").replace(/^<svg[^>]*>|<\/svg>$/g, "");
const icon = read("desktop/icon.svg");
const sizes = [16,24,32,48,64,128,256];

const layouts = [
  // The three title rows have independent ink bounds. frame = x, y, width, height.
  { type:"main", w:1232, h:706, shot:[-48,-10,1], frame:[67,61,405,331], table:[0,413,1] },
  { type:"header", w:920, h:430, shot:[-80,-58,.79], frame:[44,30,295,222], table:[0,269,.62] },
  { type:"small", w:462, h:174, shot:[-115,-52,.462], frame:[19,16,220,142] },
  { type:"library", w:600, h:900, shot:[-619,248,.96], frame:[67,52,466,317], table:[-36,676,.83] }
];
function place([x,y,s], body) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
}

function logo([x,y,w,h], compact) {
  const row = (y,width,pixels,letters) =>
    `<g transform="translate(0 ${y}) scale(${w/width} ${pixels/72})">${letters}</g>`;
  const lines = row(0,293,h*.304,border) + row(h*.341,676-317,h*.304,`<g transform="translate(-317)">${control}</g>`);
  const number = `<g transform="translate(${w*.155} ${h*.689}) scale(${w*.69/328} ${h*.311/100})">${year}</g>`;
  const bars = [0,.873].map(q=>`<path transform="translate(${q*w} ${.742*h}) scale(${w*.127} ${.19*h})"
    d="M0 0H1V.14H0ZM0 .3H1V.44H0ZM0 .6H1V1H0Z"/>`).join("");
  return `<g transform="translate(${x} ${y})" fill-rule="evenodd">
    <defs><g id="ink">${lines}</g><g id="serial">${number}${bars}</g></defs>
    <g transform="translate(0 ${compact?2:6})" fill="#050b0c"><use href="#ink"/><use href="#serial"/></g>
    <g ${compact?'':'filter="url(#worn)"'}><use href="#ink" fill="#fff1ce"/><use href="#serial" fill="#ffad49"/></g>
  </g>`;
}

function compose({type, w, h, shot, frame, table}) {
  const portrait = type==="library", compact = type==="small";
  const fade = portrait ? `<linearGradient id="shade" x2="0" y2="1">
    <stop stop-color="#091618"/><stop offset=".27" stop-color="#112022"/>
    <stop offset=".385" stop-color="#0b181b" stop-opacity=".85"/><stop offset=".52" stop-color="#12191c" stop-opacity="0"/>
  </linearGradient>` : `<linearGradient id="shade" x2="1" y2="0">
    <stop stop-color="#081315" stop-opacity=".99"/><stop offset="${compact?.39:.22}" stop-color="#0b191c" stop-opacity=".95"/>
    <stop offset="${compact?.52:.37}" stop-color="#0a191b" stop-opacity=".8"/>
    <stop offset="${compact?.73:.548}" stop-color="#132023" stop-opacity="0"/>
  </linearGradient>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w*2}" height="${h*2}" viewBox="0 0 ${w} ${h}">
    <defs>
      ${glyphs}
      <g id="mark">${emblem}</g>
      ${fade}
      <radialGradient id="falloff" cx=".56" cy=".44" r=".73">
        <stop offset=".45" stop-color="#060d11" stop-opacity="0"/><stop offset="1" stop-color="#02080c" stop-opacity=".87"/>
      </radialGradient>
      <filter id="worn" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".29" numOctaves="4" seed="71" result="fleck"/>
        <feColorMatrix type="matrix" in="fleck" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 6 0 0 0 -1.17" result="opacity"/>
        <feComposite in="SourceGraphic" in2="opacity" operator="in"/>
      </filter>
    </defs>
    <rect width="100%" height="100%" fill="#132428"/>
    ${place(shot,scene)}
    <rect width="100%" height="100%" fill="url(#shade)"/>
    <rect width="100%" height="100%" fill="url(#falloff)"/>
    ${table?place(table,desk):""}
    ${logo(frame,compact)}
  </svg>`;
}

// One private headless render pass for all sizes. Downsample the artwork,
// then add stable monochrome print grain at the final resolution.
function rasterize() {
  const results=[];
  for (const image of document.images) {
    if (!image.naturalWidth) throw Error("SVG load failed");
    const {w,h,art}=image.dataset;
    const canvas=document.createElement("canvas");
    canvas.width=+w;
    canvas.height=+h;
    const ctx=canvas.getContext("2d", {alpha:!art});
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(image,0,0,+w,+h);
    if (art) {
      const pixels=ctx.getImageData(0,0,+w,+h);
      let seed=2048;
      function random() {
        seed=(Math.imul(1664525,seed)+1013904223)>>>0;
        return seed/4294967296;
      }
      const data=pixels.data;
      for(let i=0; i<data.length; i+=4) {
        const k=(random()+random()-1)*(w<500?8:15);
        for(let c=0;c<3;c++) data[i+c]+=k;
      }
      ctx.putImageData(pixels,0,0);
    }
    results.push(canvas.toDataURL("image/png").split(",")[1]);
  }
  document.body.textContent=JSON.stringify(results);
}

function render(images) {
  const browser = [process.env.CHROME_PATH,
    process.env.ProgramFiles+"/Google/Chrome/Application/chrome.exe",
    process.env["ProgramFiles(x86)"]+"/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","/usr/bin/google-chrome","/usr/bin/chromium"
  ].find(p=>p && fs.existsSync(p));
  assert(browser,"Set CHROME_PATH to a local Chrome/Edge executable.");
  const markup=images.map(({svg,w,h,art})=>
    `<img data-w="${w}" data-h="${h}" data-art="${art?'yes':''}" src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}">`
  ).join("");
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),"border-art-"));
  try {
    const page=path.join(dir,"art.html");
    fs.writeFileSync(page,`<!doctype html><html><head><meta charset="utf-8"><script>window.onload=${rasterize.toString()}</script></head><body>${markup}</body></html>`);
    const result=spawnSync(browser,["--headless","--disable-gpu","--disable-background-networking","--no-first-run",
      "--no-default-browser-check","--user-data-dir="+path.join(dir,"profile"),"--dump-dom",pathToFileURL(page).href],
      {encoding:"utf8",maxBuffer:32*1024*1024,timeout:60000,windowsHide:true});
    if(result.error) throw result.error;
    const matches=result.stdout.match(/<body>(\[.*?\])<\/body>/);
    assert(matches,"Cannot render artwork. " + result.status + " " + result.stdout.slice(-180) + result.stderr.slice(-500));
    const buffers=JSON.parse(matches[1]).map(b=>Buffer.from(b,"base64"));
    assert.equal(buffers.length,images.length);
    for(const [i,b] of buffers.entries()){
      assert.equal(b.toString("hex",0,8),"89504e470d0a1a0a");
      assert.equal(b.readUInt32BE(16),images[i].w);
      assert.equal(b.readUInt32BE(20),images[i].h);
    }
    return buffers;
  } finally {
    if(path.dirname(dir)===path.resolve(os.tmpdir()) && /^border-art-\w{6}$/.test(path.basename(dir)))
      fs.rmSync(dir,{recursive:true,force:true,maxRetries:5});
  }
}

// ICO directory followed by independent 32-bit PNGs, including a 256px shell icon.
function ico(pngs) {
  const directory=Buffer.alloc(6+16*pngs.length);
  directory.writeUInt16LE(1,2);
  directory.writeUInt16LE(pngs.length,4);
  let offset=directory.length;
  pngs.forEach((png,i)=>{
    const start=6+i*16;
    directory[start]=directory[start+1]=sizes[i]%256;
    directory.writeUInt16LE(1,start+4);
    directory.writeUInt16LE(32,start+6);
    directory.writeUInt32LE(png.length,start+8);
    directory.writeUInt32LE(offset,start+12);
    offset+=png.length;
  });
  return Buffer.concat([directory,...pngs]);
}

const art=layouts.map(l=>({svg:compose(l),w:l.w,h:l.h,art:true}));
const buffers=render(art.concat(sizes.map(n=>({svg:icon,w:n,h:n}))));
fs.mkdirSync(path.join(__dirname,"capsules"),{recursive:true});
for (const {type,w,h} of layouts) {
  const file=`${type}_capsule_${w}x${h}.png`;
  fs.writeFileSync(path.join(__dirname,"capsules",file),buffers.shift());
  console.log(file);
}
fs.writeFileSync(path.join(root,"desktop/icon.png"),buffers.at(-1));
fs.writeFileSync(path.join(root,"desktop/icon.ico"),ico(buffers));
console.log("icon.ico",sizes);
