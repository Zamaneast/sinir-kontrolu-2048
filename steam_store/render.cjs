// Offline art export. Only the authoring tool needs Node and a Chromium browser.
// Nothing in this file is loaded by the game.
// node steam_store/render.cjs          — all store images and Windows icons
// node steam_store/render.cjs --extra  — library hero, logo, vertical capsule and page background
// node steam_store/render.cjs --icons  — Steam client and shortcut icons only
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { pathToFileURL } = require("node:url");
const { spawnSync } = require("node:child_process");
const assert = require("node:assert/strict");
const { checkPng, checkJpeg } = require("../scripts/check-image.cjs");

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

const worn = `<filter id="worn" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".29" numOctaves="4" seed="71" result="fleck"/>
        <feColorMatrix type="matrix" in="fleck" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 6 0 0 0 -1.17" result="opacity"/>
        <feComposite in="SourceGraphic" in2="opacity" operator="in"/>
      </filter>`;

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
      ${worn}
    </defs>
    <rect width="100%" height="100%" fill="#132428"/>
    ${place(shot,scene)}
    <rect width="100%" height="100%" fill="url(#shade)"/>
    <rect width="100%" height="100%" fill="url(#falloff)"/>
    ${table?place(table,desk):""}
    ${logo(frame,compact)}
  </svg>`;
}


// Continue the wall to the east, in the title artwork's coordinate system.
// The observation gallery and its apron meet the original retaining wall at x=1280.
const gallery = `
<defs>
  <linearGradient id="flank" x1="0" y1=".55" x2=".94" y2=".19">
    <stop stop-color="#253737"/><stop offset=".47" stop-color="#3a4540"/><stop offset="1" stop-color="#172527"/>
  </linearGradient>
  <linearGradient id="shutter" x1=".02" y1="1" x2=".94" y2="0">
    <stop stop-color="#ffad55"/><stop offset=".39" stop-color="#8c5735"/><stop offset="1" stop-color="#382f22"/>
  </linearGradient>
  <pattern id="slats" width="11" height="7" patternUnits="userSpaceOnUse">
    <path fill="#172528" d="M0 0H11V2H0Z"/><path fill="#6a6350" d="M0 3H11V4H0Z"/>
  </pattern>
</defs>
<path fill="#283537" d="M1279 0H2164V720H1279Z"/>
<path fill="url(#flank)" d="M1272 53L1449 0H2164V675L1275 538Z"/>
<path fill="url(#t3-stain)" opacity=".68" transform="translate(1278 88) skewY(-14) scale(1.5)" d="M0 0H600V452H0Z"/>
<path fill="#142325" d="M1279 26L1364 0H1596L1279 93Z M1264 288L2162 176V417L1274 373Z"/>
<path fill="#293736" d="M1278 47L1423 0H1550L1279 78Z"/>
<path fill="#877858" d="M1278 40L1398 0H1420L1279 48Z"/>
<path fill="#17272a" d="M1440 40L1532 0H1590L1665 575 1526 560Z M1946 0H2060L2145 614 2017 616Z"/>
<path fill="#4f5449" d="M1440 40L1454 35 1563 557 1537 551Z M1946 0H1960L2020 432Z"/>
<path fill="#142326" d="M1266 166L1277 94 1318 80 1370 348 1444 525 1285 569Z"/>
<path fill="#404943" d="M1269 102L1296 94 1326 257 1312 263Z M1279 265L1335 245 1398 511 1325 541Z"/>
<path fill="#1d2b2d" d="M1292 261L1333 249 1412 506 1380 517Z"/>
<path fill="#162427" d="M1259 256L1289 248 1325 463 1255 484 1276 317Z"/>
<path fill="#4a5048" d="M1261 258L1278 254 1291 314 1270 474 1256 479 1276 315Z"/>
<path stroke="#0b1a1e" stroke-width="7" fill="none" d="M1357 56L1395 302 1477 510M1373 51L1412 305 1492 506"/>
<path stroke="#786345" stroke-width="2" fill="none" d="M1353 57L1391 303 1473 510M1369 51L1408 305 1488 506"/>
<path fill="#0e1a1b" d="M1358 141L1396 135 1400 143 1359 150ZM1385 277L1414 270 1416 282 1387 286Z"/>

