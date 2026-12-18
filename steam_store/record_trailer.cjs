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
const fps = 30, rate = 24000, seconds = 54;
const ms = frame => Math.round(frame * 1000 / fps);

function run(args) {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", ...args], {
    windowsHide: true, stdio: ["ignore", "inherit", "inherit"]
  });
  if (r.error) throw r.error;
  assert.equal(r.status, 0, "FFmpeg failed");
}

// Mirror the local buffers actually started by the game, independent of system
// audio and capture speed. No microphone, screen capture or existing save.
function listenToGame() {
  const start = AudioBufferSourceNode.prototype.start;
  const stop = AudioBufferSourceNode.prototype.stop;
  const connect = AudioBufferSourceNode.prototype.connect;
  const setTarget = AudioParam.prototype.setTargetAtTime;
  const loops = new Map();
  const outputs = new WeakMap(), curves = new WeakMap();
  window.recorded = [];
  // Match the desk's per-track GainNodes on the capture clock. The actual
  // AudioContext clock advances at wall speed, even across omitted cases.
  function levelAt(curve, time) {
    if (!curve) return 1;
    if (curve.from === curve.target) return curve.target;
    const elapsed = Math.max(0,time-curve.time)/curve.tau;
    return curve.target+(curve.from-curve.target)*Math.exp(-elapsed);
  }
  AudioBufferSourceNode.prototype.connect = function (output,...args) {
    if (this.loop && output instanceof GainNode) outputs.set(this,output.gain);
    return connect.call(this,output,...args);
  };
  AudioParam.prototype.setTargetAtTime = function (target,when,constant) {
    const result = setTarget.call(this,target,when,constant);
    const curve = curves.get(this);
    if (curve) {
      // In-game air transitions always start at context.currentTime.
      const time = performance.now();
      Object.assign(curve,{time,from:levelAt(curve,time),target,tau:1000*constant});
    }
    return result;
  };
  function encode(pcm) {
    const data = new Uint8Array(pcm.buffer,pcm.byteOffset,pcm.byteLength);
    let binary = "";
    for (let i=0; i<data.length; i+=8192)
      binary += String.fromCharCode(...data.subarray(i,i+8192));
    return btoa(binary);
  }
  AudioBufferSourceNode.prototype.start = function (...args) {
    const time = performance.now(), b = this.buffer;
    if (this.loop) {
      const gain=outputs.get(this);
      const curve=gain && {time,from:gain.value,target:gain.value,tau:1};
      if (gain) curves.set(gain,curve);
      loops.set(this,{time,b,curve});
    } else window.recorded.push({time, rate:b.sampleRate, channels:b.numberOfChannels, pcm:encode(b.getChannelData(0))});
    return start.apply(this, args);
  };
  AudioBufferSourceNode.prototype.stop = function (...args) {
    loops.delete(this);
    return stop.apply(this,args);
  };
  // Copy only the background samples in the retained frames, including when
  // a still image spans many frames. The game clock also advances across cuts.
  window.takeAudio = ({origin,elapsed,fps,rate,count}) => {
    const clips = window.recorded.splice(0);
    if (loops.size) {
      const mixed = new Float32Array(2*count*rate/fps);
      for (const {time,b,curve} of loops.values()) {
        if (b.numberOfChannels>2 || b.sampleRate!==rate) throw Error("Unexpected loop format");
        const from = (elapsed-Math.round((time-origin)*fps/1000))*rate/fps;
        const left = b.getChannelData(0);
        const right = b.numberOfChannels===2 ? b.getChannelData(1) : left;
        for (let i=0;i<mixed.length/2;i++) {
          const pos=(from+i)%left.length;
          const level=levelAt(curve,origin+elapsed*1000/fps+i*1000/rate);
          mixed[2*i]+=left[pos]*level;
          mixed[2*i+1]+=right[pos]*level;
        }
      }
      clips.push({loops:loops.size,rate,channels:2,pcm:encode(mixed)});
    }
    return clips;
  };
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
  await page.addInitScript(listenToGame);
  await page.goto(game);
  await page.evaluate(trackPointer);
  const read = id => page.locator("#"+id).textContent();
  const tap = id => page.locator("#"+id).evaluate(el=>el.click());
  if (await page.getAttribute("html","lang") !== "en") await tap("title-lang");
  assert.equal(await page.getAttribute("html","lang"), "en");
  const release=(await page.locator("small.build").textContent()).trim();
  assert.equal(release,process.env.TRAILER_VERSION || "v1.1.1","Wrong game version for this trailer");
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
  const audio=new Float32Array(2*seconds*rate);
  let clipCount=0, loopCount=0;
  const origin=await page.evaluate(()=>performance.now());
  let cutTime=0;
  const advance = async count => {
    const delta=ms(elapsed+count)-ms(elapsed);
    elapsed+=count;
    await page.clock.runFor(delta);
  };
  const label = s=>console.log((frame/fps).toFixed(2)+" s  "+s);
  async function collect(count) {
    const clips=await page.evaluate(settings=>window.takeAudio(settings),{origin,elapsed,fps,rate,count});
    for(const sound of clips){
      assert.equal(sound.rate,rate);
      assert.equal(sound.channels,sound.loops?2:1);
      const buf=Buffer.from(sound.pcm,"base64");
      const offset=sound.loops ? frame*rate/fps : Math.round((sound.time-origin-cutTime)*rate/1000);
      const samples=buf.length/(4*sound.channels);
      assert(offset>=0 && (offset+samples)*2<=audio.length);
      for(let i=0;i<samples;i++) {
        const src=i*4*sound.channels, dst=2*(offset+i);
        audio[dst]+=buf.readFloatLE(src);
        audio[dst+1]+=buf.readFloatLE(sound.channels===2 ? src+4 : src);
      }
      if (sound.loops) loopCount=Math.max(loopCount,sound.loops);
      else clipCount++;
    }
  }

  async function snap(count=1) {
    await collect(count);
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

  // Keep the last transition (including the next paper sound) at the cut.
  async function trim(start) {
    cutTime+=ms(elapsed)-ms(start);
    await page.evaluate(()=>{window.recorded=window.recorded.filter(e=>e.time>=performance.now());});
  }
  // Play omitted cases using the standard keyboard controls.
  async function cut(keys) {
    const start=elapsed;
    for(const key of keys) {
      await page.keyboard.press(key);
      assert(await page.locator("#decision-stamp").isVisible());
      await advance(48);
      cases++;
    }
    await trim(start);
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
        const start=elapsed;
        await advance(36);
        await trim(start);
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
    assert.deepEqual(errors,[]);
    assert(sawAward,"Expected a visible achievement banner during the campaign");
    assert.equal(frame,seconds*fps);
    assert.equal(clipCount,25,"Expected ten papers, ten stamps, three scans and two broadcasts");
    assert.equal(loopCount,expectedLoops,"Missing or duplicated background audio");
    const mix=audio.subarray(0,2*frame*rate/fps);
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
