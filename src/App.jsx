// App.jsx final v6
import { useEffect, useMemo, useRef, useState } from "react";
const YOU="Rafif Rizqi Ramadhan"; const HER="Audreyelle Febyari"; const PIN="250825";
const SPOTIFY="https://open.spotify.com/embed/playlist/1RGNqa6bQBtHNorXZWGoqC?utm_source=generator";
const LOCK_EASTER="It all started on a special date only we’ll never forget 💗";
const HERO=["https://i.imgur.com/5u9So6l.jpeg","https://i.imgur.com/2skJspo.jpeg","https://i.imgur.com/BGEfUoY.jpeg","https://i.imgur.com/DsPtjTe.jpeg","https://i.imgur.com/MlqrHvl.jpeg","https://i.imgur.com/mpZIhZd.jpeg","https://i.imgur.com/eYr9Yaj.jpeg","https://i.imgur.com/xSN9ITV.jpeg"];


const STORY=[
 {title:"Gym Together Again",img:"https://i.imgur.com/xh9pbX2.jpeg",text:"We had worked out together before, but this time felt different. We were not just two friends at the gym anymore, we were something more. It felt nice doing the same thing with a whole new meaning. I was just happy to be there with you again."},
 {title:"Our First Photobooth",img:"https://i.imgur.com/YBS4zFK.jpeg",text:"We were hanging out with our friends and found a cute café with a Harry Potter theme. There was a small photobooth and we decided to take our very first picture together there. We were a bit shy but we could not stop smiling. It is still one of my favorite little moments with you."},
 {title:"Date Night at Nerd Lab",img:"https://i.imgur.com/PecE2QL.jpeg",text:"It started as a quick trip to a tailor to find fabric, but it turned into a really fun night. We went to a café called Nerd Lab, the food was amazing, the drinks were great, and the vibe felt just right. We talked for hours and found our favorite food there, Coto Makassar."},
 {title:"First Mall in Jakarta",img:"https://i.imgur.com/h2NDvPa.jpeg",text:"That was the day we went back from Bandung to Jakarta and our travel stopped at Central Park. Since we would be apart soon, we decided to spend time together there. We wandered through OH SOME, looked at cute things, and played the claw machine. We failed many times and laughed, and when we finally won we named the doll MOMO."},
 {title:"The Last Picture Before LDR",img:"https://i.imgur.com/wjwgEN3.jpeg",text:"You came with me to the airport that day. My flight was at 4 p.m. but you came early so we could spend more time together. Then the flight got delayed, maybe the universe gave us a little more time. That photo was taken while we were eating at the airport, our last picture before we had to say goodbye for a while."}
];


const GALLERY_BASE=["https://i.imgur.com/5u9So6l.jpeg","https://i.imgur.com/2skJspo.jpeg","https://i.imgur.com/BGEfUoY.jpeg","https://i.imgur.com/DsPtjTe.jpeg","https://i.imgur.com/MlqrHvl.jpeg","https://i.imgur.com/mpZIhZd.jpeg","https://i.imgur.com/eYr9Yaj.jpeg","https://i.imgur.com/xSN9ITV.jpeg"];
const GALLERY_NEW=["https://i.imgur.com/yBSK6Rc.jpeg","https://i.imgur.com/XOamrYs.jpeg","https://i.imgur.com/Q7NYpLy.jpeg","https://i.imgur.com/vsQyZns.jpeg","https://i.imgur.com/YbpF040.jpeg","https://i.imgur.com/9PLvvWi.jpeg","https://i.imgur.com/wOnxeyr.jpeg","https://i.imgur.com/oTmEJLL.jpeg","https://i.imgur.com/BGwQxCr.jpeg","https://i.imgur.com/fzxKjFx.jpeg","https://i.imgur.com/YLTe86U.jpeg","https://i.imgur.com/chk45ZS.jpeg","https://i.imgur.com/PGZVkRU.jpeg","https://i.imgur.com/qotKlax.jpeg","https://i.imgur.com/PQdXkfW.jpeg"];
const GALLERY=[...GALLERY_BASE,...GALLERY_NEW];
function useInterval(cb,delay){const r=useRef();useEffect(()=>{r.current=cb},[cb]);useEffect(()=>{if(delay==null)return;const id=setInterval(()=>r.current&&r.current(),delay);return()=>clearInterval(id);},[delay]);}


