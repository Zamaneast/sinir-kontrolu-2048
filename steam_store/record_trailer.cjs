// Authoring only. Run from the tagged game tree with playwright-core, Chrome and FFmpeg.
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { spawn, spawnSync } = require("node:child_process");
const { once } = require("node:events");
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const ffmpeg = process.env.FFMPEG_PATH || "ffmpeg";
const output = path.join(__dirname, "trailer", "gameplay_trailer_1080p.mp4");
const game = pathToFileURL(path.resolve(__dirname, "../index.html")).href;
const fps = 30, rate = 48000, seconds = 54;
const ms = frame => Math.round(frame * 1000 / fps);

function run(args) {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", ...args], {
    windowsHide: true, stdio: ["ignore", "inherit", "inherit"]
  });
  if (r.error) throw r.error;
  assert.equal(r.status, 0, "FFmpeg failed");
}

// Drive the game's own Web Audio graph up to each frame before advancing
// the game clock. A later stop or disconnect cannot erase earlier sound.
// Only this offline capture page substitutes an AudioContext.
async function listenToGame({rate,fps,seconds}) {
  const ctx = new OfflineAudioContext(2, rate*seconds, rate);
  const resume=ctx.resume.bind(ctx), suspend=ctx.suspend.bind(ctx);
  const createSource=ctx.createBufferSource.bind(ctx);
  const loops=new Set(), effects=[];
  let frame=0, maxLoops=0, mix;
  // The capture clock owns the transport. User-gesture unlocks during the
  // filmed route must not let the offline renderer run ahead of a screenshot.
  ctx.resume=async()=>{};
  window.AudioContext=class { constructor() { return ctx; } };
  ctx.createBufferSource=function() {
    const source=createSource();
    const start=source.start.bind(source), stop=source.stop.bind(source);
    source.start=(...args)=>{
      start(...args);
      if (source.loop) {
        loops.add(source);
        maxLoops=Math.max(maxLoops,loops.size);
      } else effects.push(frame);
    };
    source.stop=(...args)=>{ stop(...args); loops.delete(source); };
    return source;
  };
  const initial=suspend(0);
  const rendered=ctx.startRendering();
  await initial;
  window.advanceAudio=async next=>{
    if (next<=frame || next>=fps*seconds) throw Error("Invalid audio timeline");
    const paused=suspend(next/fps);
    await resume();
    await paused;
    frame=next;
  };
  window.finishAudio=async()=>{
    await resume();
    mix=await rendered;
    return {effects,maxLoops,active:loops.size};
  };
  window.readAudio=(from,count)=>{
    const offset=from*rate/fps, size=count*rate/fps;
    const left=mix.getChannelData(0), right=mix.getChannelData(1);
    const pcm=new Float32Array(2*size);
    for (let i=0;i<size;i++) {
      pcm[2*i]=left[offset+i];
      pcm[2*i+1]=right[offset+i];
    }
    const data=new Uint8Array(pcm.buffer);
    let binary="";
    for (let i=0;i<data.length;i+=8192)
      binary+=String.fromCharCode(...data.subarray(i,i+8192));
    return btoa(binary);
  };
}

// Omitted cases still advance the loops, filters and room. Retain exactly
// the same intervals as the picture, reading at most one second at a time.
async function readMix(page,spans,expectedLoops) {
  const {effects,maxLoops,active}=await page.evaluate(()=>window.finishAudio());
  assert.equal(maxLoops,expectedLoops,"Missing or duplicated background audio");
  assert.equal(active,0,"Background audio continued into the final screen");
  const mix=new Float32Array(2*seconds*rate);
  let offset=0, clipCount=0;
  for (const {from,length} of spans) {
    clipCount+=effects.filter(frame=>frame>=from && frame<from+length).length;
    for (let i=0;i<length;i+=fps) {
      const count=Math.min(fps,length-i);
      const encoded=await page.evaluate(([at,n])=>window.readAudio(at,n),[from+i,count]);
      const data=Buffer.from(encoded,"base64");
      assert.equal(data.length,count*rate/fps*8);
      mix.set(new Float32Array(data.buffer,data.byteOffset,data.byteLength/4),offset);
      offset+=data.byteLength/4;
    }
  }
  assert.equal(offset,mix.length);
  assert.equal(clipCount,25,"Expected ten papers, ten stamps, three scans and two broadcasts");
  return {mix,clipCount,loopCount:maxLoops};
}

