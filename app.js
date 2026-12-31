"use strict";(()=>{var ja={dice:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 8h.02M16 8h.02M8 16h.02M16 16h.02" stroke-width="3"/>',undo:'<path d="M10 5 4 11l6 6M4 11h10a6 6 0 0 1 6 6v2"/>',play:'<rect x="8" y="4" width="12" height="16" rx="2" transform="rotate(12 14 12)"/><path d="M10 5L6 4a2 2 0 0 0-2 2L2 17q0 2 3 2l4 1M14 9l-2 3 2 3 2-3Z"/>',count:'<path d="M5 3v18M10 3v18M15 3v18M20 3v18M2 17L22 7"/>',grid:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 10v10M15 10v10"/>',stats:'<path d="M5 20v-7M12 20V4M19 20V9" stroke-width="3"/>',volume:'<path d="M11 4L5 9H2v6h3l6 5ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',mute:'<path d="M11 4L5 9H2v6h3l6 5ZM16 9l6 6m0-6-6 6"/>',settings:'<path d="M10 2h4l.7 2.6 2 1.2 2.6-.7 2 3.5-1.9 2v2.8l1.9 2-2 3.5-2.6-.7-2 1.2L14 22h-4l-.7-2.6-2-1.2-2.6.7-2-3.5 1.9-2v-2.8l-1.9-2 2-3.5 2.6.7 2-1.2Z"/><circle cx="12" cy="12" r="3.4"/>',cards:'<path d="M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',coins:'<ellipse cx="12" cy="6" rx="9" ry="3.5"/><path d="M3 6v12c0 4.7 18 4.7 18 0V6M3 10c0 4.7 18 4.7 18 0M3 14c0 4.7 18 4.7 18 0"/>',down:'<path d="M6 9l6 6 6-6"/>',refresh:'<path d="M3 11a9 9 0 1 1 3 8M3 5v6h6"/>',clock:'<path d="M3 11a9 9 0 1 1 3 8M3 5v6h6M12 7v6l3 2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',flame:'<path d="M12 22c-7 0-10-7-6-13 0 0 0 3 2 4-1-5 5-7 4-11 5 4 6 7 5 10 1 0 2-2 2-2 4 8-2 12-7 12Z"/><path d="M12 22q-5-1 0-8 6 7 0 8Z"/>',check:'<path d="M4 12l5 5L20 6"/>',cross:'<path d="M6 6l12 12M6 18L18 6"/>',close:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6m-6 0 6-6"/>',plus:'<path d="M12 4v16M4 12h16" stroke-width="2.6"/>',hit:'<path d="M7.5 13.5V3.8a1.8 1.8 0 0 1 3.6 0v7-2a1.7 1.7 0 0 1 3.4 0v2.8-1.3a1.7 1.7 0 0 1 3.4 0v2.3-1a1.6 1.6 0 0 1 3.2 0V15a7 7 0 0 1-7 7h-1.8a7 7 0 0 1-5.6-2.8l-3.6-4.8a1.85 1.85 0 0 1 2.7-2.5l1.7 1.6Z"/>',hand:'<g transform="translate(.8 3) scale(.84) rotate(-18 12 12)" stroke-width="2.1"><path d="M7 12V5a1.7 1.7 0 0 1 3.4 0v5-7a1.7 1.7 0 0 1 3.4 0v7-5a1.7 1.7 0 0 1 3.4 0v6-3a1.7 1.7 0 0 1 3.4 0v6a8 8 0 0 1-14 5L2 12q-.3-3.5 2.8-2L7 13Z"/></g><path d="M16.2 5.6q2 1 2.6 3.1M17.6 2.1q4 2 5 6.1M1.5 17.6q.8 2.3 3.2 3.3" stroke-width="1.55"/>',double:'<path d="M22 4h-2L14 2q-1.4-.4-3 0L6 3.5l-3.2 4a1.6 1.6 0 0 0 2.6 2l2.9-2.8 3.2-1M15 6.7 11 8a1.7 1.7 0 0 0 .5 3.4l5.3-.4c2.5 0 3-1.6 5.2-1.6"/><path d="M2.8 10.6q0-1.3 6.4-1.2m-6.4 1.2v2.7c0 2.4 11 2.4 11 0v-1.8M2.8 18.6v1.6c0 2.5 11 2.5 11 0v-1.6c0-2.2-11-2.2-11 0Z" stroke-width="1.7"/>',split:'<path d="M5.6 11.7 4.3 4.7a1.8 1.8 0 0 1 3.5-.8l2.3 7.5 2.1-8.1a1.8 1.8 0 0 1 3.5.8l-1.4 7.7v1.6-1.5a1.75 1.75 0 0 1 3.5 0v2.5-1.1a1.7 1.7 0 0 1 3.4 0V15a7 7 0 0 1-7 7h-1.9a7 7 0 0 1-5.8-3.1l-1.6-2.4c-1.1-1.6-.7-3.6.7-4.8Z"/>',skip:'<path d="M5 5v14l11-7ZM19 5v14"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',minus:'<path d="M4 12h16"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2l-2 2v.5M12 17v.1"/>',edit:'<path d="M4 16 16 4l4 4L8 20l-5 1ZM14 6l4 4"/>',book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',checkCircle:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',shuffle:'<path d="M3 6h3q3 0 5 4m2 4q2 4 5 4h3M18 3l3 3-3 3M3 18h3q3 0 6-6t6-6h3m-3 9 3 3-3 3"/>',eye:'<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',cloud:'<path d="M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9M9 16l2 2 4-5"/>'};function f(e){return`<svg class="icon i-${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ja[e]}</svg>`}var Ba="64ae2c8dab1e116b";function Va(e){return new Promise((t,o)=>{let a=new MessageChannel,n=window.setTimeout(()=>s(),2e4);function s(c){clearTimeout(n),e.removeEventListener("statechange",r),a.port1.close(),c?t(c):o(new Error("Update did not finish"))}function r(){e.state==="redundant"&&s(),e.state==="activated"&&(e.removeEventListener("statechange",r),a.port1.onmessage=c=>s(c.data),e.postMessage("21trainer:version",[a.port2]))}e.addEventListener("statechange",r),r()})}function Ht(e,t){let o=navigator.serviceWorker,a,n,s=!1,r=0;async function c(l){await Va(l)!==Ba&&(s=!0,t("ready"))}async function d(){r=Date.now();try{a||(a=await o.register("./sw.js",{updateViaCache:"none"}),a.active&&e("Offline ready")),navigator.onLine&&!a.installing&&await a.update();let l=a.installing??a.waiting??a.active;if(!l)throw new Error("Missing worker");return await c(l),e("Offline ready"),navigator.onLine?"latest":"offline"}catch{return!o.controller&&!a?.active&&e("Online only"),navigator.onLine?"failed":"offline"}}async function h(l=!1){if(s)return;l&&t("checking"),n??=d().finally(()=>{n=void 0});let m=await n;l&&!s&&t(m)}return o.addEventListener("controllerchange",()=>{let l=o.controller;l&&(e("Offline ready"),c(l).catch(()=>{}))}),window.addEventListener("online",()=>{h()}),document.addEventListener("visibilitychange",()=>{!document.hidden&&Date.now()-r>=6e4&&h()}),window.setInterval(()=>{document.hidden||h()},30*6e4),h(),()=>h(!0)}function Et(){let e=document.createElement("div");e.id="control-tip",e.className="tooltip",e.setAttribute("role","tooltip");let t=null,o=null,a=0,n=null,s=null,r=!1,c=l=>l.target.closest?.("[aria-description]");function d(){clearTimeout(a),t?.removeAttribute("aria-describedby"),e.remove(),t=null,n=null}function h(l){if(!l.isConnected)return;t=l,e.textContent=l.getAttribute("aria-description");let m=l.closest("dialog")||document.body;m.append(e),l.setAttribute("aria-describedby",e.id);let w=(l.closest(".player,.house")??l).getBoundingClientRect(),T=m===document.body?{left:0,right:innerWidth}:m.getBoundingClientRect(),A=(w.left+w.right)/2,y=Math.max(T.left+10,Math.min(A-e.offsetWidth/2,T.right-e.offsetWidth-10)),v=w.top>e.offsetHeight+18;e.classList.toggle("above",v),e.style.left=y+"px",e.style.top=(v?w.top-e.offsetHeight-9:w.bottom+9)+"px",e.style.setProperty("--tip-x",A-y+"px")}return document.addEventListener("pointermove",l=>{if(l.pointerType!=="mouse"||l.buttons)return;let m=c(l);!m||m===o||(o=m,d(),a=window.setTimeout(()=>h(m),400))}),document.addEventListener("pointerout",l=>{if(l.pointerType!=="mouse")return;let m=c(l);m&&!m.contains(l.relatedTarget)&&(o=null,clearTimeout(a),a=window.setTimeout(d,150))}),e.onpointerenter=()=>clearTimeout(a),e.onpointerleave=d,document.addEventListener("pointerdown",l=>{r=!1,s=null,d();let m=c(l);!m||!l.isPrimary||l.pointerType==="mouse"||(n={id:l.pointerId,x:l.clientX,y:l.clientY},a=window.setTimeout(()=>{s=m,h(m)},460))}),document.addEventListener("pointermove",l=>{n?.id===l.pointerId&&Math.hypot(l.clientX-n.x,l.clientY-n.y)>10&&d()}),document.addEventListener("pointerup",()=>{n&&clearTimeout(a),n=null}),document.addEventListener("pointercancel",d),document.addEventListener("contextmenu",l=>{c(l)&&(n||s)&&l.preventDefault()}),document.addEventListener("click",l=>{s&&s===c(l)?(s=null,l.preventDefault(),l.stopImmediatePropagation()):d()},!0),document.addEventListener("keydown",l=>{r=l.key==="Tab",s=null,l.key==="Escape"&&t&&(l.preventDefault(),l.stopImmediatePropagation()),d()},!0),document.addEventListener("focusin",l=>{let m=c(l);r&&m&&l.target===m&&h(m)}),document.addEventListener("focusout",l=>{l.target===t&&r&&d()}),window.addEventListener("scroll",d,!0),window.addEventListener("resize",d),d}var k=e=>document.querySelector(e),b=k("#modal"),O=k("#app"),he=Et(),ot='<svg class="mark" width="42" height="42" viewBox="68 68 376 376" aria-hidden="true"><use href="#hard-eight"/></svg>',pe='<div class="rail"></div><div class="rail inner"></div>',Ae={blackjack:"Blackjack",craps:"Craps"},Te={};function Pt(e,t){Te=t,e.addEventListener("abort",()=>{Te={}})}var nt=location.protocol==="file:"?"Offline file":"Caching\u2026",qe,Ye="idle";function rt(){return`<button class="availability" data-do="offline" aria-description="Install Hard Eight and play offline."><span class="dot"></span><span id="offline-status">${nt}</span></button>
    <button class="availability" data-do="reload" aria-label="Update ready, tap to reload" aria-description="Reload Hard Eight. Your games are saved.">${f("refresh")}<span>Update ready</span></button>`}function Ze(e,t,o){return`<div class="bar">
    <button class="brand" data-do="games" aria-label="Switch game" aria-description="Choose Blackjack or Craps. Your place at each table is saved.">
      ${ot}<span>Hard Eight<small>${Ae[e]} ${f("down")}</small></span>
    </button>
    ${t}
    <div class="utility">${rt()}
      ${o===void 0?"":`<button class="icon-button" data-do="sound" aria-label="${o?"Mute sounds":"Enable sounds"}">${f(o?"volume":"mute")}</button>`}
      <button class="icon-button" data-do="settings" aria-label="Settings">${f("settings")}</button>
    </div>
  </div>`}function B(){b.close(),b.innerHTML="",b.removeAttribute("data-kind"),b.removeAttribute("data-locked"),Te.resume?.()}function q(e,t,o="info",a=!1){Te.pause?.(),b.dataset.kind=o,b.toggleAttribute("data-locked",a),b.innerHTML=e?`<div class="dialog-head"><h2 id="dialog-title">${e}</h2>
    ${a?"":`<button data-do="close" class="icon-button" aria-label="Close">${f("cross")}</button>`}</div>${t}`:t,Te.describe?.(b),b.open||b.showModal(),b.scrollTop=0,a&&b.querySelector("button")?.focus({preventScroll:!0}),o==="settings"&&jt(Ye)}function G(e,t,o="info"){q(e,t+'<button class="primary fill" data-do="close">Got it</button>',o)}function Ne(){return`<button class="setting" data-do="games">Switch game ${f("shuffle")}</button>
    ${qe?`<button class="setting" data-do="check-update"><span>Check for updates</span>${f("refresh")}</button>
    <small id="update-message" role="status"></small>`:""}
    <button class="setting" data-do="offline">Offline and installation ${f("cloud")}</button>`}var Oa={idle:"",checking:"Checking for updates\u2026",latest:"You\u2019re up to date.",ready:"Update ready. Your games and progress will carry over.",offline:"You\u2019re offline. Reconnect to check for updates.",failed:"Couldn\u2019t check for updates. Try again in a moment."};function jt(e){Ye=e;let t=e==="ready";k("#header").toggleAttribute("data-update-ready",t);let o=b.querySelector('[data-do="check-update"]');o&&(o.disabled=e==="checking",o.querySelector("span").textContent=t?"Reload to update":"Check for updates",k("#update-message").textContent=Oa[e])}function Rt(e){nt=e,k("#offline-status").textContent=e}function Bt(e){b.addEventListener("cancel",t=>{t.preventDefault(),b.hasAttribute("data-locked")||B()}),b.addEventListener("click",t=>{if(t.target!==b||b.hasAttribute("data-locked"))return;let o=b.getBoundingClientRect();(t.clientX<o.left||t.clientX>o.right||t.clientY<o.top||t.clientY>o.bottom)&&B()}),document.addEventListener("click",t=>{let o=t.target.closest("button")?.dataset.do;o==="games"&&e(),o==="close"&&B(),o==="offline"&&G(nt,`<p>Open Hard Eight in Safari. Tap Share, choose Add to Home Screen and enable Open as Web App.</p>
      <p>Launch from your Home Screen once while connected and wait for \u201COffline ready\u201D. Both games will then work in airplane mode.</p>
      ${qe?"<p>Updates download automatically. Tap \u201CUpdate ready\u201D to reload when it suits you, or use Check for updates in Settings.</p>":""}
      <p>Sessions and stats stay on this device. Removing website data clears them. Home Screen apps can have separate storage from Safari.</p>`),o==="check-update"&&Ye!=="ready"&&qe?.(),(o==="reload"||o==="check-update"&&Ye==="ready")&&(k("#warning").hidden||confirm("Storage is unavailable. Reload and lose unsaved progress?"))&&location.reload()}),location.protocol!=="file:"&&("serviceWorker"in navigator?qe=Ht(Rt,jt):Rt("Online only"))}var st=new Map;function Vt(){document.getElementById("warning").hidden=!1}function fe(e){try{let t=st.get(e)??localStorage.getItem(e);return t?JSON.parse(t):null}catch{return Vt(),null}}function me(e,t){let o=JSON.stringify(t);try{localStorage.setItem(e,o),st.delete(e)}catch{st.set(e,o),Vt()}}var K=["2","3","4","5","6","7","8","9","10","J","Q","K","A"],ge=["spades","hearts","diamonds","clubs"],be={hard:"Hard hands",soft:"Soft hands",pairs:"Pairs"},V={H:"Hit",S:"Stand",D:"Double",P:"Split"};function M({rank:e}){return e==="A"?11:Number(e)||10}function Ot(e,t){let o=e.rank==="A"?1:M(e),a=Array.from({length:11},(s,r)=>t*(r===10?16:4));a[o]--;function n(s,r,c=!1){if(s>21)return 1;if(r&&s<=11?s+10>17:s>=17)return 0;let h=0,l=0;for(let m=1;m<=10;m++){if(!a[m]||c&&(o===1&&m===10||o===10&&m===1))continue;let w=a[m]--;h+=w,l+=w*n(s+m,r||m===1),a[m]++}return l/h}return n(o,o===1,!0)}function Y(e,t=!0){let o=e.reduce((r,c)=>r+M(c),0),a=e.filter(r=>r.rank==="A").length;for(;o>21&&a;)o-=10,a--;let n=t&&e.length===2&&M(e[0])===M(e[1]),s=n?"pairs":a?"soft":"hard";return{total:o,soft:a>0,category:s,value:n?M(e[0]):o}}function Le({category:e,value:t}){return e==="pairs"?"Pair of "+(t===11?"aces":t+"s"):(e==="hard"?"Hard ":"Soft ")+t}function Ie(e,t,o=!0,a=6){let n=e.value,s=h=>({action:"H",reason:h}),r=h=>({action:"S",reason:h}),c=h=>({action:"P",reason:h});function d(h){return o?{action:"D",reason:h}:e.category==="soft"&&n>=18?r("Doubling is unavailable. Keep your strong soft total."):s("Doubling is unavailable. Draw another card to improve your hand.")}if(e.category==="pairs"){if(a===1){if(n===7&&t===10)return r("Two of the four sevens are already in your hand, so there are fewer ways to draw to 21. In single deck, keep this 14 against a ten.");if(n===9&&t===11)return c("The dealer has ruled out blackjack. With one deck and doubling after a split, playing two nines has a slight edge over keeping 18 here.");if(n===4&&t===4||n===3&&t===8)return c("Splitting gives you two chances to start a hand you can double. That tips this close single-deck decision toward splitting.")}if(n===11)return c("Each ace can start a strong hand with just one more card.");if(n===10)return r("Keep 20 together. Very few hands can beat it.");if(n===9)return t===7?r("Keep 18 against a 7. You already beat a likely dealer total of 17."):t>=10?r("Keep 18 against this strong upcard. A split puts both hands at risk."):c("Split nines against 2 through 6, 8 or 9. Two chances to make 19 are worth more here than keeping 18.");if(n===8)return c("Break up a hard 16 into two hands starting at 8. Each can become 18 with a ten-value card.");if(n===5)return t<10?d("Together your fives make 10. A ten-value draw makes 20, so double the strong hand instead of starting two weak ones."):s("Your fives make a strong starting total of 10. Hit to improve it without putting a second stake up against a ten or ace.");let h=n===4?a===1?4:5:2,l=7;return n===4&&(l=6),n===6&&a>2&&(l=6),(n===7&&a<=2||n===3&&a===1)&&(l=8),t>=h&&t<=l?c(n<5?`Split ${n}s against ${h} through ${l}. You get two chances to build a hand you can double.`:`Splitting breaks up a weak ${n*2}. Against ${h} through ${l}, two hands starting at ${n} are worth more.`):s(n<5?`You can safely draw to ${n*2}. Splitting would put a second stake on another low card against this upcard.`:`The dealer has a strong upcard. Hit to improve your ${n*2} without risking another stake on a second hand.`)}if(e.category==="soft"){if(n>=19)return n===19&&t===6?d("A 6 puts the dealer at risk of busting. Your ace makes the draw safe, and a ten-value card would still leave you with 19."):r("A soft 19 or higher is strong enough to keep here.");if(n===18)return t>=9?s("Against 9, 10 or ace, soft 18 needs help. The ace protects you from busting."):a===1&&t===2?r("In single deck, keep soft 18 against a 2."):t<=6?d("The dealer is vulnerable and your ace gives you a safe draw."):r("A ten under that upcard would give the dealer 17 or 18. Keep your 18 rather than risk turning it into a weaker hard hand.");let h=n>=15||n===14&&a<=2||a===1,l=n===17?a===1?2:3:h?4:5;return t>=l&&t<=6?d(`The ace gives you flexibility. Double soft ${n} against ${l} through 6.`):s("The ace can drop to 1, so one more card cannot bust this soft hand.")}return n>=17?r("On hard 17 or higher, the risk of busting outweighs the chance of improving."):n>=12?t>=(n===12?4:2)&&t<=6?r(`A ten would bust your ${n}. The dealer has to draw on 16 or less, so let them take that risk with this weak upcard.`):s(`Standing on ${n} only wins if the dealer busts. That happens too rarely against this upcard, so take a chance to improve.`):a===1&&n===8&&(t===5||t===6)?d("With a single deck, double hard 8 against 5 and 6."):a<=2&&n===9&&t===2?d("With one or two decks, double hard 9 against 2 through 6."):n===11||n===10&&t<=9||n===9&&t>=3&&t<=6?d(`One card cannot bust your ${n}, and a ten would make ${n+10}. You have enough of an advantage to double here.`):s("You cannot bust on the next card. Improve your total without doubling.")}var it=4;function _(e){return e.splitsLeft??(e.afterSplit?0:it)}function U(e){return e[Math.floor(Math.random()*e.length)]}function z(e=U(K)){return{rank:e,suit:U(ge)}}function ct(e){let t;if(e==="pairs"){let o=U(K);t=[z(o),z(o)]}else if(e==="soft")t=[z("A"),z(U(K.slice(0,8)))];else{let o=z(U(K.slice(0,-1))),a=K.filter(n=>n!=="A"&&M({...o,rank:n})!==M(o));t=[o,z(U(a))]}return t[0].suit===t[1].suit&&(t[1].suit=U(ge.filter(o=>o!==t[0].suit))),{cards:t,up:z(),afterSplit:!1}}function qt(e,t){let o=s=>{let r=s.trim().toUpperCase().split(/[,\s]+/);if(!r.every(c=>K.includes(c)))throw Error("Enter ranks from 2 to 10, J, Q, K or A.");return r},a=o(e).map(s=>z(s)),n=o(t);if(n.length>2)throw Error("Enter the dealer upcard and an optional hole card.");if(a.length<2||Y(a).total>=21&&!W(a))throw Error("Choose at least two player cards with a total below 21, or a natural blackjack.");return{cards:a,up:z(n[0]),hole:n[1]?z(n[1]):void 0,afterSplit:!1}}function ye(e){let t=e.dealer.concat(...e.hands),o=[];for(let a of K)for(let n of ge){let s=t.filter(r=>r.rank===a&&r.suit===n).length;for(let r=s;r<e.decks;r++)o.push({rank:a,suit:n})}return U(o)}function ve(e,t=!1,o,a=!1){let n={dealer:[e.up],decks:e.decks??6,bets:[10],hands:[e.cards.slice()],index:0,afterSplit:e.afterSplit,splitsLeft:_(e),mistakes:0,decisions:0,last:null,finished:!1,review:t,lastCorrect:!1},s=o??ye(n);for(;!o&&M(s)+M(e.up)===21;)s=ye(n);return n.dealer.push(s),(W(n.dealer)||!e.afterSplit&&W(e.cards))&&Zt(n,a),n}function ae(e){return{cards:e.hands[e.index].slice(),up:e.dealer[0],decks:e.decks,afterSplit:e.afterSplit,splitsLeft:_(e)}}function Z(e){return Y(e.cards,_(e)>0)}function ke(e){return Ie(Z(e),M(e.up),e.cards.length===2,e.decks)}function De(e,t){if(e.finished||e.dealerTurn)return!1;let o=ae(e);return t==="P"?Z(o).category==="pairs":o.afterSplit&&o.cards[0].rank==="A"?t==="S":t!=="D"||o.cards.length===2}function qa(e){let t=e.hands[e.index];return e.afterSplit&&t[0].rank==="A"?t[1].rank==="A"&&_(e)>0:Y(t).total<21}function Yt(e,t,o=ye,a=t,n=!1){if(!De(e,t))throw Error("Unavailable action");let s=e.reveals??=we(e);function r(d){let h=o(e);d.push(h),s.push({card:h,dealer:!1})}e.lastCorrect=ke(ae(e)).action===a,e.lastCorrect||e.mistakes++,e.decisions++,e.last=t;let c=e.hands[e.index];if(t==="P"){let d=e.index;e.splitsLeft=_(e)-1,e.afterSplit=!0,e.bets.splice(d,0,e.bets[d]),e.hands.splice(d,1,[c[0]],[c[1]]),r(e.hands[d]),r(e.hands[d+1])}else t==="D"&&(e.bets[e.index]*=2),(t==="H"||t==="D")&&r(c),t!=="H"&&e.index++;for(;e.index<e.hands.length&&!qa(e);)e.index++;e.index<e.hands.length||(e.index=e.hands.length-1,Zt(e,n,o))}function Zt(e,t,o=ye){e.dealerTurn="flip",t||dt(e,o)}function oe(e){return e.finished||e.dealerTurn==="draw"}function we(e){if(e.reveals)return e.reveals;let[t,...o]=e.hands.flat();return[{card:t,dealer:!1},{card:e.dealer[0],dealer:!0},...o.map(a=>({card:a,dealer:!1})),...oe(e)?e.dealer.slice(1).map(a=>({card:a,dealer:!0})):[]]}function lt(e,t=ye){if(!e.dealerTurn)throw Error("Not the dealer\u2019s turn");let o=e.reveals??=we(e);e.dealerTurn==="draw"&&e.dealer.push(t(e)),o.push({card:e.dealer.at(-1),dealer:!0});let{total:a,soft:n}=Y(e.dealer);(a<17||a===17&&n)&&(e.afterSplit||!W(e.hands[0]))&&e.hands.some(r=>Y(r).total<=21)?e.dealerTurn="draw":(delete e.dealerTurn,e.finished=!0)}function dt(e,t=ye){for(;e.dealerTurn;)lt(e,t)}function W(e){return e.length===2&&Y(e).total===21}function $e(e){if(!e.finished)return[];let t=Y(e.dealer).total;return e.hands.map((o,a)=>{let n=e.bets[a],s=Y(o).total,r=!e.afterSplit&&W(o);return W(e.dealer)?r?0:-n:r?n*1.5:s>21?-n:t>21||s>t?n:s===t?0:-n})}var He=e=>Math.max(22,e*13);function ut(e){let t=Array.from({length:e*4-1},(o,a)=>(a+1)*13);return e===1&&t.splice(1,0,He(1)),t}function Nt(e,t=He(e),o=!1){if(!Number.isInteger(e)||e<1||e>6)throw Error("Choose 1 to 6 decks");if(!ut(e).includes(t))throw Error("Choose a cut within the shoe");let a=[];for(let n=0;n<e;n++)for(let s of ge)for(let r of K)a.push({rank:r,suit:s});for(let n=a.length-1;n>0;n--){let s=Math.floor(Math.random()*(n+1));[a[n],a[s]]=[a[s],a[n]]}return{decks:e,cutCards:t,remaining:a,round:ht(a,e,o),check:null,net:0}}function ht(e,t,o=!1){let[a,n,s,r]=e.splice(0,4);return ve({cards:[a,s],up:n,afterSplit:!1,decks:t},!1,r,o)}function Ee(e){let t=e.remaining.length,o=e.cutCards??He(e.decks),a=Math.max(0,t-o);return{left:t,beforeCut:a,behindCut:t-a}}function ne(e){if(!Ee(e).beforeCut)return!0;let t=e.remaining;if(t.length<6)return!0;let o=M(t[0]),a=o===M(t[2]),s=a&&(o===M(t[4])||o===M(t[5]))?it+1:a?2:1;return t.reduce((c,d)=>c+(d.rank==="A"?1:M(d)),0)<=s*30+26}function J(e){let t=M(e);return t<=6?1:t<=9?0:-1}function re(e){let t=oe(e.round)?0:J(e.round.dealer[1]),o=-e.remaining.reduce((r,c)=>r+J(c),0)-t||0,a=e.remaining.length/52,n=o/a,s=Math.sign(n)*Math.round(Math.abs(n))||0;return{running:o,trueCount:s,left:a,exact:n}}function Ge(){return{right:0,wrong:0,streak:0,best:0,matchups:{},recent:[]}}function Fe(e){let{category:t,value:o}=Z(e);return[t,o,M(e.up),ke(e).action,e.cards.length===2?"opening":"draw"].join("-")}function It(e,t,o){let a=ke(t).action,n=e.matchups[Fe(t)]??={deal:t,right:0,wrong:0,run:0,due:null,last:0},s=e.right+e.wrong+1;n.last=s,a===o?(e.right++,e.best=Math.max(e.best,++e.streak),n.right++,n.due!==null&&(n.run++,n.due=n.run===3?null:s+(n.run===1?6:14))):(e.wrong++,e.streak=0,n.deal=t,n.wrong++,n.run=0,n.due=s+2);let r={deal:t,choice:o,best:a};return e.recent.unshift(r),e.recent.length=Math.min(e.recent.length,40),r}function se(e){return Object.values(e.matchups).filter(t=>t.due!==null).sort((t,o)=>t.due-o.due||t.last-o.last)}function Ft(e,t,o,a){let n=se(e),s=o?n:n.filter(d=>d.due<=e.right+e.wrong&&t.includes(Z(d.deal).category)),r=d=>!a||Fe(d)!==Fe(a),c=s.find(d=>r(d.deal))??(o?s[0]:void 0);if(c)return{deal:c.deal,review:!0};for(let d=0;d<40;d++){let h=ct(U(t));if(r(h)&&e.matchups[Fe(h)]?.due==null)return{deal:h,review:!1}}return{deal:ct(U(t)),review:!1}}var Gt="21trainer:v1",pt=1e3,Ut={auto:!1,sound:!0,alwaysShowTotals:!1,showBustChance:!0,highlightPlay:!1,showDecksLeft:!0,pacedDealer:!1,dealerSeconds:2,countCards:!1};function Ya(){return{settings:{...Ut},filters:["hard","soft","pairs"],reviewOnly:!1,mode:"practice",practice:ve({cards:[{rank:"8",suit:"spades"},{rank:"8",suit:"hearts"}],up:{rank:"6",suit:"diamonds"},afterSplit:!1}),shoe:null,stats:Ge(),cardStats:{right:0,wrong:0},countStats:{checks:0,running:0,trueCount:0},net:0,previousShoesNet:0,correction:null,countFeedback:!1}}function Qt(e){return pt+e.net+e.previousShoesNet+(e.shoe?.net??0)}function L(e){return e.mode==="count"?e.shoe.round:e.practice}function Kt(){let e=fe(Gt);if(e?.practice?.hands?.length&&e.stats?.matchups&&e.filters?.length&&(e.mode==="practice"||e.shoe?.round)){let{totals:t,...o}=e.settings??{};return{previousShoesNet:0,cardStats:{right:0,wrong:0},...e,settings:{...Ut,...o}}}return Ya()}function ie(e){me(Gt,e)}function X(e){let t=L(e);return e.settings.countCards&&(t.drill?.index??0)<we(t).length}function zt(e,t){if(!X(e))return;let o=L(e),a=o.drill??={index:0,retry:!1},n=we(o)[a.index],s=J(n.card)===t;return a.retry||e.cardStats[s?"right":"wrong"]++,s&&a.index++,a.retry=!s,s}var ft=e=>e===-1?"\u22121":e===1?"+1":"0";function Wt(e){let t=L(e),o=we(t),{index:a,retry:n}=t.drill??{index:0,retry:!1},s=a<o.length,{card:r,dealer:c}=o[s?a:a-1],d=r.suit==="diamonds"||r.suit==="hearts",h=s?`${c?"Dealer":"You"} \xB7 ${a+1}/${o.length}`:"Caught up",l=o[a-1]?.card,m=l&&s?l.rank+" was "+ft(J(l)):"Correct",w=n?`<small class="bad">\u2715 Tap ${ft(J(r))}</small>`:a?`<small class="good">\u2713 ${m}</small>`:"<small>Hi-Lo value</small>";return`<span class="count-card${d?" red":""}" role="img" aria-label="${r.rank} of ${r.suit}">${r.rank}<svg viewBox="-11 -11 22 22" aria-hidden="true"><use href="#${r.suit}" fill="currentColor"/></svg></span>
    <span><b>${h}</b>${w}</span>`}function _t(e){let t=X(e)?"":"disabled";return`<div class="card-drill" role="group" aria-label="Count each card">
    <div class="drill-prompt" role="status" aria-atomic="true">${Wt(e)}</div>
    ${[-1,0,1].map(o=>`<button data-delta="${o}" ${t}>${ft(o)}</button>`).join("")}
  </div>`}function mt(e,t){t.querySelector(".drill-prompt").innerHTML=Wt(e);let o=X(e);for(let n of t.querySelectorAll("[data-delta]"))n.disabled=!o;let a=t.querySelector('.end [data-do="next"], .end [data-do="quiz"]');a&&(a.disabled=o)}function Re(e,t){let o=L(t),a=_(o),n=o.afterSplit&&o.hands[o.index][0].rank==="A",s={auto:t.settings.auto?"Turn off automatic deals and wait for Next hand after every round.":"Automatically deal the next hand after a perfect round. Mistakes always pause for review.",review:t.reviewOnly?"Return to your selected hand types. Your review progress is saved.":"Practice only the hands you missed. Get a matchup right three times in a row to clear it.","review-all":"Practice all missed matchups, including ones outside your current filters.",filter:"Choose hard hands, soft hands, pairs or a mix for your next deals.",custom:"Set your own cards and the dealer\u2019s upcard to practice a specific decision.",skip:"Deal a different hand. Choices already graded stay in your stats.",practice:"Train basic strategy with a mix of fresh hands and spaced reviews.",count:t.shoe?"Resume your saved shoe and keep counting.":"Practice running and true counts in a shuffled shoe of 1 to 6 decks.",chart:t.settings.highlightPlay?"Show or hide the strategy chart. The marked square shows the recommended play.":"Look up your hand on the chart. Reveal a player hand to highlight its recommended play.",peek:"Show or hide this hand\u2019s total and chart hint for this decision.",stats:"See right and wrong decisions, review hands, streaks and count accuracy.",sound:t.settings.sound?"Mute the feedback tones.":"Play a tone after each answer.",settings:"Change hand totals, chart hints, sounds and automatic dealing, or read the guide.",offline:"Check offline availability and learn how to install the app on your Home Screen.","check-update":"Check for a new version or reload a downloaded update. Your hand and progress are saved.",guide:"Learn the rules, how to read the chart and how coaching works. Tap or swipe the guide to dismiss it.",payout:"See how a 10-chip stake pays 15 chips in profit on a natural blackjack.",shoe:"Choose the decks and cut card. A new shoe resets the count and keeps your bankroll.",bet:"See each hand\u2019s bet and your practice bankroll. Splits and doubles increase the total bet.","shoe-info":"Inspect the shoe and see how many cards remain before and behind the yellow cut card.","count-help":"Learn Hi-Lo card values and how to calculate the true count.","show-count":"Reveal the current running count and true count without recording an answer.","dealer-card":"Reveal one dealer card now and restart the timer for the next card.",quiz:"Test both counts before the next deal. Each answer is scored separately.",next:t.mode==="count"&&t.shoe&&ne(t.shoe)?"Shuffle with the same deck count and cut card. Your bankroll carries over.":"Deal the next round.",ack:"Apply the recommended move to these cards. Your first answer stays in your stats.",original:"Play out your original move and keep receiving coaching on later decisions.",reset:"Review what will be erased before resetting your stats.",H:n?"A split ace gets one draw. You can stand or split the aces again.":"Take one more card. Going over 21 busts this hand.",S:"Keep your total and finish this hand. Any other hands still get their turns.",D:n?"You can\u2019t double on a split ace.":"Double the stake and take exactly one last card. Only available on two cards.",P:a===0?"No splits left this round. Play this hand by its total.":"Separate two equal-value cards into two hands. Each split adds a 10-chip stake. "+(a===1?"One split left.":a+" splits left.")};for(let r of e.querySelectorAll("button")){let c=r.dataset.practice?"Replay this missed matchup with the same cards and rules.":r.dataset.hand==="dealer"?t.settings.showBustChance&&!oe(o)?"Show or hide the upcard value and dealer bust chance. The estimate uses a fresh shoe, independent of the count.":"Show or hide the value of the dealer\u2019s face-up cards. The hidden card stays hidden.":r.matches('button.deck[data-do="peek"]')?"Show or hide the active hand\u2019s total and chart hint without drawing a card.":s[r.dataset.move??r.dataset.do??""];c&&r.setAttribute("aria-description",c)}}var gt=(e,t)=>Array.from({length:e},(o,a)=>`<g transform="rotate(${a*360/e})">${t}</g>`).join(""),Za={spades:"M0 -10C-3 -5 -10 -2 -10 3A5.4 5.4 0 0 0 -1 6Q-1 9 -4 10H4Q1 9 1 6A5.4 5.4 0 0 0 10 3C10 -2 3 -5 0 -10Z",clubs:"M-3 -1A5.4 5.4 0 1 1 3 -1A5.2 5.2 0 1 1 1 6Q1 9 4 10H-4Q-1 9 -1 6A5.2 5.2 0 1 1 -3 -1Z",diamonds:"M0 -11Q4 -4 9 0Q4 4 0 11Q-4 4 -9 0Q-4 -4 0 -11Z",hearts:"M0 -5C-4 -13 -14 -7 -9 1Q-7 4 0 11Q7 4 9 1C14 -7 4 -13 0 -5Z"},Jt=`<svg width="0" height="0" style="position:absolute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${Object.entries(Za).map(([e,t])=>`<path id="${e}" d="${t}"/>`).join("")}
    <pattern id="brocade" width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M6 0L12 6 6 12 0 6Z M6 3L9 6 6 9 3 6Z" fill="none" stroke="#fddab4" stroke-width=".7"/>
      <path d="M6 4L8 6 6 8 4 6Z" fill="#fddab4"/>
    </pattern>
    <g id="reverse">
      <rect x="4" y="4" width="112" height="160" rx="6" fill="#942638"/>
      <g fill="none" stroke="#ffe2ae">
        <rect x="7" y="7" width="106" height="154" rx="4" stroke-width="1.2"/>
        <rect x="10" y="10" width="100" height="148" rx="3" fill="url(#brocade)"/>
        <rect x="15" y="15" width="90" height="138" rx="38" stroke-width="5" stroke="#942638"/>
        <rect x="14" y="14" width="92" height="140" rx="38"/>
        <rect x="17" y="17" width="86" height="134" rx="36"/>
        <path d="M60 12L72 25 60 38 48 25Z M60 156L72 143 60 130 48 143Z" fill="#942638"/>
        <path d="M60 18L65 25 60 32 55 25Z M60 150L65 143 60 136 55 143Z" fill="#ffe2ae"/>
      </g>
      <g transform="translate(60,84)">
        <circle r="35" fill="#942638" stroke="#ffe2ae" stroke-width="1.5"/>
        <g stroke="#ffe2ae" stroke-width=".9" fill="none">
          ${gt(32,'<path d="M-3 -28L0 -33 3 -28 0 -23Z"/>')}
          <circle r="23"/><circle r="20" stroke-width=".6"/>
        </g>
        <use href="#spades" fill="#ffe2ae" transform="scale(1.42)"/>
        <path fill="#942638" d="M0 -5L2 0 0 5 -2 0Z"/>
      </g>
    </g>
    <linearGradient id="rim">
      <stop stop-color="#000" stop-opacity=".58"/><stop offset=".28" stop-color="#fff" stop-opacity=".2"/>
      <stop offset=".6" stop-color="#160800" stop-opacity=".06"/><stop offset="1" stop-color="#070501" stop-opacity=".65"/>
    </linearGradient>
    <linearGradient id="shoe-base" x2="0" y2="1">
      <stop stop-color="#566672"/><stop offset=".18" stop-color="#273745"/><stop offset=".78" stop-color="#111e29"/><stop offset="1" stop-color="#071216"/>
    </linearGradient>
    <linearGradient id="shoe-front" x2=".94" y2=".36">
      <stop stop-color="#34414a"/><stop offset=".24" stop-color="#515e67"/>
      <stop offset=".65" stop-color="#303d47"/><stop offset="1" stop-color="#19242e"/>
    </linearGradient>
    <linearGradient id="shoe-shade" x2="0" y2="1">
      <stop stop-color="#544733" stop-opacity=".04"/><stop offset="1" stop-color="#30291c" stop-opacity=".38"/>
    </linearGradient>
    <linearGradient id="paper-light" x2="0" y2="1">
      <stop stop-color="#6a5b46" stop-opacity=".24"/><stop offset=".28" stop-color="#fff" stop-opacity=".5"/>
      <stop offset="1" stop-color="#fff7dd" stop-opacity=".1"/>
    </linearGradient>
    <linearGradient id="roller">
      <stop stop-color="#111a21"/><stop offset=".22" stop-color="#62717c"/><stop offset=".36" stop-color="#8d9ba7"/>
      <stop offset=".86" stop-color="#34414d"/><stop offset="1" stop-color="#101920"/>
    </linearGradient>
    <linearGradient id="shoe-glass" x1="0" y1="0" x2=".85" y2=".5">
      <stop stop-color="#eefaff" stop-opacity=".25"/><stop offset=".38" stop-color="#fff" stop-opacity=".06"/>
      <stop offset=".39" stop-color="#f3ffff" stop-opacity=".26"/><stop offset=".61" stop-color="#dfffff" stop-opacity=".12"/>
      <stop offset=".62" stop-color="#123946" stop-opacity=".05"/><stop offset="1" stop-color="#0a2b37" stop-opacity=".12"/>
    </linearGradient>
    <pattern id="card-edges" width="4.3" height="8" patternUnits="userSpaceOnUse">
      <rect width="4.3" height="8" fill="#fff8e5"/>
      <path d="M.5 0V8M2.6 0V8" stroke="#afaa9c" stroke-width=".88"/>
    </pattern>
    <g id="chip">
      <g transform="translate(0 6) scale(1 .76)">
        <circle r="37" fill="currentColor"/>
        ${gt(8,'<path d="M-6 -36.4Q0 -37.5 6 -36.4L4 -25H-4Z" fill="#eee4ce"/>')}
      </g>
      <path d="M-37 0H37V6A37 28.1 0 0 1 -37 6Z" fill="url(#rim)"/>
      <g transform="scale(1 .76)">
        <circle r="37" fill="currentColor" stroke="#0003"/>
        ${gt(8,'<path d="M-6 -36.4Q0 -37.5 6 -36.4L4 -25H-4Z" fill="#fff3d8"/><path d="M-11 -33L-8 -26M11 -33L8 -26" fill="none" opacity=".65" stroke="#fff3d8" stroke-width="1.6"/>')}
        <circle r="25" stroke="#ffefcb" stroke-width="1.6" fill="none"/>
        <circle r="22" stroke="#ffefcb" stroke-dasharray="2 2" fill="none"/>
        <circle r="19" fill="#ffefcb"/>
        <circle r="16" fill="none" stroke="currentColor"/>
      </g>
    </g>
  </defs>
</svg>`;function xe(e){let{left:t,beforeCut:o}=Ee(e);return yt(e.decks,t,o)}var bt=5;function yt(e,t,o){let n=t*44/52,s=o*44/52,r=e*44+27,c=1.12,d="scale(1 .8)",h=`matrix(1 ${-c} 0 .8 120 0)`,l=`matrix(1 ${-c} 1 0 0 0)`,m=x=>`translate(${x} ${-x*c})`,w=bt*Math.PI/180,T=Math.cos(w)+c*Math.sin(w),A=c*Math.cos(w)-Math.sin(w),y=156+(r+8)*T,v=-5-(r+8)*A,E=157-v;return`<svg class="shoe-art" viewBox="-24 ${v} ${y} ${E}" style="--shoe-ratio:${y/E}" aria-hidden="true">
  <g transform="rotate(${bt})">
    <g transform="${m(r)}">
      <rect transform="${d}" x="-3" y="-6" width="129" height="180" rx="6" fill="#0b1519" stroke="#729497" stroke-width="3"/>
    </g>
    <g transform="${h}">
      <rect x="-3" y="1" width="${r+8}" height="163" rx="5" fill="#122024" stroke="#334349" stroke-width="3"/>
      <rect x="0" y="0" width="${n}" height="168" fill="url(#card-edges)"/>
      <rect width="${n}" height="168" fill="url(#shoe-shade)"/>
      <path d="M${n} 0h19l7 158h-26Z" fill="url(#shoe-base)" stroke="#0b171e" stroke-width="2"/>
      <circle cx="${n+9}" cy="22" r="5" fill="#a9babe" stroke="#374447" stroke-width="3"/>
    </g>
    <g transform="${l}">
      <rect y="-6" width="${r+6}" height="126" rx="4" fill="#34444c" stroke="#819397" stroke-width="2.6"/>
      <rect width="${r}" height="120" rx="4" fill="#111c22"/>
      <path d="M1 11H${r}M1 109H${r}" stroke="#516067" stroke-width="4"/>
      <path d="M1 24H${r}M1 96H${r}" stroke="#081318" stroke-width="7"/>
      <rect width="${n}" height="120" fill="url(#card-edges)"/>
      <rect width="${n}" height="120" fill="url(#paper-light)"/>
      <rect x="${n}" y="1" width="20" height="118" rx="3" fill="#263237" stroke="#0b1619" stroke-width="2"/>
      <rect x="${n+3}" y="13" width="15" height="94" rx="6" fill="url(#roller)" stroke="#0e2229" stroke-width="1.4"/>
    </g>
    <g transform="${h}">
      <path d="M-3 6Q-3 0 3 0H${r}v165H-3Z" fill="url(#shoe-glass)" stroke="#d9ffff" stroke-opacity=".58" stroke-width="2"/>
      <path d="M1 9H${r-2}M${r-4} 6v146" fill="none" stroke="#e9ffff" stroke-width="3" stroke-opacity=".36"/>
    </g>
    <g transform="${m(s)}" stroke-linejoin="round">
      <path d="M-4 ${4*c}h120v136l8 ${-8*c}v-136H4Z" fill="#ffbd10" stroke="#a15c05" stroke-width="1.5"/>
      <path d="M-3 ${3*c}h120l6 ${-6*c}H3Z" fill="#ffdb43"/>
      <path d="M-1.5 ${1.5*c}h120v136" fill="none" stroke="#ffec89" stroke-width="2"/>
    </g>
    <g transform="${h}">
      <rect x="5" y="153" width="${r+2}" height="31" rx="3" fill="url(#shoe-base)" stroke="#050d10" stroke-width="2.5"/>
      <path d="M6 157H${r+3}M6 180H${r+3}" stroke="#aebdc2" opacity=".45" stroke-width="2"/>
      ${Array.from({length:e*2},(x,$)=>`<path d="M${($+1)*44/2} 157v${$%2?20:9}" stroke="#ffedb4" stroke-width="${$%2?4.2:2.2}"/>`).join("")}
    </g>
    <g transform="${d}">
      <rect x="-6" y="-5" width="132" height="181" rx="5" fill="#050c11" stroke="#111d25" stroke-width="2"/>
      <rect width="120" height="168" rx="7" fill="${o?"#fffdf7":"#ffbf18"}"/>
      ${o?'<use href="#reverse"/>':""}
      <path d="M-4 0H124V153H90V86C90 39 30 39 30 86V153H-4Z" fill="#03070b" opacity=".8"/>
      <path d="M-6 1Q-6 -5 0 -5H120Q126 -5 126 1V147H96Q93 147 93 144V82C93 30 27 30 27 82V144Q27 147 24 147H-6Z"
        fill="url(#shoe-front)" stroke="#9cabb1" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0 1V146M120 1V146" stroke="#19252d" opacity=".64" stroke-width="1.4"/>
      <path d="M-5 0H125" stroke="#c7d1d4" stroke-width="1.5" opacity=".58"/>
      <path d="M-5 171H125" stroke="#52616a" stroke-width="2"/>
    </g>
  </g>
  </svg>`}function Na(e,t,o,a){let n=a===5?"#c82d41":a===25?"#118459":"#222932",s=-(o-1)*8;return`<g transform="translate(${e} ${t})" color="${n}">
    <ellipse rx="41" ry="31" cy="9" fill="#0005"/>
    ${Array.from({length:o},(r,c)=>`<use href="#chip" y="${-c*8}"/>`).join("")}
    <text transform="translate(0 ${s}) scale(1 .84)" text-anchor="middle" y="${a===5?11:8}"
      font-size="${a===5?32:a===25?23:17}" font-weight="900" letter-spacing="-1" fill="currentColor">${a}</text>
  </g>`}function Xt(e){let t=[100,25,5].map(o=>{let a=Math.floor(e/o);return e%=o,{value:o,count:a}}).filter(o=>o.count);if(t.length===1&&t[0].count>1){let o=Math.floor(t[0].count/2);t[0].count-=o,t.push({value:t[0].value,count:o})}return`<svg class="chips" aria-hidden="true" viewBox="0 -6 148 112">
    ${t.map(({value:o,count:a},n)=>Na(t.length===1?74:42+n*64,50+n*15,a,o)).join("")}
  </svg>`}var ea=`<svg class="print" viewBox="0 0 1000 118" aria-hidden="true">
  <defs>
    <path id="lettering" d="M255 22Q500 65 745 22"/>
    <g id="scrollwork" fill="none" stroke="currentColor">
      <path d="M0 -24Q109 12 317 36M0 -29Q106 7 314 32" stroke-width="1.4"/>
      <path d="M306 32L334 37 305 37 287 32Z" fill="currentColor"/>
      <path d="M339 38L348 32 355 40 346 46Z" stroke-width="2"/>
      <path d="M341 38L347 36 352 40 346 42Z" fill="currentColor"/>
    </g>
  </defs>
  <use href="#scrollwork"/><use href="#scrollwork" transform="translate(1000 0) scale(-1 1)"/>
  <text fill="currentColor" font-family="Georgia, 'Times New Roman', serif" font-size="31" font-weight="bold" letter-spacing="8">
    <textPath href="#lettering" startOffset="50%" text-anchor="middle">BLACKJACK</textPath>
  </text>
  <g transform="translate(500,67) scale(.75)" fill="currentColor">
    <path d="M-183 0L-103 -1 -97 0 -103 1Z M183 0L103 -1 97 0 103 1Z"/>
  </g>
</svg>`;function le(e,t,o,a=1){return`<use href="#${e}" transform="translate(${t} ${o}) rotate(${o>84?180:0}) scale(${a})"/>`}function Ia(e){let{rank:t,suit:o}=e;if(t==="A")return le(o,60,84,2.7);if(["J","Q","K"].includes(t))return Fa(e);let a=Number(t);if(a<4)return[36,...a===3?[84]:[],132].map(r=>le(o,60,r,1.28)).join("");let n=a<6?[33,135]:a<9?[33,84,135]:[30,66,102,138],s=a===5||a===9?[84]:a===7?[58]:a===8||a===10?[57,111]:[];return n.map(r=>le(o,40,r,1.14)+le(o,80,r,1.14)).join("")+s.map(r=>le(o,60,r,1.1)).join("")}function Fa({rank:e,suit:t}){let n=`<g stroke="#202330" stroke-width="1.8" stroke-linejoin="round">
    <path d="M25 80L54 55 78 67 95 88V95H25Z" fill="currentColor"/>
    <path d="M35 64Q36 45 44 32L75 34 80 70Q69 80 35 64" fill="${e==="Q"?"#e3b347":"#24364d"}"/>
    <path d="M53 34L52 46 47 53 52 54 54 64 64 65 64 71 76 63 69 54 69 36Z" fill="#ffeaca"/>
    <path d="M54 43L62 45M54 48H58M53 58H58" fill="none"/>
    ${e==="K"?'<path d="M51 55L63 59 69 48 68 66 54 74Z" fill="#253248"/>':""}
    ${e==="J"?'<path d="M37 36Q38 9 81 22L75 32Z" fill="currentColor"/><path d="M55 31Q63 12 81 13Q71 25 55 31" fill="#dfae44"/>':'<path d="M42 38L35 16 49 24 59 12 67 24 80 16 74 38Z" fill="#e3b347"/><path d="M39 30H76M59 19L62 25 59 29 56 25Z" fill="currentColor"/>'}
    <path d="M25 84L80 62 94 77 54 95Z" fill="#e4b04d"/>
    <path d="M31 88L81 67" stroke="#24364d" stroke-width="6" stroke-dasharray="4 3"/>
    <g stroke="none">${le(t,36,51,.82)}</g>
  </g>`;return`<rect x="25" y="11" width="70" height="146" rx="3" stroke="#1d2731" stroke-width="1.6" fill="#fff3d7"/>
    ${n}<g transform="rotate(180 60 84)">${n}</g>`}function Se(e){if(!e)return'<svg class="card" viewBox="0 0 120 168" role="img" aria-label="Face down"><use href="#reverse"/></svg>';let t=["hearts","diamonds"].includes(e.suit),o=`<text transform="translate(15 27) scale(${e.rank==="10"?".72":".94"} 1)" text-anchor="middle"
      font-size="27" font-weight="720" letter-spacing="-1">${e.rank}</text>${le(e.suit,15,40,.72)}`;return`<svg class="card${t?" red":""}" viewBox="0 0 120 168" fill="currentColor" role="img" aria-label="${e.rank} of ${e.suit}">
    ${o}<g transform="rotate(180 60 84)">${o}</g>${Ia(e)}</svg>`}function vt(e){return e===2?1.86:1+Math.min(.69*(e-1),2.2)}function kt(e){let t=e.length,o=vt(t),a=(o-1)/Math.max(t-1,1);return`<div class="fan" style="--span:${o}">
    ${e.map((n,s)=>{let r=s-(t-1)/2;return`<div class="slot" style="left:${s*a*100/o}%;transform:translateY(${t>2?Math.abs(r)*2:0}%) rotate(${r*2*bt/Math.max(t-1,1)}deg)">${Se(n)}</div>`}).join("")}
  </div>`}var N=e=>e>0?"+"+e:String(e),wt=(e,t)=>t?Math.round(e/t*100)+"%":"\u2014",oa=Object.keys(V),na=Object.keys(be),ra={H:"hit",S:"hand",D:"double",P:"split"},Qe=e=>e+(e===1?" deck":" decks"),Ue=e=>Qt(e).toLocaleString("en-US"),sa=e=>e.bets.reduce((t,o)=>t+o,0),ta=e=>`${Le(Z(e))} vs ${e.up.rank}`,aa=e=>[Qe(e.decks??6),e.afterSplit?"After split":"",e.cards.length>2?"After hit":""].filter(Boolean).join(" \xB7 ");function ia(e,t,o){let a=(n,s,r,c)=>`<button data-do="${n}" class="nav-button ${c?"selected":""}" aria-pressed="${c}">${f(r)}${s}</button>`;return Ze("blackjack",`<nav aria-label="Main">
      ${a("practice","Practice","play",!t&&e.mode==="practice")}
      ${a("count","Counting","count",!t&&e.mode==="count")}
      ${a("chart","Chart","grid",o&&!t)}
      ${a("stats","Stats","stats",t)}
    </nav>`,e.settings.sound)}function Ga(e){let{stats:t,filters:o,reviewOnly:a,shoe:n}=e,s=`<span><button class="bank" data-do="bet" aria-label="Bankroll, ${Ue(e)} chips">${f("coins")}<span class="long">Bankroll</span><b>${Ue(e)}</b></button></span>`;if(e.mode==="count"&&n){let d=e.settings.showDecksLeft?`<b>${re(n).left.toFixed(2)}</b> left`:"View shoe";return`<button class="pill" data-do="shoe">${f("cards")}${Qe(n.decks)}${f("down")}</button>
      <button class="plain" data-do="count-help">${f("help")} Hi-Lo</button>
      <div class="metrics"><span><button class="shoe-level" data-do="shoe-info">${xe(n)}${d}${f("down")}</button></span>
        ${s}</div>`}let r=se(t).length,c=o.length===3?"All hands":o.length===1?be[o[0]]:"2 types";return`<button class="pill" data-do="filter">${f("cards")}${c}${f("down")}</button>
    <button class="plain review ${a?"on":""}" data-do="review" aria-label="${a?"End review":"Review mistakes"}" aria-pressed="${a}">
      ${f(a?"cross":"refresh")}<span>${a?"End review":"Review"}<span class="long">${a?"":" mistakes"}</span></span>${r?`<small>${r}</small>`:""}
    </button>
    <div class="metrics">
      <span aria-description="Accuracy is the percentage of strategy decisions you got right on your first try.">${f("target")}<span class="long">Accuracy</span><b>${wt(t.right,t.right+t.wrong)}</b></span>
      <span aria-description="Your streak counts consecutive correct decisions. A mistake starts it over.">${f("flame")}<span class="long">Streak</span><b>${t.streak}</b></span>
      <span class="long" aria-description="Correct strategy decisions out of all attempts. Count checks are scored separately.">${f("checkCircle")}Correct <b>${t.right}<i> / </i>${t.right+t.wrong}</b></span>
      ${s}
    </div>`}function Ua(e){let t=e.length<=4?e.length:Math.ceil(e.length/2);return`<div class="mini-fan ${e.length>4?"two-rows":""}" style="--items:${t}">${e.map(o=>`<span class="mini-card ${["hearts","diamonds"].includes(o.suit)?"red":""}" role="img" aria-label="${o.rank} of ${o.suit}">${o.rank}<svg viewBox="-11 -11 22 22" aria-hidden="true"><use href="#${o.suit}" fill="currentColor"/></svg></span>`).join("")}</div>`}function Qa(e,t,o){let a=L(e),n=e.settings.alwaysShowTotals,s=e.mode==="count"?e.shoe:null,r=oe(a),c=r?a.dealer:[a.dealer[0],void 0],d=a.hands.length,h=d>1,l=d>2;function m(D,R=!1){let F=D==="dealer"?"dealer":h?"hand "+D:"hand";return`data-do="peek" data-hand="${D}" aria-label="${t.has(D)?"Hide":"Show"} ${F} total${R?" using deck":""}"`}function w(D,R,F){let Q=n||t.has(D),ee=D==="dealer"&&!r&&e.settings.showBustChance,Be=ee&&Q?`<span class="bust-chance">\u2248${Math.round(100*Ot(a.dealer[0],a.decks))}% bust</span>`:"",ue=Q?`<b>${F}</b>${Be}`:`<span class="peek-icon">${f("eye")}</span>`,Ve=n?ue:`<button class="peek" ${m(D)}>${ue}</button>`;return`<div class="hand-label${ee?" with-chance":""}">${R}${Ve}</div>`}let T=s?xe(s):Se(),A=s?"deck shoe-stack":"deck",y=!n&&!a.finished&&!a.dealerTurn?`<button class="${A}" ${m(String(a.index+1),!0)}>${T}</button>`:s?`<button class="${A}" data-do="shoe-info" aria-label="Inspect shoe">${T}</button>`:`<div class="deck" aria-hidden="true">${T}</div>`,v=_(a),E=r?Y(a.dealer).total:M(a.dealer[0])===11?"A":M(a.dealer[0]),x=$e(a),$=sa(a),I=a.hands.map((D,R)=>{let F=Y(D,v>0),Q=!a.finished&&!a.dealerTurn&&a.index===R,ee=l?`<span class="hand-number">${R+1}</span>`:h?`Hand ${R+1}`:"Your hand";return a.finished&&(ee=!a.afterSplit&&W(D)?"Blackjack":F.total>21?"Bust":x[R]>0?"Win":x[R]<0?"Loss":"Push"),`<div class="player ${Q?"turn":""}" role="group" aria-label="Hand ${R+1} of ${d}${Q?", your turn":""}">
      ${kt(D)}${l?Ua(D):""}${w(String(R+1),ee,(F.soft&&F.total<21&&!a.finished?"Soft ":"")+F.total)}
    </div>`}).join(""),j=a.dealerTurn?"":a.review&&!a.decisions?"Review":!a.finished&&a.last?a.lastCorrect?"Correct":V[a.last]:"",ce=v===0?"Split limit":`${v} split${v===1?"":"s"} left`;return`<section class="felt ${o?"dealing":""} ${l?"crowded":""} ${a.dealerTurn?"dealer-turn":""}" style="--dealer-span:${vt(c.length)}" data-hands="${d}" aria-label="Blackjack table">
    ${pe}
    ${ea}${y}
    <button class="wager" data-do="bet" aria-label="Total bet, ${$} chips">${Xt($)}<span>Bet <b>${$}</b></span></button>
    ${!a.finished&&!a.dealerTurn&&a.afterSplit?`<div class="tag">${f("split")}${ce}</div>`:j?`<div class="tag">${f(j==="Review"?"refresh":a.lastCorrect?"check":ra[a.last])}${j}${a.review&&a.decks!==6?" \xB7 "+Qe(a.decks):""}</div>`:""}
    <div class="house">
      ${w("dealer","Dealer",E)}
      ${kt(c)}
    </div>
    <button class="pays" data-do="payout" aria-label="How blackjack pays 3 to 2">Pays 3 to 2 ${f("help")}</button>
    <div class="players ${h?"multiple":""}" style="--hands:${d}">${I}</div>
  </section>`}function Ka(e,t,o){if(e.dealerTurn)return`<div class="end">
    <div class="result">
      <svg class="icon dealer-clock" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
        <circle cx="14" cy="14" r="11" opacity=".2"/>
        <circle id="dealer-progress" cx="14" cy="14" r="11" pathLength="100" stroke-dasharray="100" stroke-linecap="round" transform="rotate(-90 14 14)"/>
      </svg>
      <div><b>Dealer\u2019s turn</b><small>Tap table to advance</small></div>
    </div>
    <button class="primary" data-do="dealer-card">Next card ${f("next")}</button>
  </div>`;if(!e.finished)return`<div class="actions">${oa.map(d=>`<button data-move="${d}" class="move ${d}" ${De(e,d)?"":"disabled"} aria-label="${V[d]}">${f(ra[d])}${V[d]}<kbd>${d}</kbd></button>`).join("")}</div>`;let a=e.mistakes===0,n=$e(e).reduce((d,h)=>d+h,0),s=t&&!t.check,r=e.decisions?a?"Perfect play":e.mistakes===1?"1 mistake":e.mistakes+" mistakes":W(e.dealer)?"Dealer blackjack":"Blackjack!",c=n===15?"10 stake + 15 profit = 25":n===0?"Even":N(n)+" chips";return`<div class="end">
    <div class="result ${a?"good":"bad"}">${f(a?"checkCircle":"close")}<div><b>${r}</b><small>${c}</small></div></div>
    <button class="primary" ${o?"disabled":""} data-do="${s?"quiz":"next"}">${s?"Check counts":t&&ne(t)?"New shoe":"Next hand"} ${f("next")}</button>
  </div>`}function $t(e,t,o,a){let n=L(e),s=e.mode==="count"?e.shoe:null;return`<div class="layout ${t?"side":""}">
    ${t?`<aside class="reference" aria-label="Strategy chart">${xt(e,a,"side")}</aside>`:""}
    <div class="game${e.settings.countCards?" with-drill":""}">
      <div class="toolbar">${Ga(e)}</div>
      ${Qa(e,a,o)}
      ${e.settings.countCards?_t(e):""}
      ${Ka(n,s,X(e))}
      <div class="below">
      ${s?`<button data-do="show-count">${f("eye")} See count</button><button data-do="shoe">${f("shuffle")} New shoe</button>`:`<button role="switch" aria-checked="${e.settings.auto}" data-do="auto"><span class="switch"></span>Auto replay</button>
         <button data-do="custom">${f("edit")} Custom hand</button>
         <button data-do="skip">${f("skip")} Skip<span class="long"> hand</span></button>`}
      </div>
    </div>
  </div>`}function ca(e){let t=L(e),o=$e(t);return`<div class="tiles two">
    <div><span>Total bet</span><b>${sa(t)}</b></div>
    <div><span>Bankroll</span><b>${Ue(e)}</b></div>
    </div>
    <div class="pay-example">${t.bets.map((a,n)=>`
      <div>Hand ${n+1} \xB7 ${a} chips<b>${t.finished?N(o[n]):a===20?"Doubled":"In play"}</b></div>`).join("")}
    </div>
    <p>Each hand starts at 10 practice chips. A split adds another 10. Doubling adds 10 to that hand.</p>
    <p>Your bankroll starts at ${pt.toLocaleString("en-US")} chips. It changes when a round finishes and carries across Practice and Counting, including new shoes.</p>`}function la(e){let{left:t,beforeCut:o,behindCut:a}=Ee(e),n=e.round.finished&&ne(e),s=o?n?"The shoe will shuffle early to leave enough cards for a full round.":"The yellow card marks the cut. Each long notch measures one deck.":"The yellow cut card has reached the front. This is the last round.";return`<div class="shoe-picture">${xe(e)}</div>
    <p>${s}</p>
    <div class="pay-example">
      <div>Before the cut <b>${o} ${o===1?"card":"cards"}</b></div>
      <div>Behind the cut <b>${a} cards</b></div>
      <div>Undealt <b>${t} cards \xB7 ${re(e).left.toFixed(2)} decks</b></div>
    </div>
    <p>Use all ${t} undealt cards for the true count, including the cards behind the cut. The running count resets at the shuffle.</p>`}function xt(e,t,o){let a=L(e),n=[...t].filter(y=>y!=="dealer").at(-1),s=n?Number(n)-1:a.index,r=ae({...a,index:s}),c=Z(r),d=!a.finished&&!a.dealerTurn,h=c.total<21&&(n!==void 0||e.settings.highlightPlay&&d),l=r.cards.length>2&&(d||h),m=[2,3,4,5,6,7,8,9,10,11],w={hard:[["4\u20137",4,7],["8",8],["9",9],["10",10],["11",11],["12",12],["13\u201316",13,16],["17+",17,21]],soft:[["A,2",13],["A,3",14],["A,4",15],["A,5",16],["A,6",17],["A,7",18],["A,8",19],["A,9+",20,21]],pairs:m.map(y=>[y===11?"A,A":y+","+y,y])},T=y=>{let v=`<tr><th>${y==="pairs"?"Pairs":y==="hard"?"Hard":"Soft"}</th>${m.map(x=>`<th>${x===11?"A":x}</th>`).join("")}</tr>`,E=w[y].map(([x,$,I])=>{let j=h&&c.category===y&&c.value>=$&&c.value<=(I??$),ce=!l||(h?!j:y==="pairs");return`<tr><th scope="row">${x}</th>${m.map(D=>{let R=Ie({category:y,value:$},D,ce,a.decks).action;return`<td class="${R}${j&&D===M(r.up)?" cell":""}" title="${V[R]}">${R}</td>`}).join("")}</tr>`}).join("");return v+E},A=h&&a.hands.length>1?`Hand ${s+1} \xB7 `:"";return`<div class="reference-head"><h2 id="${o==="side"?"ref-title":"dialog-title"}" ${o==="tap"?'tabindex="-1" autofocus':""}>Strategy chart</h2>
    <button class="plain" data-do="guide">${f("book")} Guide</button>
    <button class="icon-button" data-do="${o==="side"?"chart":"close"}" aria-label="Close chart">${f("cross")}</button></div>
    <div class="legend">${oa.map(y=>`<span><b class="${y}">${y}</b> ${V[y]}</span>`).join("")}</div>
    <table class="chart" aria-label="Basic strategy by dealer upcard">${na.map(T).join("")}</table>
    <p class="chart-foot">${A}${Qe(a.decks)} \xB7 ${l?`<span class="chart-note">${h?"Current row adjusted after a hit":"Hard and soft rows adjusted after a hit"}</span>`:"Dealer hits soft 17 \xB7 Double after split"}</p>`}function da(e){let t=e.stats,o=e.countStats,a=se(t),n=(r,c,d="")=>`<div><span>${r}</span><b class="${d}">${c}</b></div>`,s=(r,c,d)=>`<div class="stat-row"><b>${r}</b><span class="good">${c} right</span><span class="bad">${d} wrong</span><strong>${wt(c,c+d)}</strong></div>`;return`<div class="stats">
    <div class="line"><h1>Practice stats</h1><button data-do="home" class="plain">Back to table ${f("next")}</button></div>
    <div class="tiles">${n("Accuracy",wt(t.right,t.right+t.wrong))}${n("Right",t.right,"good")}${n("Wrong",t.wrong,"bad")}${n("Best streak",t.best)}</div>
    <div class="line"><h2>Review mistakes</h2>${a.length?'<button class="accent" data-do="review-all">Review all</button>':""}</div>
    <p>${a.length?"Get each matchup right three times to clear it. Tap any hand to practice it.":"No hands waiting for review. Missed decisions come back automatically."}</p>
    ${a.length?`<div class="panel">${a.map(({deal:r,run:c,right:d,wrong:h},l)=>`
      <button class="review-row" data-practice="${l}"><span>${ta(r)}<small>${aa(r)} \xB7 ${d} right \xB7 ${h} wrong</small></span><span>${c}/3 ${f("next")}</span></button>`).join("")}</div>`:""}
    <h2>By hand type</h2><div class="panel">${na.map(r=>{let c=Object.values(t.matchups).filter(d=>r===Z(d.deal).category);return s(be[r],c.reduce((d,h)=>d+h.right,0),c.reduce((d,h)=>d+h.wrong,0))}).join("")}</div>
    <h2>Count checks</h2><div class="panel">${s("Card values",e.cardStats.right,e.cardStats.wrong)}${s("Running",o.running,o.checks-o.running)}${s("True",o.trueCount,o.checks-o.trueCount)}</div>
    <h2>Bankroll \xB7 ${Ue(e)} chips</h2>
    <p>Practice ${N(e.net)} \xB7 Counting ${N(e.previousShoesNet+(e.shoe?.net??0))} \xB7 Current shoe ${N(e.shoe?.net??0)}</p>
    <h2>Recent decisions</h2>
    ${t.recent.length?`<div class="panel">${t.recent.map(({deal:r,choice:c,best:d})=>`<div class="history"><span>${ta(r)}<small>${aa(r)}</small></span><span class="${c===d?"good":"bad"}">${V[c]}${f(c===d?"checkCircle":"close")}</span><span>Best <b>${V[d]}</b></span></div>`).join("")}</div>`:"<p>Your last 40 decisions will appear here.</p>"}
    <button class="plain reset" data-do="reset">Reset stats</button>
  </div>`}function St(e){let{running:t,trueCount:o,left:a,exact:n}=re(e),{round:s,check:r}=e,c=[...s.hands.flat(),...s.dealer.slice(0,oe(s)?void 0:1)],d=c.reduce((l,m)=>l+J(m),0),h=(l,m,w)=>`<div><span>${l}</span>
    <b class="${w===void 0?"":w===m?"good":"bad"}">${N(m)}</b>
    ${w===void 0?"":`<small>You entered ${N(w)}</small>`}</div>`;return`<div class="tiles two">${h("Running count",t,r?.running)}${h("True count",o,r?.trueCount)}</div>
    <p>You started this round at <b>${N(t-d)}</b>. The visible cards add <b>${N(d)}</b>.</p>
    <div class="values">${c.map(l=>`<span>${l.rank} <b>${N(J(l))}</b></span>`).join("")}</div>
    <p>${N(t)} \xF7 ${a.toFixed(3)} decks \u2248 ${n.toFixed(2)}. Rounded to the nearest whole count, that\u2019s <b>${N(o)}</b>.</p>`}var Ke=`
  <p>A blackjack is an ace and a ten-value card (10, J, Q or K) in your first two cards, before a split.</p>
  <p><b>3 to 2</b> means you earn 3 chips for every 2 you put down. This table starts each hand with 10 practice chips.</p>
  <div class="pay-example">
    <div>Starting stake <b>10</b></div>
    <div>Blackjack profit <b class="good">+15</b></div>
    <div>Total returned <b>25 chips</b></div>
  </div>
  <p>An ordinary win pays 1 to 1, so 10 earns 10. A 21 after a hit or split is an ordinary hand. A double puts 20 at stake. Splitting gives you two separate 10-chip hands.</p>
  <p>A loss costs the stake. A tie is a push, so you get it back. Two blackjacks push. Balances show your net gain or loss.</p>`,ze=`
  <p>A shoe holds the shuffled decks for a series of rounds. Start each new shoe at zero. Add each exposed card once, including the dealer\u2019s second card when it turns over.</p>
  <p>Use <b>Cut off</b> to set how many cards sit behind the yellow divider. In a two-deck shoe, cutting off half a deck puts 26 cards behind the divider and leaves 78 in front. Cutting off one deck leaves 52 on each side.</p>
  <p>Read the stack from the front of the shoe. Each long notch marks a deck. The yellow cut card signals the last round. Tap the decks left above the table or <b>View shoe</b> for a closer look. Turn off <b>Show exact decks left</b> to practice estimating.</p>
  <p>Include cards behind the cut when estimating decks left. For example, a three-deck shoe starts with 156 cards. With 39 before the cut and 39 behind, you have 78 undealt cards, or 1.5 decks. A running count of +6 gives a true count of +4.</p>
  <div class="pay-example">
    <div>2, 3, 4, 5, 6 <b class="good">+1</b></div>
    <div>7, 8, 9 <b>0</b></div>
    <div>10, J, Q, K, A <b class="bad">\u22121</b></div>
  </div>
  <p>Turn on <b>Count each card</b> in Settings and tap \u22121, 0 or +1 for the card beside the buttons. Cards appear in deal order. A mistake stays until you tap the correct value. Only your first answer counts in Stats.</p>
  <p>Try <b>Reveal dealer cards one at a time</b> to set a pace. Keep tapping as the dealer plays. You can catch up before the next hand.</p>
  <p><b>Running count</b> is the sum so far. Carry it into the next round. For example, 3, K, 8 and 5 add +1.</p>
  <p><b>True count</b> divides that sum by the decks remaining (cards left \xF7 52). With +6 and 1.5 decks left, enter +4. Round to the nearest integer, with half values away from zero. \u22122.5 becomes \u22123.</p>
  <p>Check both counts after each round. When the cut card comes out, finish the round and check your counts before shuffling. The trainer may shuffle early if a round could run out of cards. Each new shoe resets the count and keeps your bankroll.</p>`,ua=`
  <h3>Checking your total</h3>
  <p>Add the cards yourself, then tap any hand to check its total. Tap again to hide it. The deck checks your active hand. Tapping the dealer counts only face-up cards. Each new decision starts hidden, even after a hit or split. Tap a finished hand to check its final total.</p>
  <p>Revealing a player hand marks its play on the chart. After a split, the chart follows the last hand you revealed. Checking the dealer never gives away your play.</p>
  <p>In Settings, enable <b>Show totals</b> for automatic values or <b>Highlight recommended play</b> for automatic chart hints. You can use either one or both.</p>
  <h3>Adding the dealer\u2019s cards</h3>
  <p>In Settings, turn on <b>Reveal dealer cards one at a time</b> and set <b>Time per card</b> from 0.5 to 10 seconds. Once you finish every hand, the dealer turns over the hidden card, then draws one card at a time as needed.</p>
  <p>Tap the dealer\u2019s cards, the felt or <b>Next card</b> to advance early. Each tap restarts the timer. With totals off, tap the eye beside Dealer to check your sum. The next card hides it again.</p>
  <h3>Dealer bust chance</h3>
  <p>Reveal the dealer\u2019s upcard value to see the chance of going over 21. The estimate uses a fresh shoe of the selected size and assumes the dealer has ruled out blackjack. It ignores the count, the cards you hold and the hidden card. It disappears when the dealer turns over the second card.</p>
  <p>Dealers bust more often with a 2 through 6 showing. Players sometimes call these \u201Cbust cards.\u201D Even a 6 makes 17 through 21 more often than it busts. Against a 4, stand on hard 16, double an opening 11, and split two eights.</p>
  <h3>Reading the chart</h3>
  <p>Tap the chart or guide to dismiss it, or swipe sideways. You can also swipe down from the top. In wide landscape mode, use the \xD7 to close the pinned chart.</p>
  <p>Find your hand on the left, then look across to the dealer\u2019s visible card. Face cards use the 10 column. Play pairs first, then soft totals (an ace counted as 11), then hard totals.</p>
  <p>Hit draws one card. Stand keeps your total. Double doubles the stake for one last card. Split plays two equal-value cards as separate hands. If you can\u2019t double, hit instead, except on soft 18 or 19, where you stand.</p>
  <h3>American rules</h3>
  <p>Try to finish closer to 21 than the dealer without going over. An ace counts as 1 or 11. The dealer checks for blackjack, hits soft 17 and stands on hard 17. No surrender or insurance.</p>
  <h3>Splitting again</h3>
  <p>You can split up to four times across a round, for up to five hands. Each split adds a 10-chip stake. Play the highlighted hand first. At the limit, play any new pair by its total.</p>
  <p>You can double on two cards after splitting. Split aces get one card each. If you draw another ace and have a split left, you can split again or stand.</p>
  <h3>How practice works</h3>
  <p>Tap the chips to check your bet by hand. The stack shows your total wager. The coin balance above the table is your bankroll. It starts at 1,000 practice chips and updates after each completed round across both modes.</p>
  <p>A mistake pauses the game before your move changes the cards. Read the explanation and tap the gold button to play the recommended move. You can also keep your original move. Either way, the first answer stays in your stats and you get coaching on every decision that follows.</p>
  <p>Practice balances six-deck hands across your selected types. Each choice is graded on strategy, even if the cards go against you. A missed matchup returns after two other choices, then after six and fourteen more as you improve. Three correct answers clear it.</p>
  <p>Counting uses a continuous shoe. Misses go to Practice for review with the same rules. The chart uses single-, double- or multi-deck strategy, without count-based deviations.</p>
  <details><summary>How 3 to 2 pays</summary>${Ke}</details>
  <details><summary>Keeping a Hi-Lo count</summary>${ze}</details>
  <h3>Shortcuts</h3>
  <p>H to hit, S to stand, D to double, P to split. C toggles the chart. Space reveals the next dealer card or advances a completed hand.</p>`;function ha(e){let t=Kt();Pt(e,{pause:w,resume:T,describe:i=>Re(i,t)});let o=matchMedia("(orientation: landscape) and (min-width: 800px) and (min-height: 500px)"),a=matchMedia("(max-width: 1050px), (pointer: coarse)"),n=o.matches&&a.matches,s=!1,r=new Set,c=0,d,h=matchMedia("(prefers-reduced-motion: reduce)"),l;function m(i){if(!t.settings.sound||!window.AudioContext)return;l??=new AudioContext,l.state==="suspended"&&l.resume();let u=l.createOscillator(),p=l.createGain();u.connect(p).connect(l.destination);let g=l.currentTime;u.frequency.setValueAtTime(i?620:255,g),u.frequency.setValueAtTime(i?820:190,g+.075),p.gain.setValueAtTime(.055,g),p.gain.exponentialRampToValueAtTime(.001,g+.24),u.start(g),u.stop(g+.25)}function w(){clearTimeout(c),d?.cancel(),d=void 0}function T(){if(w(),b.open||s||document.hidden||t.correction||t.countFeedback)return;let i=L(t),u=t.settings.dealerSeconds*1e3;i.dealerTurn?(c=window.setTimeout(R,u),h.matches||(d=document.getElementById("dealer-progress")?.animate([{strokeDashoffset:"0"},{strokeDashoffset:"100"}],{duration:u,fill:"forwards"}))):t.mode==="practice"&&t.settings.auto&&i.finished&&!i.mistakes&&!X(t)&&(c=window.setTimeout(Q,t.settings.pacedDealer?Math.max(1600,u):1600))}function A(){let i=L(t);if(i.dealerTurn)return`Dealer\u2019s turn. Showing ${(i.dealerTurn==="flip"?i.dealer.slice(0,1):i.dealer).map(P=>P.rank).join(", ")}.`;let u=ae(i),p=u.cards.map(S=>S.rank).join(", "),g=t.settings.alwaysShowTotals?` (${Le(Z(u))})`:"";return`Your cards are ${p}${g} against ${u.up.rank}.`}function y(i=!1){he(),(i||s)&&r.clear();let u=o.matches&&n;k("#header").innerHTML=ia(t,s,u),O.innerHTML=s?da(t):$t(t,u,i,r),Re(k("#header"),t),Re(O,t),s&&(k("#live").textContent=""),i&&(k("#live").textContent=A()),T()}function v(i=!1){ie(t),y(i)}function E(){let{deal:i,choice:u,best:p}=t.correction,g=L(t),S=g.hands.length>1?`Hand ${g.index+1} \xB7 `:"",P=p==="P"?"Play the split":p==="S"?"Stand instead":p==="D"?"Double instead":"Hit instead",C={H:"Draw one card. Below 21, you\u2019ll choose again.",S:g.index+1<g.hands.length?"Keep this total and move to the next hand.":"Keep this total and let the dealer play.",D:"Double your stake and take one last card.",P:i.cards[0].rank==="A"?"Take one card per ace.":"Play each new hand in turn."};q("Review this play",`
      <p class="eyebrow">${S}${Le(Z(i))} against ${i.up.rank} \xB7 ${i.decks} ${i.decks===1?"deck":"decks"}</p>
      <div class="tiles two">
        <div><span>Your play</span><b class="bad">${f("close")}${V[u]}</b></div>
        <div><span>Best play</span><b class="good">${f("checkCircle")}${V[p]}</b></div>
      </div>
      <p class="explanation">${ke(i).reason}</p>
      <p class="fine">${f("refresh")} First answer saved for review.</p>
      <button data-do="ack" class="primary fill" autofocus>${P} ${f("next")}</button>
      <small class="consequence">${C[p]}</small>
      <button data-do="original" class="plain fill">Keep my ${V[u].toLowerCase()}</button>`,"correction",!0)}function x(){s=!1,window.scrollTo(0,0)}function $(i,u=!1){D(t.practice),t.mode="practice",t.practice=ve(i,u,i.hole,t.settings.pacedDealer),t.practice.finished&&j(),b.open&&B(),x(),v(!0)}function I(){se(t.stats).length||(t.reviewOnly=!1);let{deal:i,review:u}=Ft(t.stats,t.filters,t.reviewOnly,ae(t.practice));$(i,u)}function j(i=L(t)){let u=$e(i).reduce((p,g)=>p+g,0);i===t.practice?t.net+=u:t.shoe.net+=u}let ce=()=>t.shoe.remaining.shift();function D(i){i.dealerTurn&&(dt(i,i===t.practice?void 0:ce),j(i))}function R(){let i=L(t);if(!i.dealerTurn||b.open||s||document.hidden)return;let u=i.dealerTurn,p=document.activeElement?.matches('[data-do="dealer-card"]:focus-visible');if(lt(i,t.mode==="count"?ce:void 0),r.delete("dealer"),i.finished&&j(),t.settings.countCards){ie(t);let S=document.createElement("template");S.innerHTML=$t(t,!1,!1,r);for(let P of[".toolbar",".felt",".end"])k(P).replaceWith(S.content.querySelector(P));mt(t,O),Re(O,t),T()}else v();k(".house .slot:last-child .card").classList.add("dealer-"+u);let g=t.settings.alwaysShowTotals?` Total ${Y(i.dealer).total}.`:"";k("#live").textContent=`Dealer reveals ${i.dealer.at(-1).rank}.${g}${i.finished?" Round over.":""}`,p&&k(".end .primary").focus({preventScroll:!0})}function F(i,u){t.shoe&&D(t.shoe.round);let p=Nt(i,u,t.settings.pacedDealer);t.previousShoesNet+=t.shoe?.net??0,t.mode="count",t.shoe=p,j(),b.open&&B(),x(),v(!0)}function Q(){if(b.open||s||X(t))return;if(t.mode==="practice")return I();let i=t.shoe;if(i.round.finished){if(!i.check)return Tt();if(ne(i))return F(i.decks,i.cutCards);i.round=ht(i.remaining,i.decks,t.settings.pacedDealer),i.check=null,j(),v(!0)}}function ee(i){if(s||b.open)return;let u=zt(t,i);u!==void 0&&(ie(t),mt(t,O),m(u),L(t).finished&&!X(t)&&T())}function Be(i){let u=L(t);if(b.open||s||!De(u,i))return;let p=It(t.stats,ae(u),i);i===p.best?(ue(i,i),k("#live").textContent=`Correct. ${V[i]}. ${u.finished?"Round over.":A()}`):(t.correction=p,ie(t),E()),m(!t.correction)}function ue(i,u){let p=L(t);Yt(p,i,t.mode==="count"?ce:void 0,u,t.settings.pacedDealer),r.clear(),p.finished&&j(),t.correction&&(t.correction=null,B(),k("#live").textContent=p.finished?"Round over.":A()),v()}function Ve(){let i=t.shoe?.decks??6;q("Counting practice",`
      <form id="shoe-form"><fieldset><legend>Decks in the shoe</legend>
        <div class="deck-choices">${[1,2,3,4,5,6].map(H=>`<label><input type="radio" name="decks" value="${H}" ${H===i?"checked":""}><span>${H}</span></label>`).join("")}</div>
      </fieldset>
      <label class="cut-choice">Cut off <select name="cutCards" aria-label="Cards behind the cut"></select></label>
      <div class="shoe-picture preview" id="cut-preview"></div>
      <p class="fine">${t.shoe?"A new shoe resets the count. Your bankroll carries over.":"Start at zero. Check your running and true counts after each round."}</p>
      <button type="submit" class="primary fill">${f("shuffle")} Start new shoe</button></form>
      ${et()}
      <details><summary>Learn Hi-Lo counting</summary>${ze}</details>
      <details><summary>How blackjack pays 3 to 2</summary>${Ke}</details>`);let u=k("#shoe-form"),p=k("#shoe-form select"),g=new Map;t.shoe?.cutCards&&g.set(i,t.shoe.cutCards);function S(){let H=Number(p.value),C=i*52;g.set(i,H),k("#cut-preview").innerHTML=`${yt(i,C,C-H)}
        <output aria-live="polite"><b>${C-H}</b> cards before the cut \xB7 ${Math.round((C-H)/C*100)}%</output>`}function P(){i=Number(new FormData(u).get("decks"));let H=g.get(i)??He(i);p.replaceChildren(...ut(i).map(C=>{let Ea=Math.floor(C/52),Ra=["","\xBC","\xBD","\xBE"][C%52/13],Pa=C%13?"":`${Ea||""}${Ra} ${C>52?"decks":"deck"} \xB7 `;return new Option(`${Pa}${C} cards`,String(C),!1,C===H)})),S()}u.onchange=H=>H.target===p?S():P(),P()}function Tt(){let i=t.shoe,u=`${i.remaining.length} cards left \xB7 ${re(i).left.toFixed(3)} decks`,p=(g,S)=>`<div class="stepper"><label for="${g}">${S}</label>
      <button type="button" data-step="-1" aria-label="Decrease ${S}">${f("minus")}</button>
      <input type="text" inputmode="numeric" id="${g}" name="${g}" value="0" pattern="(\\+|-)?[0-9]+" required aria-label="${S}" autocomplete="off">
      <button type="button" data-step="1" aria-label="Increase ${S}">${f("plus")}</button></div>`;q("Check your counts",`
      <div class="shoe-picture compact">${xe(i)}</div>
      ${t.settings.showDecksLeft?`<p>${u}</p>`:`<details><summary>Check decks left</summary><p>${u}</p></details>`}
      <form id="count-form">${p("running","Running count")}${p("trueCount","True count")}
      <p class="fine">Round to the nearest whole number, away from zero on ties. Use \u2212 to go below zero.</p>
      <button class="primary fill" type="submit">Check answers</button></form>`,"quiz")}function At(){let i=t.shoe,u=re(i),p=i.check.running===u.running&&i.check.trueCount===u.trueCount;q(p?"Both counts correct":"Review your counts",St(i)+`<button data-do="ack-count" class="primary fill">${ne(i)?"Finish shoe":"Continue"} ${f("next")}</button>`,"count-result",!0)}function te(i,u,p){return`<button class="setting" data-setting="${i}" role="switch" aria-checked="${t.settings[i]}"><span>${u}<small>${p}</small></span><span class="switch"></span></button>`}function et(){return te("showDecksLeft","Show exact decks left","Turn off to estimate by sight in Counting and during count checks.")}function Aa(){q("Settings",`
      ${te("alwaysShowTotals","Show totals","When off, tap any hand to check its total, or tap the deck for your active hand.")}
      ${te("countCards","Count each card","Tap \u22121, 0 or +1 for each face-up card in Practice and Counting. Dealer cards line up as they appear.")}
      ${te("pacedDealer","Reveal dealer cards one at a time","After your last hand, tap the table to reveal the next card early and restart the timer.")}
      <div class="dealer-delay">
        <div class="line"><label for="dealer-seconds">Time per card</label><output id="dealer-time" for="dealer-seconds"></output></div>
        <input id="dealer-seconds" type="range" min="0.5" max="10" step="0.5" value="${t.settings.dealerSeconds}">
        <div class="line" aria-hidden="true"><small>Faster \xB7 0.5s</small><small>10s \xB7 Slower</small></div>
      </div>
      ${te("showBustChance","Dealer bust chance","Show a fresh-shoe estimate with the dealer\u2019s upcard value until the hole card turns over.")}
      ${te("highlightPlay","Highlight recommended play","Mark every play automatically. When off, revealing a hand marks just that play on the chart.")}
      ${et()}
      ${te("sound","Sound effects","Play a tone after each decision.")}
      ${te("auto","Auto replay","Deal again after a perfect Practice round.")}
      <button class="setting" data-do="guide">How to play ${f("book")}</button>
      <button class="setting" data-do="payout">Blackjack pays 3 to 2 ${f("help")}</button>
      ${Ne()}
      <p class="fine">Press and hold a table control to see what it does.</p>
      <p class="fine">American rules \xB7 Dealer hits soft 17 \xB7 10 practice chips per hand</p>`,"settings");let i=k("#dealer-seconds");function u(){let p=i.value+(i.valueAsNumber===1?" second":" seconds");k("#dealer-time").textContent=p,i.setAttribute("aria-valuetext",p)}u(),i.oninput=()=>{t.settings.dealerSeconds=i.valueAsNumber,u(),ie(t)}}function La(){q("Practice hands",`<form id="filters">
      <p>Mix hand types or focus on one.</p>
      ${Object.entries(be).map(([i,u])=>`<label class="setting">${u}<input type="checkbox" name="filter" value="${i}" ${t.filters.includes(i)?"checked":""}></label>`).join("")}
      <p class="error" role="alert"></p><button type="submit" class="primary fill">Apply and deal</button></form>`)}function Lt(i=!0){if(!i&&t.reviewOnly)return t.reviewOnly=!1,I();if(!se(t.stats).length)return G("Review mistakes","<p>No missed hands yet. Once you miss a play, it will return in Practice. You can also use this button to focus on missed hands until you get each one right three times.</p>");t.reviewOnly=!0,I()}function tt(i){if(i==="count"&&!t.shoe)return Ve();x(),r.clear(),t.mode=i,v(),k("#live").textContent=A()}function Dt(i=!1){o.matches?(s&&x(),n=!n,y()):(s&&(x(),y()),q("",xt(t,r,i?"tap":"keyboard"),"chart"))}function Da(i){let u=i.target.closest("button"),p=u.dataset.hand;r.has(p)?r.delete(p):r.add(p),y();let g=k(`.peek[data-hand="${p}"]`),S=p==="dealer"?"Dealer":"Hand "+p,P=g.querySelector(".bust-chance")?.textContent;k("#live").textContent=`${S} total ${g.querySelector("b")?.textContent||"hidden"}.`+(P?` Fresh-shoe estimate, ${P}.`:""),i.detail||(u.classList.contains("deck")?k("button.deck"):g).focus({preventScroll:!0})}let Ha={home:()=>tt(t.mode),practice:()=>tt("practice"),count:()=>tt("count"),shoe:Ve,"shoe-info":()=>{let i=t.shoe;q(`${i.decks}-deck shoe`,la(i)+et()+'<button class="primary fill" data-do="close">Back to table</button>')},stats:()=>{s=!0,y(),window.scrollTo(0,0)},chart:i=>Dt(i.detail>0),peek:Da,"dealer-card":R,settings:Aa,filter:La,review:()=>Lt(!1),"review-all":()=>Lt(),sound:()=>{t.settings.sound=!t.settings.sound,v(),m(!0)},auto:()=>{t.settings.auto=!t.settings.auto,v()},skip:I,custom:()=>q("Custom hand",`
      <form id="custom"><p>Separate card ranks with commas. Use A, 2\u201310, J, Q or K.</p>
      <label>Your cards<input name="player" placeholder="A, 7" required autocapitalize="characters" maxlength="40" autocomplete="off"></label>
      <label>Dealer upcard<input name="dealer" placeholder="9" required autocapitalize="characters" maxlength="6" autocomplete="off"></label><small>Optionally add a second dealer card to set the hidden card.</small>
      <p role="alert" class="error"></p><button class="primary fill" type="submit">Deal hand</button></form>`),ack:()=>ue(t.correction.best,t.correction.choice),original:()=>ue(t.correction.choice,t.correction.choice),"ack-count":()=>{t.countFeedback=!1,B(),ie(t),Q()},next:Q,quiz:Tt,guide:()=>G("How to play",ua,"guide"),"count-help":()=>G("Hi-Lo counting",ze,"guide"),bet:()=>G("Bet and bankroll",ca(t)),payout:()=>G("Blackjack pays 3 to 2",Ke,"guide"),"show-count":()=>G("Current count",St(t.shoe)),reset:()=>q("Reset stats?",'<p>Clear decisions, count scores and review hands, and return your bankroll to 1,000 chips? Your settings will stay the same.</p><button class="primary fill" data-do="clear">Reset stats</button>'),clear:()=>{t.stats=Ge(),t.cardStats={right:0,wrong:0},t.countStats={checks:0,running:0,trueCount:0},t.net=0,t.previousShoesNet=0,t.shoe&&(t.shoe.net=0),t.reviewOnly=!1,B(),v()}};O.addEventListener("click",i=>{let u=i.target;u.closest(".felt.dealer-turn")&&!u.closest("button")&&R()},{signal:e}),document.addEventListener("click",i=>{let u=i.target.closest("button");if(!u||u.disabled)return;let{do:p,move:g,practice:S,step:P,setting:H}=u.dataset;if(p&&Ha[p]?.(i),u.dataset.delta!==void 0&&ee(Number(u.dataset.delta)),g&&Be(g),S&&(t.reviewOnly=!1,$(se(t.stats)[Number(S)].deal,!0)),P){let C=u.parentElement.querySelector("input");C.value=String((Number(C.value)||0)+Number(P))}if(H){let C=H;t.settings[C]=!t.settings[C],u.setAttribute("aria-checked",String(t.settings[C])),C==="alwaysShowTotals"&&(r.clear(),k("#live").textContent=A()),C==="pacedDealer"&&!t.settings.pacedDealer&&(L(t).dealerTurn&&r.delete("dealer"),D(t.practice),t.shoe&&D(t.shoe.round)),v()}},{signal:e}),b.addEventListener("submit",i=>{i.preventDefault();let u=i.target,p=new FormData(u);if(u.id==="filters"){let g=p.getAll("filter");if(!g.length){k(".error").textContent="Select at least one hand type.";return}t.filters=g,t.reviewOnly=!1,I()}if(u.id==="custom")try{let g=qt(String(p.get("player")),String(p.get("dealer")));t.reviewOnly=!1,$(g)}catch(g){k(".error").textContent=g.message}if(u.id==="shoe-form"&&F(Number(p.get("decks")),Number(p.get("cutCards"))),u.id==="count-form"){let g=t.shoe,S=re(g);g.check={running:Number(p.get("running")),trueCount:Number(p.get("trueCount"))};let P=g.check.running===S.running,H=g.check.trueCount===S.trueCount;t.countStats.checks++,P&&t.countStats.running++,H&&t.countStats.trueCount++,t.countFeedback=!0,v(),At(),m(P&&H)}},{signal:e});let at=()=>b.open&&(b.dataset.kind==="chart"||b.dataset.kind==="guide");b.addEventListener("click",i=>{let u=i.target;at()&&!u.closest("button, summary, a")&&!window.getSelection()?.toString()&&B()},{signal:e});let Oe;b.addEventListener("touchstart",i=>{let u=i.touches[0];Oe=at()&&i.touches.length===1?{x:u.clientX,y:u.clientY,top:b.scrollTop<=0,fits:b.scrollHeight<=b.clientHeight}:void 0},{passive:!0,signal:e}),b.addEventListener("touchcancel",()=>{Oe=void 0},{signal:e}),b.addEventListener("touchend",i=>{let u=Oe;if(Oe=void 0,!u||!at()||i.touches.length)return;let p=i.changedTouches[0],g=Math.abs(p.clientX-u.x),S=p.clientY-u.y,P=g>=56&&g>Math.abs(S)*1.2,H=Math.abs(S)>=64&&Math.abs(S)>g*1.2&&(S>0?u.top:u.fits);(P||H)&&(i.cancelable&&i.preventDefault(),B())},{passive:!1,signal:e}),document.addEventListener("keydown",i=>{if(i.ctrlKey||i.altKey||i.metaKey||i.repeat)return;let u=i.key.toUpperCase();if(b.open){b.dataset.kind==="chart"&&u==="C"&&B();return}if(s)return;(u==="-"||u==="0"||u==="+"||u==="="||u==="1")&&ee(u==="-"?-1:u==="0"?0:1),Object.hasOwn(V,u)&&Be(u),u==="C"&&Dt();let p=L(t);u===" "&&(p.dealerTurn||p.finished)&&!(i.target instanceof HTMLButtonElement)&&(i.preventDefault(),p.dealerTurn?R():Q())},{signal:e}),o.addEventListener("change",()=>{b.dataset.kind==="chart"&&o.matches&&B(),n=o.matches&&a.matches,y()},{signal:e}),document.addEventListener("visibilitychange",T,{signal:e}),e.addEventListener("abort",()=>{w(),l?.close()}),ie(t),y(!0),t.correction?E():t.countFeedback&&At()}var za=[[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]].map(e=>e.map(t=>`<circle cx="${((t-1)%3-1)*29}" cy="${(Math.floor((t-1)/3)-1)*29}" r="9.8" fill="url(#pip)" stroke="#b4182b" stroke-width="1.2"/>`).join("")),Wa=[1,0,0],_a=[0,1,0],Ja=[0,0,1],Ce=([e,t,o])=>[-e,-t,-o];function pa(e,t,o=1){let a=t===0?-1:1,n=(1-o)**2,s=([0,0,-90,90,0,0][e-1]-18+n*360)*Math.PI/180,r=([0,-90,0,0,90,180][e-1]+a*n*180)*Math.PI/180,c=a*(20+n*180)*Math.PI/180,d=a*(8+n*90)*Math.PI/180;function h([v,E,x],$){return[v,E*Math.cos($)-x*Math.sin($),E*Math.sin($)+x*Math.cos($)]}function l([v,E,x],$){return[v*Math.cos($)+x*Math.sin($),E,-v*Math.sin($)+x*Math.cos($)]}function m(v){let[E,x,$]=l(h(l(v,r),s),c);return[E*Math.cos(d)-x*Math.sin(d),E*Math.sin(d)+x*Math.cos(d),$]}let w=m(Wa),T=m(_a),A=m(Ja);function y(v,E,x,$){if(v[2]<=.001)return"";let I=[E[0],E[1],x[0],x[1],v[0]*50,v[1]*50],j=(1-v[2])*.46;return`<g data-face="${$}" transform="matrix(${I.join(" ")})">
      <rect x="-50" y="-50" width="100" height="100" rx="8" fill="url(#ruby)" stroke="#ff9182" stroke-width="1.8"/>
      <rect x="-46" y="-46" width="92" height="92" rx="6" fill="none" stroke="#fff" stroke-opacity=".22"/>
      ${za[$-1]}
      <rect x="-50" y="-50" width="100" height="100" rx="8" fill="${v[1]<-.6?"#ffad96":"#61021a"}" opacity="${j}"/>
    </g>`}return y(A,w,T,1)+y(Ce(A),Ce(w),T,6)+y(w,Ce(A),T,2)+y(Ce(w),A,T,5)+y(Ce(T),w,A,3)+y(T,w,Ce(A),4)}function We(e){return`<span aria-hidden="true" class="dice">
    <svg width="0" height="0" style="position:absolute"><defs>
      <linearGradient id="ruby" x2=".54" y2="1"><stop stop-color="#ff7460"/><stop offset=".4" stop-color="#f9333f"/><stop offset="1" stop-color="#bd0828"/></linearGradient>
      <linearGradient id="pip" x2=".4" y2="1"><stop stop-color="#e2b9a2"/><stop offset=".33" stop-color="#fffbea"/><stop offset="1" stop-color="#ffedda"/></linearGradient>
    </defs></svg>
    ${e.map((t,o)=>`<svg class="die" viewBox="-50 -50 100 100">${pa(t,o)}</svg>`).join("")}
  </span>`}function fa(e){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=performance.now();document.querySelectorAll(".die").forEach((o,a)=>{function n(s){if(!o.isConnected)return;let r=Math.max(0,Math.min(1,(s-t)/(430+a*70))),c=r<.7?4*r*(.7-r):3*(r-.7)*(1-r);o.style.transform=`translateY(${-65*c}%)`,o.innerHTML=pa(e[a],a,r),r<1&&requestAnimationFrame(n)}n(t)})}var Me=[1,5,25,100],_e=[4,5,6,8,9,10],ma=["pass","dontPass","come","dontCome","field",..._e.map(e=>"place"+e),"hard4","hard6","hard8","hard10"],Je=1e3;function ga(){return{chip:5,bets:[],history:[],point:null,rolls:0}}function ba(e){return!!e&&Me.includes(e.chip)&&Array.isArray(e.bets)&&e.bets.every(t=>t&&ma.includes(t.spot)&&Me.includes(t.chip))&&de(e)<=Je&&(e.point===null||va(e.point))&&Number.isSafeInteger(e.rolls)&&e.rolls>=0&&Array.isArray(e.history)&&e.history.every(t=>Array.isArray(t)&&t.length===2&&t.every(o=>Number.isInteger(o)&&o>=1&&o<=6))}function de(e,t){return e.bets.reduce((o,a)=>!t||t===a.spot?o+a.chip:o,0)}function ya(e,t){return!ma.includes(t)||de(e)+e.chip>Je?!1:(e.bets.push({spot:t,chip:e.chip}),!0)}function va(e){return _e.some(t=>t===e)}function ka(e,t=Math.random){let o=()=>Math.floor(t()*6)+1,a=[o(),o()],n=a[0]+a[1];return e.point===null?va(n)&&(e.point=n):(n===7||n===e.point)&&(e.point=null),e.rolls++,e.history.unshift(a),e.history.length=Math.min(e.history.length,8),a}var wa=e=>e.toLocaleString("en-US");function $a(e,t=e){return`<span class="casino-chip c${t}" aria-hidden="true"><b>${e}</b></span>`}function Xa(e){let t=new Map;for(let{spot:a,chip:n}of e.bets)t.set(a,{amount:(t.get(a)?.amount??0)+n,color:n});function o(a,n,s=n,r=!1){let c=t.get(a);return`<button class="bet-area${r?" point-on":""}" data-spot="${a}"
      aria-label="${n}" aria-description="${c?.amount??0} chips here. Tap to add ${e.chip}.">
      ${s}${c?$a(c.amount,c.color):""}
    </button>`}return`<div class="craps-board" role="group" aria-label="Place chips">
    <div class="place-row">
      ${_e.map(a=>o("place"+a,"Place "+a,`<span>${a===6?"Six":a===9?"Nine":a}</span>`,e.point===a)).join("")}
    </div>
    <div class="come-row">${o("dontCome","Don\u2019t come","Don\u2019t<br>come")}${o("come","Come")}</div>
    ${o("field","Field",'<span class="field-numbers"><i>2</i>3 4 9 10 11<i>12</i></span><span>Field</span>')}
    ${o("dontPass","Don\u2019t pass")}
    ${o("pass","Pass line")}
    <div class="hardways">${[4,6,8,10].map(a=>o("hard"+a,"Hard "+a,`<span class="hard-label">Hard <b>${a}</b></span>`)).join("")}</div>
  </div>`}function Ct(e){let t=e.history[0];if(!t)return"Ready";let[o,a]=t,n=o+a;return o===a&&n>=4&&n<=10?"Hard "+n:"Rolled "+n}function xa(e,t){let o=de(e),a=o?"":"disabled",n=e.history[0];return`<section class="craps-table" aria-label="Craps table">
    <div class="rack-line">
      <span>${f("coins")}Rack <b>${wa(Je-o)}</b></span>
      <span>On table <b>${wa(o)}</b></span>
      <button class="plain" data-do="undo" aria-description="Return the last chip to your rack." ${a}>${f("undo")}Undo</button>
      <button class="plain" data-do="clear-bets" aria-description="Return every chip to your rack." ${a}>Clear</button>
    </div>
    <div class="felt craps-felt">${pe}
      <div class="dice-lane">
        <div class="point-label"> <span class="puck${e.point?" on":""}">${e.point?"On":"Off"}</span>
          <b>${e.point?"Point "+e.point:"Come-out"}</b>
        </div>
        ${We(n??[4,4])}
        <div class="dice-result">
          <span>${n?"Roll "+e.rolls:"Free play"}</span>
          <b>${Ct(e)}</b>
          ${n?`<small>${n[0]} + ${n[1]} = ${n[0]+n[1]}</small>`:""}
        </div>
      </div>
      ${Xa(e)}
    </div>
    <div class="craps-controls">
      <div role="group" class="chip-tray" aria-label="Select a chip">${Me.map(s=>`<button
          data-chip="${s}" aria-label="${s}${s===1?" chip":" chips"}" aria-pressed="${s===e.chip}">${$a(s)}</button>`).join("")}</div>
      <button class="primary" data-do="roll">${f("dice")} Roll dice</button>
    </div>
    <div class="roll-history">${t?'<span class="bad">Choose a smaller chip or return chips to the rack.</span>':n?"Recent rolls "+e.history.map(s=>`<span class="roll-total">${s[0]+s[1]}</span>`).join(""):"Select a chip and tap a bet. Chips stay until cleared."}</div>
  </section>`}var Sa=`<p>Pick a chip and tap any space to place it. Tap again to add another chip. Undo takes back the last chip and Clear returns all chips to your rack.</p>
  <p>Roll both dice to practice following the point. On the come-out roll, a 4, 5, 6, 8, 9 or 10 sets the point. Rolling the point again or a 7 turns the puck off.</p>
  <p>Matching dice make a hard 4, 6, 8 or 10. Two fours are a hard eight.</p>
  <p>This is a free-play table. Bets stay in place across rolls. There are no payouts or losses yet. Your 1,000 practice chips are separate from blackjack.</p>`;var Ca="hardeight:craps:v1";function Ma(e){let t=fe(Ca),o=ba(t)?t:ga();k("#header").innerHTML=Ze("craps",`<button class="plain table-guide" data-do="table-guide" aria-label="Table guide">${f("book")}<span>Table guide</span></button>`);function a(s=!1){he();let r=document.activeElement,c=r?.matches(":focus-visible")&&O.contains(r)?["data-spot","data-chip","data-do"].find(d=>r.hasAttribute(d)):null;me(Ca,o),O.innerHTML=xa(o,s),c&&O.querySelector(`[${c}="${r.getAttribute(c)}"]`)?.focus({preventScroll:!0})}function n(){let[s,r]=ka(o);a(),fa([s,r]),k("#live").textContent=`Roll ${o.rolls}. ${s} and ${r}. ${Ct(o)}. ${o.point?"Point "+o.point:"Come-out roll next"}.`}document.addEventListener("click",s=>{let r=s.target.closest("button");if(!r||r.disabled)return;let{do:c,spot:d,chip:h}=r.dataset;if(c==="settings"&&q("Settings",`
      <button class="setting" data-do="table-guide">Craps table guide ${f("book")}</button>
      ${Ne()}<p class="fine">Craps is in free play. Chips stay on the table until you take them back.</p>`,"settings"),c==="table-guide"&&G("Craps table guide",Sa),c==="roll"&&n(),(c==="undo"||c==="clear-bets")&&(o.bets.length=c==="undo"?Math.max(0,o.bets.length-1):0,a(),k("#live").textContent=de(o)+" chips on the table."),h&&(o.chip=Me.find(l=>l===Number(h)),a()),d){let l=ya(o,d);a(!l),!l&&matchMedia("(max-height:499px)").matches&&G("Not enough chips","<p>Choose a smaller chip or return chips to your rack with Undo or Clear.</p>"),k("#live").textContent=l?`${de(o,d)} on ${r.getAttribute("aria-label")}.`:"Not enough chips in the rack."}},{signal:e}),document.addEventListener("keydown",s=>{s.key===" "&&!s.repeat&&!b.open&&!(s.target instanceof HTMLButtonElement)&&(s.preventDefault(),n())},{signal:e}),a()}var eo={blackjack:ha,craps:Ma},Ta="hardeight:game",Mt=fe(Ta),je=Mt==="blackjack"||Mt==="craps"?Mt:void 0,Pe;document.body.insertAdjacentHTML("afterbegin",Jt);function Xe(e){if(Pe?.abort(),Pe=void 0,he(),b.open&&B(),window.scrollTo(0,0),k("#live").textContent="",document.body.dataset.game=e??"lobby",document.title=e?"Hard Eight \xB7 "+Ae[e]:"Hard Eight \xB7 Blackjack & Craps",e){je=e,me(Ta,e),Pe=new AbortController,eo[e](Pe.signal);return}k("#header").innerHTML=`<div class="lobby-brand">${ot}<h1>Hard Eight</h1></div>${rt()}`;let t=(o,a,n)=>`
    <button class="table-choice" data-game="${o}" aria-label="${Ae[o]}" aria-description="${a}">
      <span class="felt preview-art" aria-hidden="true">${pe}
        <span class="choice-art">${n}</span>
      </span>
      <span class="choice-label">
        <span><b>${Ae[o]}</b><small>${a}</small></span>
        ${je===o?'<span class="resume">Resume</span>':""}${f("next")}
      </span>
    </button>`;O.innerHTML=`<section class="lobby">
    <h2>Choose your game</h2>
    <div class="choices">
      ${t("blackjack","Strategy & card counting",Se({rank:"K",suit:"hearts"})+Se({rank:"A",suit:"spades"}))}
      ${t("craps","Dice & chip placement",We([4,4]))}
    </div>
  </section>`}O.addEventListener("click",e=>{let t=e.target.closest("button")?.dataset.game;(t==="blackjack"||t==="craps")&&Xe(t)});document.addEventListener("keydown",e=>{!Pe&&je&&!b.open&&e.key==="Escape"&&Xe(je)});Xe(je);Bt(()=>Xe());})();