<!-- Amber observation gallery, windows recessed under a steel awning. -->
<path fill="#101e21" d="M1469 146L2072 41 2126 71 2156 315 1510 332Z"/>
<path fill="#64614e" d="M1469 146L2072 41 2087 52 1472 159Z"/>
<path fill="#29393a" d="M1486 161L2077 61 2123 277 1519 294Z"/>
<path fill="url(#shutter)" d="M1499 173L1951 102 1966 243 1515 269Z"/>
<path fill="url(#slats)" d="M1754 130L1951 102 1961 200 1764 223Z M1984 92L2069 78 2106 243 2003 249Z"/>
<path fill="#f4b162" d="M1521 246L1685 229 1677 234 1596 244 1541 252Z M1782 224L1958 206 1960 210 1783 228Z"/>
<path fill="#142529" d="M1488 164L1977 88 1978 106 1511 199 1525 262 1989 233 1991 253 1510 279Z
 M1565 156L1578 155 1594 265 1581 267Z M1651 142L1666 137 1681 264 1666 263Z M1733 132L1758 129 1775 257 1747 257Z M1842 112L1855 112 1870 249 1854 250Z
 M1500 212L1968 149 1969 154 1500 218Z"/>
<path fill="#2a2a24" d="M1610 267L1613 247 1628 234 1626 223 1621 222 1622 210 1627 205 1641 204 1646 214 1642 216 1644 222 1641 226 1642 234 1655 242 1657 263Z M1687 263V225L1723 221 1730 260Z"/>
<path fill="#f8ba68" opacity=".38" d="M1520 260L1546 192 1567 188 1531 259Z M1591 253L1617 181 1621 181 1596 253Z"/>
<path fill="#101d20" d="M1438 123L2075 0H2164V25L1464 167Z M1486 298L2163 264V328L1500 331Z"/>
<path fill="#665d47" d="M1438 123L2064 0H2091L1441 131Z M1486 298L2163 264V270L1487 303Z"/>
<path fill="#233133" d="M1490 305L2163 272V298L1496 321Z"/>
<path fill="#111f22" d="M1522 327L1639 321 1544 403Z M1837 324L2014 319 1852 437Z"/>
<path fill="none" stroke="#0f1d20" stroke-width="6" d="M1484 301L1468 217 2130 132 2155 271M1474 250L2154 182M1541 208L1555 301M1685 189L1702 293M1826 171L1844 284M1991 150L2014 276"/>
<path stroke="#b48750" stroke-width="1.4" d="M1470 214L1699 185M1706 184L2042 141"/>
<path fill="none" stroke="#0e1c20" stroke-width="4" d="M1265 -20Q1421 282 1609 -15M1324 -20Q1495 239 1676 -17M1529 1Q1904 289 2166 73"/>
<path fill="none" stroke="#0a171a" stroke-width="9" d="M1349 -21Q1714 254 1831 -24M1688 15Q1921 208 2170 22"/>
<ellipse cx="1491" cy="289" rx="32" ry="17" fill="url(#t3-glow)" opacity=".66"/>
<path fill="#ff6634" d="M1482 289L1499 287 1501 291 1484 293Z"/>
<path fill="#1b292b" d="M1279 473L1665 349 2159 339V720H1279Z"/>
<path fill="#42463f" d="M1279 487L1666 363 1675 381 1279 509Z"/>
<path fill="#0f1b1e" d="M1313 473L1684 350 1743 386 1648 719H1315Z"/>
<path fill="#111f20" d="M1218 497L1478 410 1661 367 1622 720H1218Z"/>
<path fill="#474b40" d="M1194 514L1666 363 1675 381 1194 538Z"/>
<path fill="#343b35" d="M1202 617L1617 497 1612 527 1202 639Z"/>
<path fill="url(#t3-stripes)" opacity=".78" transform="translate(1041 595) skewY(-18) skewX(-14)" d="M184 0H620V44H184Z"/>
<path fill="#0d1a1d" d="M1189 649L1540 568 1512 720H1189Z"/>
`;

// The two printed paths are the paint and the chips in the "07" stencil.
function panorama() {
  const gate = /<path [^>]*transform="matrix\(1 -\.09 -\.04 1 969 337\)"[^>]*\/>/g;
  assert.equal(scene.match(gate)?.length, 2, "Check the source gate stencil.");
  return scene.replace(gate, "") + gallery;
}

function extraLayouts() {
  const wide = panorama();
  const exportArt = (name, w, h, body, transparent=false) => ({
    file: `${name}_${w}x${h}.png`, w, h, art:!transparent,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w*2}" height="${h*2}" viewBox="0 0 ${w} ${h}">
      <defs>
        ${glyphs}${worn}
        <g id="mark">${emblem}</g>
        <radialGradient id="shadow" cx=".48" cy=".45" r=".69">
          <stop offset=".25" stop-color="#041315" stop-opacity="0"/>
          <stop offset="1" stop-color="#02090c" stop-opacity=".76"/>
        </radialGradient>
      </defs>
      ${body}
    </svg>`
  });
  const shade = '<rect width="100%" height="100%" fill="url(#shadow)"/>';
  // The lighted seam on the door lands at (1965,660), inside Steam's center crop.
  // A separate, movable library logo can occupy the dark lower-left corner.
  const hero = `
    ${place([0,-20,3840/2160],wide)}
    <linearGradient id="corner" x1="0" y1="1" x2=".5" y2=".46">
      <stop stop-color="#021014" stop-opacity=".93"/><stop offset="1" stop-color="#0d1819" stop-opacity="0"/>
    </linearGradient>
    <rect width="100%" height="100%" fill="url(#corner)"/>
    <g transform="translate(3885 700) scale(-1.97 1.97)">${desk}</g>
    ${shade}`;
  const vertical = `
    <linearGradient id="clouds" x2="0" y2="1">
      <stop stop-color="#162729"/><stop offset=".32" stop-color="#0a171b"/>
      <stop offset=".46" stop-color="#0f1c20" stop-opacity="0"/>
    </linearGradient>
    <rect width="100%" height="100%" fill="#0b181b"/>
    ${place([-456,224,.938],scene)}
    <rect width="100%" height="100%" fill="url(#clouds)"/>
    ${shade}
    ${place([-29,646,.95],desk)}
    ${logo([114,42,520,290],false)}`;
  const backdrop = `
    ${place([-519,0,1.125],wide)}
    <linearGradient id="quiet">
      <stop stop-color="#112224" stop-opacity=".57"/><stop offset=".28" stop-color="#0e191e" stop-opacity=".9"/>
      <stop offset=".72" stop-color="#0e191e" stop-opacity=".9"/><stop offset="1" stop-color="#152327" stop-opacity=".42"/>
    </linearGradient>
    <rect width="100%" height="100%" fill="url(#quiet)"/>
    ${shade}`;
  return [
    exportArt("library_hero",3840,1240,hero),
    exportArt("library_logo",1280,720,logo([26,22,1228,667],false),true),
    exportArt("vertical_capsule",748,896,vertical),
    exportArt("page_background",1438,810,backdrop)
  ];
}

