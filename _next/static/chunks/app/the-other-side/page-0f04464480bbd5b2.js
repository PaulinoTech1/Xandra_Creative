(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[275],{7111:function(e,a,t){Promise.resolve().then(t.bind(t,2274))},2274:function(e,a,t){"use strict";t.r(a),t.d(a,{default:function(){return s}});var n=t(7437),l=t(2265);function r(){let e=(0,l.useRef)(null),[a,t]=(0,l.useState)({human:0,machine:0}),[r,i]=(0,l.useState)(!1),[d,s]=(0,l.useState)({fill:"rgb(168, 85, 247)",shadow:"rgb(168, 85, 247)"}),o=(0,l.useRef)(null),[c,h]=(0,l.useState)(!1),m=(0,l.useRef)(null),u=(0,l.useRef)({ball:{x:0,y:0,dx:0,dy:0,radius:8},humanPaddle:{x:0,y:0,width:12,height:80,dy:0},machinePaddle:{x:0,y:0,width:12,height:80},canvasWidth:0,canvasHeight:0,keys:{up:!1,down:!1},touchY:null,animationId:null});(0,l.useEffect)(()=>{h(window.innerWidth<768);let e=()=>h(window.innerWidth<768);return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]),(0,l.useEffect)(()=>{try{o.current=new(window.AudioContext||window.webkitAudioContext)}catch(e){console.error("[v0] Failed to create AudioContext:",e)}return()=>{o.current&&o.current.close()}},[]);let x=async e=>{try{let a=o.current;if(!a)return;"suspended"===a.state&&await a.resume();let t=a.createOscillator(),n=a.createGain();t.connect(n),n.connect(a.destination),t.type="square",t.frequency.setValueAtTime(e,a.currentTime),t.frequency.exponentialRampToValueAtTime(.5*e,a.currentTime+.1),n.gain.setValueAtTime(.3,a.currentTime),n.gain.exponentialRampToValueAtTime(.01,a.currentTime+.1),t.start(a.currentTime),t.stop(a.currentTime+.1)}catch(e){console.error("[v0] Failed to play sound:",e)}},b=()=>x(800),g=()=>x(400);return(0,l.useEffect)(()=>{let a=e.current;if(!a)return;let n=a.getContext("2d");if(!n)return;let l=u.current,c=()=>{let e=window.innerWidth<640;l.canvasWidth=e?Math.min(window.innerWidth-32,400):600,l.canvasHeight=e?300:400,a.width=l.canvasWidth,a.height=l.canvasHeight,l.humanPaddle.x=20,l.humanPaddle.y=l.canvasHeight/2-l.humanPaddle.height/2,l.machinePaddle.x=l.canvasWidth-20-l.machinePaddle.width,l.machinePaddle.y=l.canvasHeight/2-l.machinePaddle.height/2,l.ball.x=l.canvasWidth/2,l.ball.y=l.canvasHeight/2};c(),window.addEventListener("resize",c);let h=()=>{l.ball.x=l.canvasWidth/2,l.ball.y=l.canvasHeight/2;let e=(Math.random()-.5)*Math.PI/3;l.ball.dx=(Math.random()>.5?1:-1)*5*Math.cos(e),l.ball.dy=5*Math.sin(e),s({fill:"rgb(168, 85, 247)",shadow:"rgb(168, 85, 247)"})},x=async()=>{if(!r&&(i(!0),h(),o.current&&"suspended"===o.current.state))try{await o.current.resume()}catch(e){console.error("[v0] Failed to resume AudioContext:",e)}},v=(e,a)=>{let t=Date.now(),n=m.current;return n&&t-n.time<300&&50>Math.sqrt(Math.pow(e-n.x,2)+Math.pow(a-n.y,2))?(x(),m.current=null,!0):(m.current={time:t,x:e,y:a},!1)},p=e=>{("ArrowUp"===e.key||"w"===e.key||"W"===e.key)&&(u.current.keys.up=!0,x()),("ArrowDown"===e.key||"s"===e.key||"S"===e.key)&&(u.current.keys.down=!0,x())},y=e=>{("ArrowUp"===e.key||"w"===e.key||"W"===e.key)&&(u.current.keys.up=!1),("ArrowDown"===e.key||"s"===e.key||"S"===e.key)&&(u.current.keys.down=!1)},f=e=>{e.preventDefault();let t=a.getBoundingClientRect(),n=e.touches[0],l=n.clientY-t.top;!v(n.clientX,n.clientY)&&r&&(u.current.touchY=l)},w=e=>{if(e.preventDefault(),e.touches.length>0&&r){let t=a.getBoundingClientRect(),n=e.touches[0];u.current.touchY=n.clientY-t.top}},j=e=>{e.preventDefault(),u.current.touchY=null},N=e=>{if(r){let t=a.getBoundingClientRect();u.current.touchY=e.clientY-t.top}},k=e=>{if(null!==u.current.touchY&&r){let t=a.getBoundingClientRect();u.current.touchY=e.clientY-t.top}},P=()=>{u.current.touchY=null};window.addEventListener("keydown",p),window.addEventListener("keyup",y),a.addEventListener("touchstart",f,{passive:!1}),a.addEventListener("touchmove",w,{passive:!1}),a.addEventListener("touchend",j,{passive:!1}),a.addEventListener("mousedown",N),a.addEventListener("mousemove",k),a.addEventListener("mouseup",P);let M=()=>{let e=n.createLinearGradient(0,0,l.canvasWidth,l.canvasHeight);if(e.addColorStop(0,"rgba(0, 0, 0, 0.9)"),e.addColorStop(.5,"rgba(88, 28, 135, 0.3)"),e.addColorStop(1,"rgba(0, 0, 0, 0.9)"),n.fillStyle=e,n.fillRect(0,0,l.canvasWidth,l.canvasHeight),n.strokeStyle="rgba(168, 85, 247, 0.3)",n.lineWidth=2,n.setLineDash([10,10]),n.beginPath(),n.moveTo(l.canvasWidth/2,0),n.lineTo(l.canvasWidth/2,l.canvasHeight),n.stroke(),n.setLineDash([]),r){if(l.keys.up?l.humanPaddle.dy=-6:l.keys.down?l.humanPaddle.dy=6:l.humanPaddle.dy=0,null!==l.touchY){let e=l.touchY-l.humanPaddle.height/2-l.humanPaddle.y;l.humanPaddle.dy=Math.sign(e)*Math.min(Math.abs(e),6)}l.humanPaddle.y+=l.humanPaddle.dy,l.humanPaddle.y=Math.max(0,Math.min(l.canvasHeight-l.humanPaddle.height,l.humanPaddle.y));let e=l.ball.y,a=l.machinePaddle.y+l.machinePaddle.height/2;if(e<a-10?l.machinePaddle.y-=4:e>a+10&&(l.machinePaddle.y+=4),l.machinePaddle.y=Math.max(0,Math.min(l.canvasHeight-l.machinePaddle.height,l.machinePaddle.y)),l.ball.x+=l.ball.dx,l.ball.y+=l.ball.dy,(l.ball.y-l.ball.radius<=0||l.ball.y+l.ball.radius>=l.canvasHeight)&&(l.ball.dy*=-1,g()),l.ball.x-l.ball.radius<=l.humanPaddle.x+l.humanPaddle.width&&l.ball.x+l.ball.radius>=l.humanPaddle.x&&l.ball.y>=l.humanPaddle.y&&l.ball.y<=l.humanPaddle.y+l.humanPaddle.height){l.ball.dx=Math.abs(l.ball.dx);let e=(l.ball.y-l.humanPaddle.y)/l.humanPaddle.height-.5;l.ball.dy+=3*e,s({fill:"rgb(236, 72, 153)",shadow:"rgb(236, 72, 153)"}),b()}if(l.ball.x+l.ball.radius>=l.machinePaddle.x&&l.ball.x-l.ball.radius<=l.machinePaddle.x+l.machinePaddle.width&&l.ball.y>=l.machinePaddle.y&&l.ball.y<=l.machinePaddle.y+l.machinePaddle.height){l.ball.dx=-Math.abs(l.ball.dx);let e=(l.ball.y-l.machinePaddle.y)/l.machinePaddle.height-.5;l.ball.dy+=3*e,s({fill:"rgb(34, 211, 238)",shadow:"rgb(34, 211, 238)"}),b()}l.ball.x-l.ball.radius<=0?(t(e=>({...e,machine:e.machine+1})),h()):l.ball.x+l.ball.radius>=l.canvasWidth&&(t(e=>({...e,human:e.human+1})),h())}let a=n.createLinearGradient(l.humanPaddle.x,l.humanPaddle.y,l.humanPaddle.x+l.humanPaddle.width,l.humanPaddle.y+l.humanPaddle.height);a.addColorStop(0,"rgb(236, 72, 153)"),a.addColorStop(1,"rgb(219, 39, 119)"),n.fillStyle=a,n.shadowBlur=15,n.shadowColor="rgb(236, 72, 153)",n.fillRect(l.humanPaddle.x,l.humanPaddle.y,l.humanPaddle.width,l.humanPaddle.height);let i=n.createLinearGradient(l.machinePaddle.x,l.machinePaddle.y,l.machinePaddle.x+l.machinePaddle.width,l.machinePaddle.y+l.machinePaddle.height);i.addColorStop(0,"rgb(34, 211, 238)"),i.addColorStop(1,"rgb(6, 182, 212)"),n.fillStyle=i,n.shadowBlur=15,n.shadowColor="rgb(34, 211, 238)",n.fillRect(l.machinePaddle.x,l.machinePaddle.y,l.machinePaddle.width,l.machinePaddle.height),n.shadowBlur=20,n.shadowColor=d.shadow,n.fillStyle=d.fill,n.beginPath(),n.arc(l.ball.x,l.ball.y,l.ball.radius,0,2*Math.PI),n.fill(),n.shadowBlur=0,l.animationId=requestAnimationFrame(M)};return M(),()=>{window.removeEventListener("keydown",p),window.removeEventListener("keyup",y),window.removeEventListener("resize",c),a.removeEventListener("touchstart",f),a.removeEventListener("touchmove",w),a.removeEventListener("touchend",j),a.removeEventListener("mousedown",N),a.removeEventListener("mousemove",k),a.removeEventListener("mouseup",P),l.animationId&&cancelAnimationFrame(l.animationId)}},[r]),(0,n.jsxs)("div",{className:"flex flex-col items-center gap-4",children:[(0,n.jsxs)("div",{className:"flex justify-between items-center w-full max-w-[600px] px-4",children:[(0,n.jsxs)("div",{className:"text-center",children:[(0,n.jsx)("div",{className:"text-sm text-pink-400 font-semibold mb-1",children:"HUMAN"}),(0,n.jsx)("div",{className:"text-3xl font-bold text-pink-500",children:a.human})]}),(0,n.jsxs)("div",{className:"text-center",children:[(0,n.jsx)("div",{className:"text-sm text-cyan-400 font-semibold mb-1",children:"MACHINE"}),(0,n.jsx)("div",{className:"text-3xl font-bold text-cyan-500",children:a.machine})]})]}),(0,n.jsxs)("div",{className:"relative",children:[(0,n.jsx)("canvas",{ref:e,className:"border-2 border-purple-500/50 rounded-lg shadow-2xl",style:{touchAction:"none"}}),!r&&(0,n.jsx)("div",{className:"absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg backdrop-blur-sm pointer-events-none",children:(0,n.jsxs)("div",{className:"text-center space-y-2",children:[(0,n.jsx)("p",{className:"text-white text-lg font-bold",children:c?"Double tap to start":"Move your paddle to start"}),(0,n.jsx)("p",{className:"text-gray-400 text-sm",children:c?"Then touch & drag paddle to play":"Desktop: ↑↓ or W/S"})]})})]}),(0,n.jsx)("button",{onClick:()=>{t({human:0,machine:0}),i(!1)},className:"px-6 py-2 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white font-semibold rounded-lg hover:opacity-80 transition-opacity",children:"Reset Game"})]})}var i=t(7648),d=t(2660);function s(){let[e,a]=(0,l.useState)(!0),[t,s]=(0,l.useState)([]);return(0,l.useEffect)(()=>{s(Array.from({length:50},(e,a)=>({id:a,x:100*Math.random(),y:100*Math.random(),size:30*Math.random()+10,delay:.3*Math.random(),duration:1*Math.random()+1.5})));let e=setTimeout(()=>{a(!1)},2500);return()=>clearTimeout(e)},[]),(0,n.jsxs)("div",{className:"min-h-screen bg-black relative overflow-hidden",children:[e&&(0,n.jsxs)("div",{className:"fixed inset-0 z-50 flex items-center justify-center",children:[(0,n.jsx)("div",{className:"absolute inset-0 bg-gradient-radial from-pink-500 via-purple-500 to-cyan-500 animate-explosion-flash"}),t.map(e=>(0,n.jsx)("div",{className:"absolute rounded-full animate-explode",style:{left:"50%",top:"50%",width:"".concat(e.size,"px"),height:"".concat(e.size,"px"),background:"radial-gradient(circle, ".concat(e.id%3==0?"rgb(236, 72, 153)":e.id%3==1?"rgb(168, 85, 247)":"rgb(34, 211, 238)"," 0%, transparent 70%)"),animationDelay:"".concat(e.delay,"s"),animationDuration:"".concat(e.duration,"s"),"--particle-x":"".concat((e.x-50)*8,"vw"),"--particle-y":"".concat((e.y-50)*8,"vh")}},e.id)),(0,n.jsxs)("div",{className:"absolute inset-0 flex items-center justify-center",children:[(0,n.jsx)("div",{className:"w-32 h-32 rounded-full border-4 border-pink-500 animate-shockwave"}),(0,n.jsx)("div",{className:"w-32 h-32 rounded-full border-4 border-purple-500 animate-shockwave animation-delay-200"}),(0,n.jsx)("div",{className:"w-32 h-32 rounded-full border-4 border-cyan-500 animate-shockwave animation-delay-400"})]})]}),(0,n.jsx)("div",{className:"transition-opacity duration-1000 ".concat(e?"opacity-0":"opacity-100"),children:(0,n.jsxs)("div",{className:"container mx-auto px-4 py-8 min-h-screen flex flex-col",children:[(0,n.jsx)("div",{className:"mb-8",children:(0,n.jsxs)(i.default,{href:"/",className:"inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors",children:[(0,n.jsx)(d.Z,{className:"w-5 h-5"}),(0,n.jsx)("span",{children:"Back to Command Center"})]})}),(0,n.jsxs)("div",{className:"flex-1 flex flex-col items-center justify-center",children:[(0,n.jsxs)("div",{className:"text-center space-y-6 max-w-2xl",children:[(0,n.jsx)("h1",{className:"text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent animate-pulse",children:"Welcome to The Other Side"}),(0,n.jsx)("p",{className:"text-xl md:text-2xl text-purple-300",children:"You've crossed the cosmic threshold into the unknown..."}),(0,n.jsx)("div",{className:"mt-8 p-6 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-cyan-500/10 rounded-lg border border-purple-500/30 backdrop-blur-sm",children:(0,n.jsx)("p",{className:"text-lg text-gray-300",children:"This is a realm beyond the ordinary, where creativity explodes into infinite possibilities."})})]}),(0,n.jsxs)("div",{className:"mt-12 mb-8 w-full overflow-hidden touch-none",children:[(0,n.jsx)("h2",{className:"text-2xl md:text-3xl font-bold text-center mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent",children:"Cosmic Pong: Human vs Machine"}),(0,n.jsx)(r,{})]}),(0,n.jsxs)("div",{className:"mt-12 mb-8",children:[(0,n.jsx)("h2",{className:"text-2xl md:text-3xl font-bold text-center mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent",children:"The Doom Scroller"}),(0,n.jsxs)("div",{className:"relative mx-auto w-[280px] sm:w-[320px] h-[560px] sm:h-[640px]",children:[(0,n.jsxs)("div",{className:"absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-900 to-black rounded-[3rem] shadow-2xl border-4 border-gray-700 p-3",children:[(0,n.jsx)("div",{className:"absolute top-6 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-10"}),(0,n.jsxs)("div",{className:"relative w-full h-full bg-black rounded-[2.5rem] overflow-hidden",children:[(0,n.jsx)("div",{className:"absolute inset-0 overflow-hidden",children:(0,n.jsx)("div",{className:"animate-doom-scroll",children:[...Array(20)].map((e,a)=>(0,n.jsxs)("div",{className:"p-4 border-b border-gray-800",style:{background:a%3==0?"linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(168, 85, 247, 0.1))":a%3==1?"linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(34, 211, 238, 0.1))":"linear-gradient(135deg, rgba(34, 211, 238, 0.1), rgba(236, 72, 153, 0.1))"},children:[(0,n.jsxs)("div",{className:"flex items-center gap-2 mb-2",children:[(0,n.jsx)("div",{className:"w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-purple-500"}),(0,n.jsxs)("div",{className:"flex-1",children:[(0,n.jsx)("div",{className:"h-3 bg-gray-700 rounded w-24 mb-1"}),(0,n.jsx)("div",{className:"h-2 bg-gray-800 rounded w-16"})]})]}),(0,n.jsxs)("div",{className:"space-y-2 mb-2",children:[(0,n.jsx)("div",{className:"h-2 bg-gray-700 rounded w-full"}),(0,n.jsx)("div",{className:"h-2 bg-gray-700 rounded w-5/6"}),(0,n.jsx)("div",{className:"h-2 bg-gray-700 rounded w-4/6"})]}),a%2==0&&(0,n.jsx)("div",{className:"w-full h-32 bg-gradient-to-br from-purple-900 via-pink-900 to-cyan-900 rounded-lg mb-2"}),(0,n.jsxs)("div",{className:"flex gap-4 text-gray-600 text-xs",children:[(0,n.jsxs)("div",{className:"flex items-center gap-1",children:[(0,n.jsx)("div",{className:"w-4 h-4 rounded bg-gray-700"}),(0,n.jsxs)("span",{children:[Math.floor(1e3*Math.random()),"K"]})]}),(0,n.jsxs)("div",{className:"flex items-center gap-1",children:[(0,n.jsx)("div",{className:"w-4 h-4 rounded bg-gray-700"}),(0,n.jsx)("span",{children:Math.floor(500*Math.random())})]}),(0,n.jsxs)("div",{className:"flex items-center gap-1",children:[(0,n.jsx)("div",{className:"w-4 h-4 rounded bg-gray-700"}),(0,n.jsx)("span",{children:Math.floor(100*Math.random())})]})]})]},a))})}),(0,n.jsx)("div",{className:"absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black to-transparent pointer-events-none z-10"}),(0,n.jsx)("div",{className:"absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent pointer-events-none z-10"})]})]}),(0,n.jsx)("div",{className:"absolute inset-0 rounded-[3rem] bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-cyan-500/20 blur-xl -z-10 animate-pulse"})]}),(0,n.jsx)("p",{className:"text-center mt-6 text-sm text-gray-400 italic",children:"Endless scrolling through the cosmic void..."})]})]})]})}),(0,n.jsx)("div",{className:"fixed inset-0 pointer-events-none",children:Array.from({length:100}).map((e,a)=>(0,n.jsx)("div",{className:"absolute w-1 h-1 bg-white rounded-full animate-twinkle",style:{left:"".concat(100*Math.random(),"%"),top:"".concat(100*Math.random(),"%"),animationDelay:"".concat(3*Math.random(),"s"),opacity:.7*Math.random()+.3}},a))})]})}},9205:function(e,a,t){"use strict";t.d(a,{Z:function(){return s}});var n=t(2265);let l=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),r=function(){for(var e=arguments.length,a=Array(e),t=0;t<e;t++)a[t]=arguments[t];return a.filter((e,a,t)=>!!e&&""!==e.trim()&&t.indexOf(e)===a).join(" ").trim()};var i={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let d=(0,n.forwardRef)((e,a)=>{let{color:t="currentColor",size:l=24,strokeWidth:d=2,absoluteStrokeWidth:s,className:o="",children:c,iconNode:h,...m}=e;return(0,n.createElement)("svg",{ref:a,...i,width:l,height:l,stroke:t,strokeWidth:s?24*Number(d)/Number(l):d,className:r("lucide",o),...m},[...h.map(e=>{let[a,t]=e;return(0,n.createElement)(a,t)}),...Array.isArray(c)?c:[c]])}),s=(e,a)=>{let t=(0,n.forwardRef)((t,i)=>{let{className:s,...o}=t;return(0,n.createElement)(d,{ref:i,iconNode:a,className:r("lucide-".concat(l(e)),s),...o})});return t.displayName="".concat(e),t}}},function(e){e.O(0,[453,971,117,744],function(){return e(e.s=7111)}),_N_E=e.O()}]);