function LockScreen({onUnlock}){
 const [digits,setDigits]=useState(""); const [pressing,setPressing]=useState(false);
 const push=d=>{if(digits.length>=6)return; const n=digits+d; setDigits(n); if(n.length===6){if(n==="250825")onUnlock();else setTimeout(()=>setDigits(""),400)}};
 const dots=useMemo(()=>Array.from({length:6},(_,i)=>i<digits.length),[digits]);
 return(<div className="slide grid place-items-center bg-gradient-to-br from-pink-100 to-pink-200">
  <div className="w-[min(92vw,440px)] rounded-3xl bg-white/90 p-6 shadow-soft border border-pink-100">
   <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 bg-pink-50 text-pink-600 text-sm font-medium mb-3 select-none cursor-pointer"
    onMouseDown={()=>setPressing(true)} onMouseUp={()=>setPressing(false)} onMouseLeave={()=>setPressing(false)}
    onTouchStart={()=>setPressing(true)} onTouchEnd={()=>setPressing(false)}><span className="text-lg">❤️🔑</span></div>
   <div className={`${pressing?'animate-fade-in-1s':'animate-fade-out-1s opacity-0'} mb-3 text-sm text-rose-500`}>It all started on a special date only we’ll never forget 💗</div>
   <h2 className="text-2xl font-extrabold text-rose-600 text-center">Private Page</h2>
   <div className="flex justify-center gap-2 my-4">{dots.map((f,i)=>(<span key={i} className={f?'h-3 w-3 rounded-full bg-rose-500':'h-3 w-3 rounded-full bg-rose-200'}/>))}</div>
   <div className="grid grid-cols-3 gap-3">{[1,2,3,4,5,6,7,8,9].map(n=>(<button key={n} onClick={()=>push(String(n))} className="py-3 rounded-xl bg-gradient-to-b from-pink-400 to-rose-500 text-white font-semibold shadow hover:brightness-110 active:scale-[.98] transition">{n}</button>))}
    <button onClick={()=>setDigits('')} className="py-3 rounded-xl bg-rose-100 text-rose-600 font-medium">Reset</button>
    <button onClick={()=>push('0')} className="py-3 rounded-xl bg-gradient-to-b from-pink-400 to-rose-500 text-white font-semibold shadow hover:brightness-110 active:scale-[.98] transition">0</button><div></div></div>
  </div></div>);
}


function HeroSlide({onAloPressStart,onAloPressEnd,showAlo}){
 const [i,setI]=useState(0); useInterval(()=>setI(v=>(v+1)%HERO.length),3000);
 return(<div className="slide relative p-6 bg-gradient-to-b from-pink-100 to-pink-200">
  <div className="absolute top-4 left-4 z-40 select-none" onMouseDown={onAloPressStart} onMouseUp={onAloPressEnd} onMouseLeave={onAloPressEnd} onTouchStart={onAloPressStart} onTouchEnd={onAloPressEnd}>
   <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 bg-white/80 text-rose-600 border border-pink-200 text-sm">Alooo cantikk</span>
  </div>
  <div className={`${showAlo?'animate-fade-in-1s':'animate-fade-out-1s opacity-0'} absolute top-14 left-4 z-40 bg-white/90 border border-pink-200 rounded-xl px-3 py-2 text-rose-600 text-sm shadow-soft`}>ILOVEYOUU CANTIKK</div>
  <div className="max-w-6xl mx-auto h-full grid md:grid-cols-2 gap-6 items-center">
   <div><span className="inline-block text-xs rounded-full bg-pink-50 text-rose-600 px-3 py-1 mb-3">Since March 2025  Officially since 25/08/2025</span>
    <h1 className="text-4xl md:text-5xl font-extrabold text-rose-700 leading-tight">{YOU} &amp; {HER}</h1>
    <p className="mt-4 text-rose-800/80">A small place to keep our footprints  photos stories and all the simple things that make us choose each other day after day.</p>
    <p className="mt-6 text-sm text-rose-500">Made with ❤️ by {YOU} for {HER}</p></div>
   <div className="rounded-3xl overflow-hidden shadow-soft border border-pink-100 h-[70vh]"><img src={HERO[i]} alt="us" className="w-full h-full object-cover"/></div>
  </div></div>);
}


