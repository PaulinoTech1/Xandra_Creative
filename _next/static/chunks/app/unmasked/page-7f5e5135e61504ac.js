(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[132],{5136:function(e,t,r){Promise.resolve().then(r.bind(r,195))},195:function(e,t,r){"use strict";r.r(t),r.d(t,{default:function(){return d}});var n=r(7437),a=r(7648),s=r(2660),l=r(2869),i=r(2265);function o(){let e=(0,i.useRef)(null),[t,r]=(0,i.useState)({width:600,height:600}),[a,s]=(0,i.useState)(0),[l,o]=(0,i.useState)(1),[c,d]=(0,i.useState)(12),[u,p]=(0,i.useState)(0),[m,h]=(0,i.useState)(!1),[x,f]=(0,i.useState)("circle"),[v,g]=(0,i.useState)(1),b=(0,i.useRef)(0),y=(0,i.useRef)({x:0,y:0,isDown:!1});return(0,i.useEffect)(()=>{let t=()=>{var t;let n=null===(t=e.current)||void 0===t?void 0:t.parentElement;if(!n)return;let a=Math.min(600,n.clientWidth-32,.5*window.innerHeight);r({width:a,height:a})};return t(),window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)},[]),(0,i.useEffect)(()=>{let r=e.current;if(!r)return;let n=r.getContext("2d");if(!n)return;let s=0,i=[],o=(e,r)=>{let n=t.width/2,a=t.height/2,l=Math.atan2(r-a,e-n);i.push({x:e-n,y:r-a,vx:.5*Math.cos(l),vy:.5*Math.sin(l),size:4*Math.random()+2,color:"hsl(".concat((u+.5*Math.sqrt((e-n)**2+(r-a)**2)+10*s)%360,", 80%, 60%)"),life:1})},d=e=>{let t=r.getBoundingClientRect(),n=e.clientX-t.left,a=e.clientY-t.top;y.current.x=n,y.current.y=a,y.current.isDown&&Math.random()>.7&&o(n,a)},p=e=>{y.current.isDown=!0;let t=r.getBoundingClientRect();o(e.clientX-t.left,e.clientY-t.top)},h=()=>{y.current.isDown=!1},f=e=>{e.preventDefault();let t=r.getBoundingClientRect(),n=e.touches[0],a=n.clientX-t.left,s=n.clientY-t.top;y.current.x=a,y.current.y=s,Math.random()>.7&&o(a,s)},g=e=>{e.preventDefault();let t=r.getBoundingClientRect(),n=e.touches[0];o(n.clientX-t.left,n.clientY-t.top)};r.addEventListener("mousemove",d),r.addEventListener("mousedown",p),r.addEventListener("mouseup",h),r.addEventListener("touchmove",f,{passive:!1}),r.addEventListener("touchstart",g,{passive:!1});let j=(e,t,r,a,s)=>{switch(n.fillStyle=s.replace("60%","".concat(60*a,"%")),x){case"circle":n.beginPath(),n.arc(e,t,r,0,2*Math.PI),n.fill();break;case"square":n.fillRect(e-r,t-r,2*r,2*r);break;case"triangle":n.beginPath(),n.moveTo(e,t-r),n.lineTo(e+r,t+r),n.lineTo(e-r,t+r),n.closePath(),n.fill();break;case"star":n.beginPath();for(let a=0;a<5;a++){let s=a*Math.PI*4/5-Math.PI/2,l=a%2==0?r:.5*r,i=e+Math.cos(s)*l,o=t+Math.sin(s)*l;0===a?n.moveTo(i,o):n.lineTo(i,o)}n.closePath(),n.fill()}},w=()=>{if(s+=.01*l*(m?-1:1),n.fillStyle="rgba(10, 10, 20, 0.15)",n.fillRect(0,0,t.width,t.height),n.save(),n.translate(t.width/2,t.height/2),Math.random()>.95){let e=Math.random()*Math.PI*2,r=100*Math.random()+50;o(t.width/2+Math.cos(e)*r,t.height/2+Math.sin(e)*r)}for(let e=i.length-1;e>=0;e--){let t=i[e];if(t.x+=t.vx,t.y+=t.vy,t.life-=.01,t.color="hsl(".concat((u+.5*Math.sqrt(t.x**2+t.y**2)+20*s)%360,", 80%, 60%)"),t.life<=0){i.splice(e,1);continue}for(let e=0;e<v;e++){let r=1-.15*e,l=t.life*(1-.2*e);for(let e=0;e<c;e++){let i=e*Math.PI*2/c+a+.5*s;n.save(),n.rotate(i),j(t.x*r,t.y*r,t.size*t.life*r,l,t.color),j(t.x*r,-t.y*r,t.size*t.life*r,l,t.color),n.restore()}}}n.restore(),b.current=requestAnimationFrame(w)};return w(),()=>{cancelAnimationFrame(b.current),r.removeEventListener("mousemove",d),r.removeEventListener("mousedown",p),r.removeEventListener("mouseup",h),r.removeEventListener("touchmove",f),r.removeEventListener("touchstart",g)}},[t,a,l,c,u,m,x,v]),(0,n.jsx)("div",{className:"w-full max-w-2xl mx-auto p-4",children:(0,n.jsxs)("div",{className:"space-y-4",children:[(0,n.jsx)("div",{className:"rounded-2xl overflow-hidden shadow-2xl ring-1 ring-purple-500/30 bg-slate-900/80 backdrop-blur",children:(0,n.jsx)("canvas",{ref:e,width:t.width,height:t.height,className:"block w-full h-auto cursor-crosshair touch-none",style:{background:"radial-gradient(circle, #1a1a2e 0%, #0a0a14 100%)"}})}),(0,n.jsx)("div",{className:"text-center text-sm text-purple-300 italic",children:"Click or drag to create patterns"}),(0,n.jsxs)("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[(0,n.jsxs)("div",{className:"bg-slate-800/50 backdrop-blur rounded-xl p-4 space-y-2",children:[(0,n.jsxs)("div",{className:"flex justify-between items-center",children:[(0,n.jsx)("span",{className:"text-sm font-medium text-purple-200",children:"Speed"}),(0,n.jsxs)("span",{className:"text-xs text-purple-400",children:[l.toFixed(1),"x"]})]}),(0,n.jsx)("input",{type:"range",min:"0.1",max:"3",step:"0.1",value:l,onChange:e=>o(parseFloat(e.target.value)),className:"w-full accent-purple-500"})]}),(0,n.jsxs)("div",{className:"bg-slate-800/50 backdrop-blur rounded-xl p-4 space-y-2",children:[(0,n.jsxs)("div",{className:"flex justify-between items-center",children:[(0,n.jsx)("span",{className:"text-sm font-medium text-purple-200",children:"Segments"}),(0,n.jsx)("span",{className:"text-xs text-purple-400",children:c})]}),(0,n.jsx)("input",{type:"range",min:"3",max:"24",step:"1",value:c,onChange:e=>d(parseInt(e.target.value)),className:"w-full accent-purple-500"})]}),(0,n.jsxs)("div",{className:"bg-slate-800/50 backdrop-blur rounded-xl p-4 space-y-2",children:[(0,n.jsxs)("div",{className:"flex justify-between items-center",children:[(0,n.jsx)("span",{className:"text-sm font-medium text-purple-200",children:"Rotation"}),(0,n.jsxs)("span",{className:"text-xs text-purple-400",children:[Math.round(180*a/Math.PI),"\xb0"]})]}),(0,n.jsx)("input",{type:"range",min:"0",max:2*Math.PI,step:"0.1",value:a,onChange:e=>s(parseFloat(e.target.value)),className:"w-full accent-purple-500"})]}),(0,n.jsxs)("div",{className:"bg-slate-800/50 backdrop-blur rounded-xl p-4 space-y-2",children:[(0,n.jsxs)("div",{className:"flex justify-between items-center",children:[(0,n.jsx)("span",{className:"text-sm font-medium text-purple-200",children:"Color Shift"}),(0,n.jsxs)("span",{className:"text-xs text-purple-400",children:[u,"\xb0"]})]}),(0,n.jsx)("input",{type:"range",min:"0",max:"360",step:"1",value:u,onChange:e=>p(parseInt(e.target.value)),className:"w-full accent-purple-500"})]}),(0,n.jsxs)("div",{className:"bg-slate-800/50 backdrop-blur rounded-xl p-4 space-y-2",children:[(0,n.jsxs)("div",{className:"flex justify-between items-center",children:[(0,n.jsx)("span",{className:"text-sm font-medium text-purple-200",children:"Layers"}),(0,n.jsx)("span",{className:"text-xs text-purple-400",children:v})]}),(0,n.jsx)("input",{type:"range",min:"1",max:"5",step:"1",value:v,onChange:e=>g(parseInt(e.target.value)),className:"w-full accent-purple-500"})]}),(0,n.jsx)("div",{className:"bg-slate-800/50 backdrop-blur rounded-xl p-4 space-y-2",children:(0,n.jsxs)("div",{className:"flex justify-between items-center",children:[(0,n.jsx)("span",{className:"text-sm font-medium text-purple-200",children:"Reverse"}),(0,n.jsxs)("label",{className:"relative inline-flex items-center cursor-pointer",children:[(0,n.jsx)("input",{type:"checkbox",checked:m,onChange:e=>h(e.target.checked),className:"sr-only peer"}),(0,n.jsx)("div",{className:"w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"})]})]})})]}),(0,n.jsxs)("div",{className:"bg-slate-800/50 backdrop-blur rounded-xl p-4",children:[(0,n.jsx)("div",{className:"flex justify-between items-center mb-3",children:(0,n.jsx)("span",{className:"text-sm font-medium text-purple-200",children:"Shape"})}),(0,n.jsx)("div",{className:"grid grid-cols-4 gap-2",children:["circle","square","triangle","star"].map(e=>(0,n.jsx)("button",{onClick:()=>f(e),className:"py-2 px-4 rounded-lg text-sm font-medium transition-all ".concat(x===e?"bg-purple-500 text-white":"bg-slate-700 text-purple-300 hover:bg-slate-600"),children:e.charAt(0).toUpperCase()+e.slice(1)},e))})]})]})})}let c=e=>{let{className:t=""}=e;return(0,n.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor",className:t,xmlns:"http://www.w3.org/2000/svg",children:(0,n.jsx)("path",{d:"M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"})})};function d(){return(0,n.jsxs)("div",{className:"min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden",children:[(0,n.jsx)("div",{className:"fixed inset-0 overflow-hidden pointer-events-none",children:(0,n.jsx)("div",{className:"stars"})}),(0,n.jsxs)("div",{className:"container mx-auto px-4 py-8 min-h-screen flex flex-col relative z-10",children:[(0,n.jsx)("div",{className:"mb-8",children:(0,n.jsxs)(a.default,{href:"/",className:"inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors",children:[(0,n.jsx)(s.Z,{className:"w-5 h-5"}),(0,n.jsx)("span",{children:"Back to Command Center"})]})}),(0,n.jsx)("div",{className:"flex-1 flex flex-col items-center justify-center",children:(0,n.jsxs)("div",{className:"text-center space-y-8 max-w-3xl w-full px-4",children:[(0,n.jsxs)("div",{className:"space-y-4 shake-subtle",children:[(0,n.jsx)("h1",{className:"text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-pulse",children:"Unmasked"}),(0,n.jsx)("p",{className:"text-xl md:text-2xl text-purple-200 max-w-2xl mx-auto leading-relaxed",children:"Vulnerability and authenticity as someone with autism"})]}),(0,n.jsx)("div",{className:"mt-8 p-6 md:p-8 bg-slate-800/50 backdrop-blur-md border border-purple-500/30 rounded-lg shadow-lg cosmic-glow",children:(0,n.jsx)("p",{className:"text-base md:text-lg text-gray-300 leading-relaxed",children:"This is where the mask comes off. A space dedicated to raw, unfiltered conversations about living with autism. No filters, no pretending, just real talk about the challenges, victories, and everything in between."})}),(0,n.jsx)("div",{className:"mt-12 flex flex-col gap-6 items-center w-full max-w-xl mx-auto",children:(0,n.jsx)("a",{href:"https://www.tiktok.com/@xandrathecreator?_r=1&_t=ZT-93cCF1xJTBu",target:"_blank",rel:"noopener noreferrer",className:"w-full group",children:(0,n.jsxs)(l.z,{className:"w-full py-8 md:py-10 text-xl md:text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 text-white border-0 rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 cosmic-glow group-hover:animate-pulse",children:[(0,n.jsx)(c,{className:"w-8 h-8 md:w-10 md:h-10 mr-3 md:mr-4"}),"Xandra the creator"]})})}),(0,n.jsx)("div",{className:"mt-12 text-center",children:(0,n.jsx)("p",{className:"text-sm md:text-base text-purple-300 italic",children:"Join the conversation. Be yourself. Unmask with me."})}),(0,n.jsx)("div",{className:"mt-16",children:(0,n.jsx)(o,{})})]})})]}),(0,n.jsx)("div",{className:"fixed inset-0 pointer-events-none",children:Array.from({length:30}).map((e,t)=>(0,n.jsx)("div",{className:"absolute w-1 h-1 bg-purple-400 rounded-full animate-twinkle",style:{left:"".concat(100*Math.random(),"%"),top:"".concat(100*Math.random(),"%"),animationDelay:"".concat(3*Math.random(),"s"),opacity:.6*Math.random()+.2}},t))})]})}},2869:function(e,t,r){"use strict";r.d(t,{z:function(){return c}});var n=r(7437),a=r(2265),s=r(7495),l=r(535),i=r(4508);let o=(0,l.j)("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90",outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-10 px-4 py-2",sm:"h-9 rounded-md px-3",lg:"h-11 rounded-md px-8",icon:"h-10 w-10"}},defaultVariants:{variant:"default",size:"default"}}),c=a.forwardRef((e,t)=>{let{className:r,variant:a,size:l,asChild:c=!1,...d}=e,u=c?s.g7:"button";return(0,n.jsx)(u,{className:(0,i.cn)(o({variant:a,size:l,className:r})),ref:t,...d})});c.displayName="Button"},4508:function(e,t,r){"use strict";r.d(t,{cn:function(){return s}});var n=r(1994),a=r(3335);function s(){for(var e=arguments.length,t=Array(e),r=0;r<e;r++)t[r]=arguments[r];return(0,a.m6)((0,n.W)(t))}},7495:function(e,t,r){"use strict";r.d(t,{Z8:function(){return d},g7:function(){return u}});var n,a=r(2265),s=r(8575),l=r(7437),i=Symbol.for("react.lazy"),o=(n||(n=r.t(a,2)))[" use ".trim().toString()];function c(e){var t;return null!=e&&"object"==typeof e&&"$$typeof"in e&&e.$$typeof===i&&"_payload"in e&&"object"==typeof(t=e._payload)&&null!==t&&"then"in t}function d(e){let t=function(e){let t=a.forwardRef((e,t)=>{let{children:r,...n}=e;if(c(r)&&"function"==typeof o&&(r=o(r._payload)),a.isValidElement(r)){var l;let e,i;let o=(l=r,(e=Object.getOwnPropertyDescriptor(l.props,"ref")?.get)&&"isReactWarning"in e&&e.isReactWarning?l.ref:(e=Object.getOwnPropertyDescriptor(l,"ref")?.get)&&"isReactWarning"in e&&e.isReactWarning?l.props.ref:l.props.ref||l.ref),c=function(e,t){let r={...t};for(let n in t){let a=e[n],s=t[n];/^on[A-Z]/.test(n)?a&&s?r[n]=(...e)=>{let t=s(...e);return a(...e),t}:a&&(r[n]=a):"style"===n?r[n]={...a,...s}:"className"===n&&(r[n]=[a,s].filter(Boolean).join(" "))}return{...e,...r}}(n,r.props);return r.type!==a.Fragment&&(c.ref=t?(0,s.F)(t,o):o),a.cloneElement(r,c)}return a.Children.count(r)>1?a.Children.only(null):null});return t.displayName=`${e}.SlotClone`,t}(e),r=a.forwardRef((e,r)=>{let{children:n,...s}=e;c(n)&&"function"==typeof o&&(n=o(n._payload));let i=a.Children.toArray(n),d=i.find(m);if(d){let e=d.props.children,n=i.map(t=>t!==d?t:a.Children.count(e)>1?a.Children.only(null):a.isValidElement(e)?e.props.children:null);return(0,l.jsx)(t,{...s,ref:r,children:a.isValidElement(e)?a.cloneElement(e,void 0,n):null})}return(0,l.jsx)(t,{...s,ref:r,children:n})});return r.displayName=`${e}.Slot`,r}var u=d("Slot"),p=Symbol("radix.slottable");function m(e){return a.isValidElement(e)&&"function"==typeof e.type&&"__radixId"in e.type&&e.type.__radixId===p}},535:function(e,t,r){"use strict";r.d(t,{j:function(){return l}});var n=r(1994);let a=e=>"boolean"==typeof e?`${e}`:0===e?"0":e,s=n.W,l=(e,t)=>r=>{var n;if((null==t?void 0:t.variants)==null)return s(e,null==r?void 0:r.class,null==r?void 0:r.className);let{variants:l,defaultVariants:i}=t,o=Object.keys(l).map(e=>{let t=null==r?void 0:r[e],n=null==i?void 0:i[e];if(null===t)return null;let s=a(t)||a(n);return l[e][s]}),c=r&&Object.entries(r).reduce((e,t)=>{let[r,n]=t;return void 0===n||(e[r]=n),e},{});return s(e,o,null==t?void 0:null===(n=t.compoundVariants)||void 0===n?void 0:n.reduce((e,t)=>{let{class:r,className:n,...a}=t;return Object.entries(a).every(e=>{let[t,r]=e;return Array.isArray(r)?r.includes({...i,...c}[t]):({...i,...c})[t]===r})?[...e,r,n]:e},[]),null==r?void 0:r.class,null==r?void 0:r.className)}}},function(e){e.O(0,[569,453,971,117,744],function(){return e(e.s=5136)}),_N_E=e.O()}]);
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