/* xandra-space-cafe-card v1: inject Space Cafe Manager card before Cosmic Pong */
(function(){
var MARK="xandra-space-cafe-card";
function build(){
  var wrap=document.createElement("div");
  wrap.id=MARK;
  wrap.className="mt-12 mb-8 w-full overflow-hidden";
  wrap.innerHTML='<h2 class="text-2xl md:text-3xl font-bold text-center mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">Space Cafe Manager</h2><div class="flex flex-col items-center gap-4"><p class="text-purple-200 text-center max-w-md px-4">Run a space cafe, serve alien customers, hire staff, and prestige across the galaxy.</p><a href="/space-cafe" class="px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg hover:opacity-80 transition-opacity">Play Space Cafe Manager</a></div>';
  return wrap;
}
function insert(){
  if(document.getElementById(MARK)) return true;
  var heads=document.querySelectorAll("h2");
  for(var i=0;i<heads.length;i++){
    if(heads[i].textContent.indexOf("Cosmic Pong")!==-1){
      var section=heads[i].closest("div.mt-12")||heads[i].parentElement;
      section.parentElement.insertBefore(build(),section);
      return true;
    }
  }
  return false;
}
function boot(){
  if(insert()) return;
  var tries=0;
  var t=setInterval(function(){
    tries++;
    if(insert()||tries>20) clearInterval(t);
  },500);
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot);
else boot();
setTimeout(insert,2500);
setTimeout(insert,8000);
})();
;
/* ============================================================
   Xandra galaxy layer: WebGPU spiral galaxy background
   Standalone IIFE. Injected into every page chunk.
   - WebGPU compute-shader spiral galaxy (three.js TSL, adapted
     from dgreenheck/webgpu-galaxy MIT) with twinkle, drift,
     scroll parallax. Falls back to canvas 2D starfield if
     WebGPU is unavailable.
   - 2D overlay canvas: shooting stars (kept from before)
   - Slow-drifting nebula washes (CSS)
   - Warp flash on internal navigation
   Respects prefers-reduced-motion. Idempotent via __xaGalaxy.

   IMPORTANT: Next.js hydrates the entire `document`
   (hydrateRoot(document)), and React removes body children it
   did not render. So elements must be injected AFTER hydration
   settles, with a MutationObserver to re-add them if React
   wipes them during a late client render.
   ============================================================ */