// One-row, center-focus gallery with 3s auto-loop
function GallerySlide(){
 const containerRef=useRef(null); const [itemW,setItemW]=useState(320); const [gap,setGap]=useState(16); const [idx,setIdx]=useState(0);
 useEffect(()=>{function measure(){const w=containerRef.current?.clientWidth||800; const isM=w<768; const width=Math.max(220,Math.floor(w*(isM?0.72:0.32))); setItemW(width); setGap(isM?12:16);} measure(); window.addEventListener('resize',measure); return()=>window.removeEventListener('resize',measure);},[]);
 useInterval(()=>setIdx(v=>(v+1)%GALLERY.length),3000);
 const [offset,setOffset]=useState(0); useEffect(()=>{const vw=containerRef.current?.clientWidth||800; const centerPad=(vw-itemW)/2; const off=idx*(itemW+gap)-centerPad; setOffset(off);},[idx,itemW,gap]);
 return(<div className="slide p-6 bg-gradient-to-b from-pink-100 to-pink-200 overflow-hidden"><div className="max-w-6xl mx-auto"><h3 className="text-2xl md:text-3xl font-extrabold text-rose-600 mb-4">Gallery</h3>
  <div ref={containerRef} className="relative w-full overflow-hidden">
   <div className="flex items-center will-change-transform transition-transform duration-700 ease-in-out" style={{transform:`translateX(-${offset}px)`,gap:`${gap}px`}}>
    {GALLERY.map((src,i)=>{const isCenter=i===idx; return(<div key={i} className={`shrink-0 rounded-xl border border-pink-100 bg-pink-50 grid place-items-center transition-all duration-700 ${isCenter?'scale-100 blur-0 opacity-100 shadow-soft':'scale-95 opacity-80'}`} style={{width:itemW,height:Math.floor(itemW*0.66)}}><img src={src} alt="" className={`max-h-full max-w-full object-contain ${isCenter?'':'blur-[1.5px]'}`}/></div>)})}
   </div>
  </div></div></div>);
}


function MusicSlide(){return(<div className="slide p-6 bg-gradient-to-b from-pink-100 to-pink-200"><div className="max-w-4xl mx-auto w-full">
 <h3 className="text-2xl md:text-3xl font-extrabold text-rose-600 mb-4">Music</h3>
 <div className="rounded-2xl overflow-hidden shadow-soft border border-pink-100"><iframe title="Spotify" src={SPOTIFY} width="100%" height="352" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"/></div>
</div></div>);}


function Flowers({active}){const [seeds,setSeeds]=useState([]); useEffect(()=>{if(!active){setSeeds([]);return;} const COUNT=120; const arr=Array.from({length:COUNT},(_,i)=>{const left=Math.random()*100; const delay=Math.random()*0.8; const dur=5.5+Math.random()*2.5; const size=14+Math.random()*12; const rot=Math.random()*360; return{left,delay,dur,size,rot,key:i+'-'+Math.random().toString(36).slice(2)}}); setSeeds(arr);},[active]); if(!active)return null; return(<div className="pointer-events-none absolute inset-0 overflow-hidden">{seeds.map(s=>(<span key={s.key} className="absolute top-[-10%] animate-flower-fall" style={{left:s.left+'vw',animationDelay:s.delay+'s',["--fallDur"]:s.dur+'s',fontSize:s.size+'px',transform:`rotate(${s.rot}deg)`}}>🌸</span>))}</div>);}
function AnniversarySlide(){const [hold,setHold]=useState(false); return(<div className="slide p-6 bg-gradient-to-b from-pink-100 to-pink-200"><div className="max-w-4xl mx-auto text-center relative"><h3 className="text-2xl md:text-3xl font-extrabold text-rose-600 mb-4">Anniversary</h3><Flowers active={hold}/>
 <div className="rounded-3xl bg-white/70 p-6 text-center shadow backdrop-blur relative"><h4 className="text-2xl font-extrabold text-rose-600 mb-2">Happy Anniversary, sayang</h4>
 <button className="mx-auto px-5 py-2 rounded-full border border-rose-300 text-rose-600 bg-white" onMouseDown={()=>setHold(true)} onMouseUp={()=>setHold(false)} onMouseLeave={()=>setHold(false)} onTouchStart={()=>setHold(true)} onTouchEnd={()=>setHold(false)}>{"❤️".repeat(14)}</button>
 <div className={`${hold?'animate-fade-in-1s':'animate-fade-out-1s opacity-0'} mt-5 max-w-3xl mx-auto text-rose-700/90 leading-relaxed`}>happyy anniv sayaang aku mau ucapin terimakasiii buatt semua semuanyaa yang udaa terjadi selama kita bersama aku happy sekali bersama kamu aku harap kita selalu bareng selamanyaa walaupun skarang kita ldr tapi aku yakin kitaa bisa melewatin rintangan ini semua aku harap kita makin saling mengerti makin sayang makin kompak makin seruu dan saling menjaga kepercayaan ituuu sajaa sayaangg ILOVEYOUUSOOOMUCHHHH!!</div>
 </div></div></div>);}