// Render the badge at four times the final resolution. JPEG needs an opaque
// background while the shortcut keeps the original icon's transparent corners.
function steamIcons() {
  const badge = icon.replace(/width="256" height="256"/, 'width="1024" height="1024"');
  const client = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 288 288" width="736" height="736">
    <defs>
      <radialGradient id="matte" cx=".48" cy=".3" r=".78">
        <stop stop-color="#425955"/><stop offset=".68" stop-color="#1b3032"/><stop offset="1" stop-color="#0d1a20"/>
      </radialGradient>
    </defs>
    <rect width="288" height="288" fill="url(#matte)"/>
    <g transform="translate(16 16)">${icon}</g>
  </svg>`;
  return [
    {file:"client_icon_184x184.jpg",w:184,h:184,svg:client,jpeg:true},
    {file:"shortcut_icon_128x128.png",w:128,h:128,svg:badge}
  ];
}

// One private headless render pass for all sizes. Downsample the artwork,
// then add stable monochrome print grain at the final resolution.
function rasterize() {
  const results=[];
  for (const image of document.images) {
    if (!image.naturalWidth) throw Error("SVG load failed");
    const {w,h,art,jpeg}=image.dataset;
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
    const url=jpeg ? canvas.toDataURL("image/jpeg",.98) : canvas.toDataURL("image/png");
    results.push(url.split(",")[1]);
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
  const markup=images.map(({svg,w,h,art,jpeg})=>
    `<img data-w="${w}" data-h="${h}" data-art="${art?'yes':''}" data-jpeg="${jpeg?'yes':''}" src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}">`
  ).join("");
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),"border-art-"));
  try {
    const page=path.join(dir,"art.html");
    fs.writeFileSync(page,`<!doctype html><html><head><meta charset="utf-8"><script>window.onload=${rasterize.toString()}</script></head><body>${markup}</body></html>`);
    const result=spawnSync(browser,["--headless","--disable-gpu","--disable-background-networking","--no-first-run",
      "--no-default-browser-check","--user-data-dir="+path.join(dir,"profile"),"--dump-dom",pathToFileURL(page).href],
      {encoding:"utf8",maxBuffer:128*1024*1024,timeout:120000,windowsHide:true});
    if(result.error) throw result.error;
    const matches=result.stdout.match(/<body>(\[.*?\])<\/body>/);
    assert(matches,"Cannot render artwork. " + result.status + " " + result.stdout.slice(-180) + result.stderr.slice(-500));
    const buffers=JSON.parse(matches[1]).map(b=>Buffer.from(b,"base64"));
    assert.equal(buffers.length,images.length);
    for(const [i,b] of buffers.entries()){
      const { file, w, h, jpeg } = images[i];
      if (jpeg) checkJpeg(b, w, h);
      else checkPng(b, w, h, file === "library_logo_1280x720.png");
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

function writeAsset(file, bytes) {
  const dest=path.join(root,file);
  if(!fs.existsSync(dest) || !fs.readFileSync(dest).equals(bytes)) fs.writeFileSync(dest,bytes);
  console.log(file);
}

const options=process.argv.slice(2);
assert(options.every(s=>s==="--extra" || s==="--icons"),"Usage: node steam_store/render.cjs [--icons] [--extra]");
const all=options.length===0;
const art=all ? layouts.map(l=>({
  svg:compose(l),w:l.w,h:l.h,art:true,file:`${l.type}_capsule_${l.w}x${l.h}.png`
})) : [];
if(all || options.includes("--extra")) art.push(...extraLayouts());
if(all || options.includes("--icons")) art.push(...steamIcons());
const windows=all ? sizes.map(n=>({svg:icon,w:n,h:n})) : [];
const buffers=render([...art,...windows]);
fs.mkdirSync(path.join(__dirname,"capsules"),{recursive:true});
for (const [i, {file}] of art.entries()) writeAsset("steam_store/capsules/"+file,buffers[i]);
if (all) {
  writeAsset("desktop/icon.png",buffers.at(-1));
  writeAsset("desktop/icon.ico",ico(buffers.slice(art.length)));
  console.log("icon.ico",sizes);
}