// Screenshots omit the OS cursor. Draw its hotspot at real mouse coordinates.
// Only the capture page gets this pointer and the animation sampling clock.
function trackPointer() {
  const cursor = document.createElement("div");
  cursor.style.cssText = "position:fixed;top:0;left:0;pointer-events:none;z-index:9999;transform:translate(-60px,-60px)";
  cursor.innerHTML = '<svg width="28" height="36" viewBox="0 0 28 36"><path d="M2 2V28L9 21L15 34L21 31L15 19H26Z" fill="#fffbea" stroke="#121716" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  document.body.append(cursor);
  addEventListener("mousemove", e => {
    cursor.style.transform = "translate("+(e.clientX-2)+"px,"+(e.clientY-2)+"px)";
  });
  const births = new WeakMap();
  window.sampleMotion = () => {
    for (const animation of document.getAnimations()) {
      if (!births.has(animation)) {
        births.set(animation, performance.now());
        animation.pause();
      }
      animation.currentTime = performance.now() - births.get(animation);
    }
  };
}

async function capture(tmp, browser) {
  const video = path.join(tmp, "video.mp4");
  const pcm = path.join(tmp, "audio.f32");
  const page = await browser.newPage({
    viewport:{width:1920,height:1080}, deviceScaleFactor:1, offline:true, reducedMotion:"no-preference"
  });
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if (["error","warning"].includes(m.type())) errors.push(m.text());});
  await page.clock.install({time:new Date("2048-12-17T00:00:00Z")});
  await page.clock.pauseAt(new Date("2048-12-17T00:01:00Z"));
  await page.goto(game);
  await page.evaluate(trackPointer);
  const read = id => page.locator("#"+id).textContent();
  const tap = id => page.locator("#"+id).evaluate(el=>el.click());
  if (await page.getAttribute("html","lang") !== "en") await tap("title-lang");
  assert.equal(await page.getAttribute("html","lang"), "en");
  const release=(await page.locator("small.build").textContent()).trim();
  assert.equal(release,process.env.TRAILER_VERSION || "v1.2.1","Wrong game version for this trailer");
  const award=page.locator("#award-toast");
  assert.equal(await award.count(),1);
  let sawAward=false;
  assert.equal(await page.getAttribute("#title-sound","aria-pressed"),"true");
  const loaded=await page.evaluate(()=>audio.ready);
  assert.deepEqual([...loaded].sort(), await page.evaluate(()=>Object.keys(window.SINIR_AUDIO).sort()),
    "A bundled recording failed to decode");
  const expectedLoops=loaded.filter(name=>name==="music" || name==="ambience").length;
  console.log("Decoded local recordings:",loaded.join(", ") || "none");
  await page.evaluate(()=>document.fonts.ready.then(()=>true));

  // The full route before editing is less than 90 seconds.
  await page.evaluate(listenToGame,{rate,fps,seconds:90});
  const encoder = spawn(ffmpeg, ["-hide_banner","-loglevel","error","-y",
    "-f","image2pipe","-framerate",String(fps),"-vcodec","mjpeg","-i","pipe:0","-an",
    "-vf","scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p",
    "-c:v","libx264","-preset","fast","-threads","4","-crf","12","-g","60",
    "-maxrate","28M","-bufsize","56M","-colorspace","bt709","-color_primaries","bt709",
    "-color_trc","bt709",video], {windowsHide:true,stdio:["pipe","ignore","inherit"]});
  const closed = once(encoder,"close");
  let failed;
  encoder.stdin.on("error", e=>{ failed=e; });
  let frame=0, elapsed=0, position=[810,765], cases=0;
  const spans=[];
  const advance = async count => {
    const delta=ms(elapsed+count)-ms(elapsed);
    elapsed+=count;
    await page.evaluate(next=>window.advanceAudio(next),elapsed);
    await page.clock.runFor(delta);
  };
  const label = s=>console.log((frame/fps).toFixed(2)+" s  "+s);

  async function snap(count=1) {
    const last=spans.at(-1);
    if (last && last.from+last.length===elapsed) last.length+=count;
    else spans.push({from:elapsed,length:count});
    await page.evaluate(()=>window.sampleMotion());
    const image=await page.screenshot({type:"jpeg",quality:98,animations:"allow",timeout:20000});
    for(let i=0;i<count;i++) {
      if (failed) throw failed;
      if (!encoder.stdin.write(image)) await once(encoder.stdin,"drain");
    }
    frame+=count;
    await advance(count);
  }
  // Preserve the three-second achievement banners even on otherwise still views.
  async function hold(count,moving=0) {
    assert(count>=moving && count>0);
    for(let i=0;i<moving;i++) await snap();
    if (count===moving) return;
    if (await award.isVisible()) {
      const message=(await award.innerText()).trim();
      if (!sawAward && message) {
        label("Achievement / "+message.replace(/\s+/g," "));
        sawAward=true;
      }
      for(let i=moving;i<count;i++) await snap();
    } else await snap(count-moving);
  }

  async function move(id,n,fx=.68,fy=.62) {
    const box=await page.locator("#"+id).boundingBox();
    assert(box,"Hidden control "+id);
    const [x,y]=position;
    const end=[box.x+box.width*fx,box.y+box.height*fy];
    for(let i=1;i<=n;i++) {
      const t=(1-Math.cos(Math.PI*i/n))/2;
      await page.mouse.move(x+(end[0]-x)*t,y+(end[1]-y)*t-28*Math.sin(Math.PI*t));
      await snap();
    }
    position=end;
  }
  async function click(id,n) {
    await move(id,n);
    await page.mouse.down();
    await hold(3,3);
    await page.mouse.up();
  }
  async function scan(dose,n=13) {
    await click("scan",n);
    await hold(36,23);
    assert.equal(await read("dose"),dose);
  }
  async function stamp(id,n,wrong=false) {
    await click(id,n);
    assert.equal(await read("decision-stamp"),id==="approve"?"APPROVED":"REJECTED");
    assert.equal(await page.locator("#console").evaluate(el=>el.classList.contains("fault")),wrong);
    label((await read("applicant-name"))+" / "+id+" / "+await read("status-label"));
    cases++;
    await hold(48,wrong?17:10);
  }

  // Play omitted cases using the standard keyboard controls.
  async function cut(keys) {
    for(const key of keys) {
      await page.keyboard.press(key);
      assert(await page.locator("#decision-stamp").isVisible());
      await advance(48);
      cases++;
    }
  }
  async function bulletin(day) {
    assert.equal(cases,(day-1)*6);
    assert(await page.locator("#radio-bulletin").isVisible());
    assert((await read("radio-text")).trim());
    if (day===1) {
      label("Day 1 / shift broadcast");
      await hold(37,10);
      await click("begin-shift",14);
    } else {
      if (day===4) {
        label("Day 4 / broadcast after the exception");
        await hold(60,10);
      } else {
        // Leave these broadcasts and their static outside the edit.
        await advance(36);
      }
      await page.keyboard.press("Enter");
    }
    assert(await page.locator("#radio-bulletin").isHidden());
    assert.equal(await read("day"),String(day).padStart(2,"0"));
  }

  try {
    label("English title");
    await page.mouse.move(...position);
    await hold(36);
    await click("title-play",17);
    await bulletin(1);
    assert.equal(await read("applicant-name"),"Mira Voss");
    label("Day 1 / first permit");
    await hold(26,10);
    await move("doc-expiry",15,.3,1);
    await hold(12);
    await scan("0.4",18);
    await stamp("approve",14);
    await hold(16,10);
    await move("doc-expiry",15,.45,1);
    await hold(19);
    await stamp("reject",15);
    await cut("a");                          // Lena
    assert.equal(await read("doc-region"),"D-04");
    await hold(26,10);
    await stamp("approve",14,true);          // Wrong region
    await cut("da");                         // Nehir, Ozan
    assert(await page.locator("#day-report").isVisible());
    await hold(58);
    await page.keyboard.press("Enter");
    await bulletin(2);

    label("Day 2 / radiation limit");
    await hold(22,10);
    await scan("3.0",14);
    await stamp("reject",17);
    await hold(18,10);
    await scan("2.9",17);
    await stamp("approve",12);
    await cut("daad");                       // Sema has no clearance
    assert.equal(await read("report-wrong"),"0");
    label("Curfew notice");
    await hold(45);
    await click("restart",14);
    await bulletin(3);

    label("Day 3 / conflicting zones");
    await hold(21,10);
    await move("origin",13,.85,1);
    await hold(9);
    await move("doc-region",15,.92,1);
    await hold(13);
    await stamp("reject",17);
    assert.equal(await read("applicant-name"),"İnci Soy");
    label("Humanitarian exception");
    await hold(20,10);
    await stamp("approve",18,true);
    await cut("adda");
    await page.keyboard.press("Enter");
    await bulletin(4);
    await cut("a");
    label("Day 4 / bribe");
    await hold(42,10);
    await stamp("approve",18,true);
    await cut("d");
    label("Day 4 / power surge");
    assert(await page.locator("#console.surge").isVisible());
    await hold(47,47);
    await stamp("approve",17);
    await cut("da");
    await page.keyboard.press("Enter");
    await bulletin(5);
    await cut("addad");
    label("Day 5 / last applicant");
    await hold(41,10);
    await stamp("approve",18);
    assert.equal(cases,30);
    assert(await page.locator("#final-screen").isVisible());
    assert.match(await read("final-count"),/30\s*\/\s*30/);
    assert.equal(await read("rank"),"Under Watch");
    assert.equal(await read("total-correct"),"27");
    assert.equal(await read("total-wrong"),"3");
    assert.match(await read("total-credits"),/^150\b/);
    label("Under Watch");
    await hold(104,6);
    encoder.stdin.end();
    const [code] = await closed;
    assert.equal(code,0);
    assert(sawAward,"Expected a visible achievement banner during the campaign");
    assert.equal(frame,seconds*fps);
    const {mix,clipCount,loopCount}=await readMix(page,spans,expectedLoops);
    assert.deepEqual(errors,[]);
    const peak=mix.reduce((p,s)=>Math.max(p,Math.abs(s)),0);
    assert(peak>.05 && peak<1);
    fs.writeFileSync(pcm,Buffer.from(mix.buffer,0,mix.byteLength));
    console.log(frame+" frames, "+frame/fps+" seconds, "+clipCount+" effects, "+loopCount+" background tracks");
    const movie=path.join(tmp,"gameplay.mp4");
    run(["-y","-i",video,"-f","f32le","-ar",String(rate),"-ac","2","-i",pcm,
      "-map","0:v:0","-map","1:a:0","-c:v","copy","-c:a","aac","-ar","48000",
      "-af","volume="+(.76/peak),"-b:a","192k",
      "-metadata","title=Border Control: 2048 - Gameplay "+release,"-movflags","+faststart",movie]);
    run(["-xerror","-i",movie,"-map","0:v","-map","0:a","-f","null","-"]);
    fs.mkdirSync(path.dirname(output),{recursive:true});
    fs.copyFileSync(movie,output);
    console.log("Verified",output,fs.statSync(output).size,"bytes");
  } finally {
    if (encoder.exitCode===null && !encoder.killed) {
      encoder.kill();
      await closed;
    }
  }
}

(async()=>{
  run(["-v","error","-version"]);
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"border-trailer-"));
  let browser;
  try {
    browser=await chromium.launch({channel:"chrome",headless:true});
    await capture(tmp,browser);
  } finally {
    if(browser) await browser.close();
    if(path.dirname(tmp)===path.resolve(os.tmpdir()) && /^border-trailer-\w{6}$/.test(path.basename(tmp)))
      fs.rmSync(tmp,{recursive:true,force:true,maxRetries:5});
  }
})().catch(error=>{console.error(error);process.exitCode=1});