function StoryModal({open,onClose,data}){ if(!open||!data) return null; return(<div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center" onClick={onClose}>
 <div className="w-[min(92vw,900px)] bg-white rounded-2xl shadow-soft overflow-hidden" onClick={(e)=>e.stopPropagation()}>
  <div className="relative"><img src={data.img} alt={data.title} className="w-full max-h-[70vh] object-contain bg-black/5"/>
   <button className="absolute top-3 right-3 bg-white/90 text-rose-600 border border-rose-200 rounded-full px-3 py-1 text-sm" onClick={onClose}>Close</button></div>
  <div className="p-4"><h4 className="text-lg font-bold text-rose-600">{data.title}</h4><p className="text-rose-700/80 mt-1">{data.text}</p></div>
 </div></div>);}
function StorySlide({onOpen}){return(<div className="slide p-6 bg-gradient-to-b from-pink-100 to-pink-200 overflow-y-auto"><div className="max-w-6xl mx-auto"><h3 className="text-2xl md:text-3xl font-extrabold text-rose-600 mb-4">Our Story</h3>
 <div className="grid md:grid-cols-2 gap-5">{STORY.map((s,i)=>(<button key={i} onClick={()=>onOpen(s)} className="text-left rounded-2xl bg-white/70 p-4 shadow-sm backdrop-blur hover:shadow-md transition">
  <div className="flex gap-4"><img src={s.img} alt={s.title} className="h-28 w-28 object-cover rounded-xl"/><div><h4 className="text-lg font-bold text-rose-600">{s.title}</h4><p className="text-rose-700/80 mt-1">{s.text}</p><span className="text-xs text-rose-400 mt-2 inline-block">Tap to open</span></div></div>
 </button>))}</div></div></div>);}


export default function App(){
 const [unlocked,setUnlocked]=useState(false); const [idx,setIdx]=useState(0); const [overlayKey,setOverlayKey]=useState(0);
 const audioRef=useRef(null); const [playing,setPlaying]=useState(false); const [aloHold,setAloHold]=useState(false); const [openStory,setOpenStory]=useState(null);
 useEffect(()=>{const a=new Audio('/song.mp3'); a.loop=true; audioRef.current=a; return()=>{a.pause(); a.src='';};},[]);
 const onUnlock=async()=>{setUnlocked(true); try{await audioRef.current?.play(); setPlaying(true);}catch{setPlaying(false);}};
 const togglePlay=async()=>{if(!audioRef.current)return; if(audioRef.current.paused){await audioRef.current.play(); setPlaying(true);} else {audioRef.current.pause(); setPlaying(false);}};
 const [startX,setStartX]=useState(0); const [delta,setDelta]=useState(0);
 const onTouchStart=e=>setStartX(e.touches[0].clientX); const onTouchMove=e=>setDelta(e.touches[0].clientX-startX);
 const onTouchEnd=()=>{if(Math.abs(delta)>50){if(delta<0)setIdxWithFade(i=>Math.min(i+1,4)); else setIdxWithFade(i=>Math.max(i-1,0));} setDelta(0);};
 useEffect(()=>{const onKey=e=>{if(e.key==='ArrowRight')setIdxWithFade(i=>Math.min(i+1,4)); if(e.key==='ArrowLeft')setIdxWithFade(i=>Math.max(i-1,0));}; window.addEventListener('keydown',onKey); return()=>window.removeEventListener('keydown',onKey);},[]);
 const setIdxWithFade=updater=>{setIdx(prev=>{const next=typeof updater==='function'?updater(prev):updater; if(next!==prev)setOverlayKey(k=>k+1); return next;});};
 return(<div className="slider-viewport">
  <div key={overlayKey} className="pointer-events-none absolute inset-0 bg-pink-100/70 animate-overlay-500"></div>
  {unlocked&&(<button onClick={togglePlay} className="fab-audio rounded-full bg-rosecute-500 text-white px-4 py-2 text-sm shadow-soft">{playing?'Pause':'Play'}</button>)}
  <div className="slider-track" style={{transform:`translateX(-${idx*100}vw)`}} onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
   {!unlocked?(<LockScreen onUnlock={onUnlock}/>):(<><HeroSlide onAloPressStart={()=>setAloHold(true)} onAloPressEnd={()=>setAloHold(false)} showAlo={aloHold}/><StorySlide onOpen={setOpenStory}/><GallerySlide/><MusicSlide/><AnniversarySlide/></>)}
  </div>
  <StoryModal open={!!openStory} data={openStory} onClose={()=>setOpenStory(null)}/>
 </div>);}