(function () {
  if (window.__xaGalaxy) return;
  window.__xaGalaxy = 1;

  var IDS = ["xa-galaxy", "xa-shoot", "xa-neb1", "xa-neb2", "xa-neb3", "xa-warp"];
  var IMPORTMAP_URLS = {
    "three": "https://unpkg.com/three@0.181.0/build/three.webgpu.js",
    "three/webgpu": "https://unpkg.com/three@0.181.0/build/three.webgpu.js",
    "three/tsl": "https://unpkg.com/three@0.181.0/build/three.tsl.js"
  };

  function boot() {
    if (!document.body || !document.head) {
      setTimeout(boot, 50);
      return;
    }
    function go() {
      ensureElements();
      init();
      watchForRemoval();
    }
    if (document.readyState === "complete") {
      setTimeout(go, 1200);
    } else {
      window.addEventListener("load", function () { setTimeout(go, 1200); });
      setTimeout(function () {
        if (!document.getElementById("xa-galaxy")) go();
      }, 5000);
    }
  }

  /* Re-add our elements if something (React hydration) removes them. */
  var observed = false;
  function watchForRemoval() {
    if (observed || !("MutationObserver" in window) || !document.body) return;
    observed = true;
    var readding = false;
    var obs = new MutationObserver(function () {
      if (readding) return;
      var missing = false;
      for (var i = 0; i < IDS.length; i++) {
        if (!document.getElementById(IDS[i])) { missing = true; break; }
      }
      if (missing) {
        readding = true;
        try {
          ensureElements();
          // Canvas was wiped: WebGL context is gone, re-init background.
          restartBackground();
        } catch (e) {}
        readding = false;
      }
    });
    obs.observe(document.body, { childList: true });
    setTimeout(function () { try { obs.disconnect(); } catch (e) {} }, 60000);
  }

  function ensureElements() {
    if (!document.body) return;
    var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    /* ---------- CSS ---------- */
    if (!document.getElementById("xa-galaxy-css")) {
      var css = [
        "#xa-galaxy{position:fixed;inset:0;z-index:0;pointer-events:none;}",
        "#xa-shoot{position:fixed;inset:0;z-index:2;pointer-events:none;}",
        ".xa-nebula{position:fixed;border-radius:9999px;filter:blur(90px);z-index:1;pointer-events:none;opacity:.30;}",
        "#xa-neb1{width:52vw;height:52vw;left:-14vw;top:-10vw;background:radial-gradient(circle,rgba(139,92,246,.75),transparent 70%);}",
        "#xa-neb2{width:44vw;height:44vw;right:-12vw;top:30vh;background:radial-gradient(circle,rgba(34,211,238,.55),transparent 70%);}",
        "#xa-neb3{width:48vw;height:48vw;left:22vw;bottom:-16vw;background:radial-gradient(circle,rgba(232,121,249,.5),transparent 70%);}",
        (reduceMotion ? "" : ".xa-nebula{animation:xa-drift 70s ease-in-out infinite alternate;}"),
        (reduceMotion ? "" : "#xa-neb2{animation-duration:95s;}#xa-neb3{animation-duration:120s;}"),
        "@keyframes xa-drift{from{transform:translate3d(0,0,0) scale(1);}to{transform:translate3d(6vw,-4vh,0) scale(1.15);}}",
        "#xa-warp{position:fixed;inset:0;z-index:9999;pointer-events:none;opacity:0;",
        "background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.95) 0%,rgba(192,132,252,.55) 22%,rgba(88,28,135,.35) 45%,transparent 72%);",
        "transform:scale(.2);}",
        (reduceMotion ? "" : "#xa-warp.xa-go{animation:xa-warp .38s ease-out forwards;}"),
        (reduceMotion ? "" : "@keyframes xa-warp{to{opacity:1;transform:scale(2.6);}}"),
        "@media (prefers-reduced-motion: reduce){*,*::before,*::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important;scroll-behavior:auto !important;}}"
      ].join("\n");
      var style = document.createElement("style");
      style.id = "xa-galaxy-css";
      style.textContent = css;
      document.head.appendChild(style);
    }

    /* ---------- Nebula blobs ---------- */
    ["xa-neb1", "xa-neb2", "xa-neb3"].forEach(function (id) {
      if (document.getElementById(id)) return;
      var d = document.createElement("div");
      d.className = "xa-nebula";
      d.id = id;
      document.body.appendChild(d);
    });

    /* ---------- Background canvas (WebGL or 2D fallback) ---------- */
    if (!document.getElementById("xa-galaxy")) {
      var canvas = document.createElement("canvas");
      canvas.id = "xa-galaxy";
      document.body.insertBefore(canvas, document.body.firstChild);
    }

    /* ---------- Shooting-star overlay canvas ---------- */
    if (!document.getElementById("xa-shoot")) {
      var shoot = document.createElement("canvas");
      shoot.id = "xa-shoot";
      document.body.appendChild(shoot);
    }

    /* ---------- Warp overlay ---------- */
    if (!document.getElementById("xa-warp")) {
      var warp = document.createElement("div");
      warp.id = "xa-warp";
      document.body.appendChild(warp);
    }
  }

  /* ---------- Background lifecycle ---------- */
  var started = false;
  var bgHandle = null;   // WebGPU handle {ok, dispose, setPaused}
  var fallbackRunning = false;

  function restartBackground() {
    try { if (bgHandle && bgHandle.dispose) bgHandle.dispose(); } catch (e) {}
    bgHandle = null;
    fallbackRunning = false;
    started = false;
    init();
  }

  /* If WebGL touched the canvas, 2D fallback needs a fresh element. */
  function freshCanvasFor2D() {
    var old = document.getElementById("xa-galaxy");
    if (!old) return null;
    var nu = document.createElement("canvas");
    nu.id = "xa-galaxy";
    old.parentNode.replaceChild(nu, old);
    return nu;
  }

  function degradeTo2D(reduceMotion) {
    try { if (bgHandle && bgHandle.dispose) bgHandle.dispose(); } catch (e) {}
    bgHandle = null;
    freshCanvasFor2D();
    startFallback2D(reduceMotion);
  }

  function ensureImportMap() {
    if (document.querySelector('script[type="importmap"]')) return;
    var im = document.createElement("script");
    im.type = "importmap";
    im.textContent = JSON.stringify({ imports: IMPORTMAP_URLS });
    document.head.appendChild(im);
  }

  function init() {
    if (started) return;
    for (var i = 0; i < IDS.length; i++) {
      if (!document.getElementById(IDS[i])) return;
    }
    started = true;

    var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    startShootingStars(reduceMotion);
    setupWarp(reduceMotion);

    // 2D spiral galaxy (primary renderer — guaranteed to work).
    // WebGPU enhancement is deferred until it can be verified.
    startFallback2D(reduceMotion);
  }

  /* ---------- 2D spiral galaxy (primary renderer) ----------
     Canvas 2D spiral galaxy matching the WebGPU demo's look:
     purple core -> cyan edges, differential rotation, twinkle,
     scroll parallax, central glow. Guaranteed to render. */
  function startFallback2D(reduceMotion) {
    if (fallbackRunning) return;
    var canvas = document.getElementById("xa-galaxy");
    if (!canvas) return;
    fallbackRunning = true;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var W = 0, H = 0, DPR = 1;
    var CX = 0, CY = 0, RMAX = 0;
    var stars = [];
    var bgStars = [];

    var ARMS = 2;
    var TILT = 0.42;           // vertical squash for angled view
    var ROT = 0.018;           // base rotation rad/sec

    function hexRGB(hex) {
      var n = parseInt(hex.slice(1), 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    var CORE = hexRGB("#c084fc");
    var EDGE = hexRGB("#67e8f9");

    function seed() {
      stars = [];
      bgStars = [];
      CX = W * 0.5;
      CY = H * 0.42;
      RMAX = Math.min(W, H) * 0.52;

      // Galaxy stars: spiral arms
      var n = Math.floor((W * H) / 260);
      if (n > 7000) n = 7000;
      if (n < 2500) n = 2500;
      for (var i = 0; i < n; i++) {
        var rad = Math.pow(Math.random(), 0.55);          // 0..1, denser center
        var arm = Math.floor(Math.random() * ARMS);
        var armAngle = (arm / ARMS) * Math.PI * 2;
        var spiral = rad * 1.35 * Math.PI * 2;
        var jitter = (Math.random() - 0.5) * 1.15;
        var angle = armAngle + spiral + jitter;
        var rr = rad + (Math.random() - 0.5) * 0.16;
        if (rr < 0.02) rr = 0.02;
        // color: core purple -> edge cyan
        var t = Math.min(Math.max((rad - 0.12) / 0.75, 0), 1);
        var r = Math.round(CORE[0] + (EDGE[0] - CORE[0]) * t);
        var g = Math.round(CORE[1] + (EDGE[1] - CORE[1]) * t);
        var b = Math.round(CORE[2] + (EDGE[2] - CORE[2]) * t);
        stars.push({
          rad: rr, angle: angle,
          size: 0.6 + Math.random() * 1.7 * (1.15 - rad * 0.7),
          col: r + "," + g + "," + b,
          tw: Math.random() * 6.283,
          twSpd: 0.6 + Math.random() * 1.8,
          bright: 0.55 + Math.random() * 0.45
        });
      }
      // Distant background stars
      var nb = Math.floor((W * H) / 9000);
      for (var j = 0; j < nb; j++) {
        bgStars.push({
          x: Math.random() * W, y: Math.random() * H,
          r: 0.4 + Math.random() * 1.1,
          tw: Math.random() * 6.283,
          twSpd: 0.4 + Math.random() * 1.2,
          a: 0.35 + Math.random() * 0.45
        });
      }
    }

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.floor(W * DPR);
      canvas.height = Math.floor(H * DPR);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      seed();
    }

    var scrollY = 0;
    function onScroll() { scrollY = window.scrollY || 0; }
    var rot = 0;

    // Pre-rendered central glow sprite
    var glowC = document.createElement("canvas");
    function makeGlow() {
      var s = Math.floor(RMAX * 0.9);
      if (s < 50) s = 50;
      glowC.width = s; glowC.height = Math.floor(s * TILT) || 50;
      var g = glowC.getContext("2d");
      var gr = g.createRadialGradient(s/2, glowC.height/2, 0, s/2, glowC.height/2, s/2);
      gr.addColorStop(0, "rgba(192,132,252,0.30)");
      gr.addColorStop(0.35, "rgba(139,92,246,0.16)");
      gr.addColorStop(0.7, "rgba(103,232,249,0.05)");
      gr.addColorStop(1, "rgba(103,232,249,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, s, glowC.height);
    }

    function frame(now) {
      if (!fallbackRunning) return;
      var t = now / 1000;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      // background
      ctx.fillStyle = "#030014";
      ctx.fillRect(0, 0, W, H);

      var parY = reduceMotion ? 0 : scrollY * 0.08;
      var cy = CY - parY * 0.3;

      // central glow
      if (!reduceMotion || true) {
        ctx.drawImage(glowC, CX - glowC.width / 2, cy - glowC.height / 2);
      }

      // background stars (slow drift + parallax)
      for (var bi = 0; bi < bgStars.length; bi++) {
        var bs = bgStars[bi];
        var bx = bs.x - (reduceMotion ? 0 : t * 1.5) % W;
        if (bx < 0) bx += W;
        var by = bs.y - parY * 0.12;
        var btw = reduceMotion ? 0.8 : (0.6 + 0.4 * Math.sin(bs.tw + t * bs.twSpd));
        ctx.fillStyle = "rgba(255,255,255," + (bs.a * btw).toFixed(3) + ")";
        ctx.fillRect(bx, by, bs.r, bs.r);
      }

      // galaxy stars
      if (!reduceMotion) rot += ROT * 0.016;
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        // differential rotation: inner orbits faster
        var a = s.angle + rot / (s.rad * 0.9 + 0.35);
        var px = CX + Math.cos(a) * s.rad * RMAX;
        var py = cy + Math.sin(a) * s.rad * RMAX * TILT;
        if (px < -4 || px > W + 4 || py < -4 || py > H + 4) continue;
        var tw = reduceMotion ? 0.85 : (0.62 + 0.38 * Math.sin(s.tw + t * s.twSpd));
        var alpha = (0.35 + 0.65 * s.bright) * tw;
        ctx.fillStyle = "rgba(" + s.col + "," + alpha.toFixed(3) + ")";
        var sz = s.size;
        if (sz <= 1.4) {
          ctx.fillRect(px, py, sz, sz);
        } else {
          ctx.beginPath();
          ctx.arc(px, py, sz * 0.62, 0, 6.2832);
          ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }

    window.addEventListener("resize", function () { resize(); makeGlow(); });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    resize();
    makeGlow();
    requestAnimationFrame(frame);
  }

  /* ---------- Shooting stars overlay (runs over WebGL too) ---------- */
  var shootStarted = false;
  function startShootingStars(reduceMotion) {
    if (shootStarted || reduceMotion) return;
    var canvas = document.getElementById("xa-shoot");
    if (!canvas) return;
    shootStarted = true;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var W = 0, H = 0, DPR = 1;
    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.floor(W * DPR);
      canvas.height = Math.floor(H * DPR);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
    }
    var shooting = [];
    function frame() {
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (shooting.length < 2 && Math.random() < 0.004) {
        var sx = Math.random() * W * 0.8 + W * 0.1;
        shooting.push({ x: sx, y: -20, vx: (Math.random() - 0.5) * 4 - 3, vy: 7 + Math.random() * 4, life: 1 });
      }
      for (var j = shooting.length - 1; j >= 0; j--) {
        var m = shooting[j];
        m.x += m.vx; m.y += m.vy; m.life -= 0.02;
        if (m.life <= 0 || m.y > H + 40) { shooting.splice(j, 1); continue; }
        var grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 12, m.y - m.vy * 12);
        grad.addColorStop(0, "rgba(255,255,255," + (0.9 * m.life).toFixed(3) + ")");
        grad.addColorStop(1, "rgba(192,132,252,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 12, m.y - m.vy * 12);
        ctx.stroke();
      }
      requestAnimationFrame(frame);
    }
    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(frame);
  }

  /* ---------- Warp transition on internal navigation ---------- */
  var warpSetup = false;
  function setupWarp(reduceMotion) {
    if (warpSetup || reduceMotion) return;
    warpSetup = true;
    var warp = document.getElementById("xa-warp");
    if (!warp) return;
    var warping = false;
    document.addEventListener("click", function (e) {
      if (warping || e.defaultPrevented) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      var a = e.target && e.target.closest ? e.target.closest("a") : null;
      if (!a || !a.href) return;
      if (a.target === "_blank" || (a.getAttribute("rel") || "").indexOf("noopener") !== -1) return;
      var url;
      try { url = new URL(a.href, location.href); } catch (err) { return; }
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      warping = true;
      warp.classList.remove("xa-go");
      void warp.offsetWidth;
      warp.classList.add("xa-go");
      setTimeout(function () { location.href = url.href; }, 380);
    }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

/* ============================================================
   Pink black hole cursor: a small, fun touch.
   - 9px black core, tilted pink accretion disk (~28px wide),
     faint glow, tiny sparkles spiralling in as you move.
   - Grows a little over links/buttons, pulses on click.
   - Fine pointers only: touch devices and reduced-motion
     visitors keep their normal cursor. Text fields keep
     the text cursor. Idempotent via __xaCursor.
   ============================================================ */
(function () {
  if (window.__xaCursor) return;
  window.__xaCursor = 1;
  if (!window.matchMedia) return;
  if (!matchMedia("(pointer: fine)").matches) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var CSS = [
    "html.xa-bh-on,html.xa-bh-on *{cursor:none !important}",
    "html.xa-bh-on input,html.xa-bh-on textarea,html.xa-bh-on [contenteditable]{cursor:text !important}",
    "#xa-bh{position:fixed;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;",
    "pointer-events:none;z-index:99999;opacity:0;transition:opacity .25s ease;will-change:transform}",
    "#xa-bh.xa-bh-show{opacity:1}",
    "#xa-bh .xa-bh-glow{position:absolute;inset:0;border-radius:50%;",
    "background:radial-gradient(circle,rgba(236,72,153,.28) 0%,rgba(236,72,153,.10) 45%,transparent 70%)}",
    "#xa-bh .xa-bh-tilt{position:absolute;inset:1px;transform:rotate(-18deg) scaleY(.42);",
    "transition:transform .18s ease}",
    "#xa-bh.xa-bh-hot .xa-bh-tilt{transform:rotate(-18deg) scaleY(.42) scale(1.35)}",
    "#xa-bh .xa-bh-disk{position:absolute;inset:0;border-radius:50%;",
    "background:conic-gradient(from 0deg,transparent 0deg,#ff69b4 70deg,#fbcfe8 130deg,transparent 190deg,#ec4899 260deg,#f0abfc 320deg,transparent 360deg);",
    "-webkit-mask:radial-gradient(circle,transparent 52%,#000 58%,#000 80%,transparent 88%);",
    "mask:radial-gradient(circle,transparent 52%,#000 58%,#000 80%,transparent 88%);",
    "animation:xa-bh-spin 2.4s linear infinite;filter:drop-shadow(0 0 3px rgba(255,105,180,.8))}",
    "#xa-bh.xa-bh-hot .xa-bh-disk{animation-duration:1.1s;filter:drop-shadow(0 0 6px rgba(255,105,180,1)) brightness(1.25)}",
    "@keyframes xa-bh-spin{to{transform:rotate(360deg)}}",
    "#xa-bh .xa-bh-core{position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;",
    "border-radius:50%;background:#000;transition:transform .15s ease;",
    "box-shadow:0 0 0 1.5px rgba(255,105,180,.95),0 0 10px 3px rgba(236,72,153,.55)}",
    "#xa-bh.xa-bh-down .xa-bh-core{transform:scale(.65)}",
    "#xa-bh.xa-bh-down .xa-bh-tilt{transform:rotate(-18deg) scaleY(.42) scale(.8)}",
    ".xa-bh-spark{position:fixed;left:0;top:0;width:2.5px;height:2.5px;border-radius:50%;",
    "pointer-events:none;z-index:99998;background:#f9a8d4;box-shadow:0 0 4px 1px rgba(255,105,180,.8);will-change:transform,opacity}"
  ].join("\n");

  var el = null, tx = -100, ty = -100, x = -100, y = -100;
  var shown = false, lastSpark = 0, sparks = [];

  function ensure() {
    if (!document.body || !document.head) return false;
    if (!document.getElementById("xa-bh-css")) {
      var st = document.createElement("style");
      st.id = "xa-bh-css";
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (!document.getElementById("xa-bh")) {
      el = document.createElement("div");
      el.id = "xa-bh";
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = '<div class="xa-bh-glow"></div>' +
        '<div class="xa-bh-tilt"><div class="xa-bh-disk"></div></div>' +
        '<div class="xa-bh-core"></div>';
      document.body.appendChild(el);
    } else {
      el = document.getElementById("xa-bh");
    }
    return true;
  }

  function spawnSpark(now) {
    if (sparks.length > 22 || now - lastSpark < 80) return;
    lastSpark = now;
    var a = Math.random() * Math.PI * 2;
    var r = 15 + Math.random() * 9;
    var s = document.createElement("div");
    s.className = "xa-bh-spark";
    if (Math.random() < 0.3) s.style.background = "#fff";
    document.body.appendChild(s);
    sparks.push({ el: s, a: a, r: r, born: now });
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!el || !document.body.contains(el)) { ensure(); if (!el) return; }
    x += (tx - x) * 0.6;
    y += (ty - y) * 0.6;
    el.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    for (var i = sparks.length - 1; i >= 0; i--) {
      var p = sparks[i];
      p.a += 0.16;
      p.r -= 0.55;
      if (p.r <= 4 || now - p.born > 900) {
        p.el.remove();
        sparks.splice(i, 1);
        continue;
      }
      var sx = x + Math.cos(p.a) * p.r;
      var sy = y + Math.sin(p.a) * p.r * 0.55;
      p.el.style.transform = "translate3d(" + sx + "px," + sy + "px,0)";
      p.el.style.opacity = Math.min(1, p.r / 12).toFixed(2);
    }
  }

  document.addEventListener("mousemove", function (e) {
    tx = e.clientX; ty = e.clientY;
    if (!shown) { x = tx; y = ty; shown = true; }
    if (!ensure()) return;
    var t = e.target;
    var textField = t && t.closest && t.closest("input,textarea,[contenteditable]");
    el.classList.toggle("xa-bh-show", !textField);
    document.documentElement.classList.add("xa-bh-on");
    var hot = t && t.closest && t.closest("a,button,[role='button'],summary,label,select");
    el.classList.toggle("xa-bh-hot", !!hot && !textField);
    spawnSpark(performance.now());
  }, { passive: true });

  document.addEventListener("mousedown", function () {
    if (el) el.classList.add("xa-bh-down");
  });
  document.addEventListener("mouseup", function () {
    if (el) el.classList.remove("xa-bh-down");
  });
  document.addEventListener("mouseleave", function () {
    if (el) el.classList.remove("xa-bh-show");
    shown = false;
  });

  /* React hydration can wipe body children it did not render;
     re-add the cursor if that happens (same pattern as galaxy). */
  function watch() {
    if (!document.body) { setTimeout(watch, 50); return; }
    ensure();
    new MutationObserver(function () {
      if (!document.getElementById("xa-bh")) ensure();
    }).observe(document.body, { childList: true });
  }
  watch();
  requestAnimationFrame(frame);
})();
