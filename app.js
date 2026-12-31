"use strict";(()=>{var k=["2","3","4","5","6","7","8","9","10","J","Q","K","A"],O=["spades","hearts","diamonds","clubs"],E={hard:"Hard hands",soft:"Soft hands",pairs:"Pairs"},g={H:"Hit",S:"Stand",D:"Double",P:"Split"};function f({rank:t}){return t==="A"?11:Number(t)||10}function y(t,e=!0){let n=t.reduce((s,c)=>s+f(c),0),a=t.filter(s=>s.rank==="A").length;for(;n>21&&a;)n-=10,a--;let o=e&&t.length===2&&f(t[0])===f(t[1]),i=o?"pairs":a?"soft":"hard";return{total:n,soft:a>0,category:i,value:o?f(t[0]):n}}function q({category:t,value:e}){return t==="pairs"?"Pair of "+(e===11?"aces":e+"s"):(t==="hard"?"Hard ":"Soft ")+e}function W(t,e,n=!0,a=6){let o=t.value,i=d=>({action:"H",reason:d}),s=d=>({action:"S",reason:d}),c=d=>({action:"P",reason:d});function l(d){return n?{action:"D",reason:d}:t.category==="soft"&&o>=18?s("Doubling is unavailable. Keep your strong soft total."):i("Doubling is unavailable. Draw another card to improve your hand.")}if(t.category==="pairs"){if(a===1){if(o===7&&e===10)return s("Two of the four sevens are already in your hand, so there are fewer ways to draw to 21. In single deck, keep this 14 against a ten.");if(o===9&&e===11)return c("The dealer has ruled out blackjack. With one deck and doubling after a split, playing two nines has a slight edge over keeping 18 here.");if(o===4&&e===4||o===3&&e===8)return c("Splitting gives you two chances to start a hand you can double. That tips this close single-deck decision toward splitting.")}if(o===11)return c("Each ace can start a strong hand with just one more card.");if(o===10)return s("Keep 20 together. Very few hands can beat it.");if(o===9)return e===7?s("Keep 18 against a 7. You already beat a likely dealer total of 17."):e>=10?s("Keep 18 against this strong upcard. A split puts both hands at risk."):c("Split nines against 2 through 6, 8 or 9. Two chances to make 19 are worth more here than keeping 18.");if(o===8)return c("Break up a hard 16 into two hands starting at 8. Each can become 18 with a ten-value card.");if(o===5)return e<10?l("Together your fives make 10. A ten-value draw makes 20, so double the strong hand instead of starting two weak ones."):i("Your fives make a strong starting total of 10. Hit to improve it without putting a second stake up against a ten or ace.");let d=o===4?a===1?4:5:2,h=7;return o===4&&(h=6),o===6&&a>2&&(h=6),(o===7&&a<=2||o===3&&a===1)&&(h=8),e>=d&&e<=h?c(o<5?`Split ${o}s against ${d} through ${h}. You get two chances to build a hand you can double.`:`Splitting breaks up a weak ${o*2}. Against ${d} through ${h}, two hands starting at ${o} are worth more.`):i(o<5?`You can safely draw to ${o*2}. Splitting would put a second stake on another low card against this upcard.`:`The dealer has a strong upcard. Hit to improve your ${o*2} without risking another stake on a second hand.`)}if(t.category==="soft"){if(o>=19)return o===19&&e===6?l("A 6 puts the dealer at risk of busting. Your ace makes the draw safe, and a ten-value card would still leave you with 19."):s("A soft 19 or higher is strong enough to keep here.");if(o===18)return e>=9?i("Against 9, 10 or ace, soft 18 needs help. The ace protects you from busting."):a===1&&e===2?s("In single deck, keep soft 18 against a 2."):e<=6?l("The dealer is vulnerable and your ace gives you a safe draw."):s("A ten under that upcard would give the dealer 17 or 18. Keep your 18 rather than risk turning it into a weaker hard hand.");let d=o>=15||o===14&&a<=2||a===1,h=o===17?a===1?2:3:d?4:5;return e>=h&&e<=6?l(`The ace gives you flexibility. Double soft ${o} against ${h} through 6.`):i("The ace can drop to 1, so one more card cannot bust this soft hand.")}return o>=17?s("On hard 17 or higher, the risk of busting outweighs the chance of improving."):o>=12?e>=(o===12?4:2)&&e<=6?s(`A ten would bust your ${o}. The dealer has to draw on 16 or less, so let them take that risk with this weak upcard.`):i(`Standing on ${o} only wins if the dealer busts. That happens too rarely against this upcard, so take a chance to improve.`):a===1&&o===8&&(e===5||e===6)?l("With a single deck, double hard 8 against 5 and 6."):a<=2&&o===9&&e===2?l("With one or two decks, double hard 9 against 2 through 6."):o===11||o===10&&e<=9||o===9&&e>=3&&e<=6?l(`One card cannot bust your ${o}, and a ten would make ${o+10}. You have enough of an advantage to double here.`):i("You cannot bust on the next card. Improve your total without doubling.")}function v(t){return t[Math.floor(Math.random()*t.length)]}function w(t=v(k)){return{rank:t,suit:v(O)}}function lt(t){let e;if(t==="pairs"){let n=v(k);e=[w(n),w(n)]}else if(t==="soft")e=[w("A"),w(v(k.slice(0,8)))];else{let n=w(v(k.slice(0,-1))),a=k.filter(o=>o!=="A"&&f({...n,rank:o})!==f(n));e=[n,w(v(a))]}return e[0].suit===e[1].suit&&(e[1].suit=v(O.filter(n=>n!==e[0].suit))),{cards:e,up:w(),afterSplit:!1}}function Lt(t,e){let n=i=>{let s=i.trim().toUpperCase().split(/[,\s]+/);if(!s.every(c=>k.includes(c)))throw Error("Enter ranks from 2 to 10, J, Q, K or A.");return s},a=n(t).map(i=>w(i)),o=n(e);if(o.length>2)throw Error("Enter the dealer upcard and an optional hole card.");if(a.length<2||y(a).total>=21&&!A(a))throw Error("Choose at least two player cards with a total below 21, or a natural blackjack.");return{cards:a,up:w(o[0]),hole:o[1]?w(o[1]):void 0,afterSplit:!1}}function ct(t){let e=t.dealer.concat(...t.hands),n=[];for(let a of k)for(let o of O){let i=e.filter(s=>s.rank===a&&s.suit===o).length;for(let s=i;s<t.decks;s++)n.push({rank:a,suit:o})}return v(n)}function B(t,e=!1,n){let a={dealer:[t.up],decks:t.decks??6,bets:[10],hands:[t.cards.slice()],index:0,afterSplit:t.afterSplit,mistakes:0,decisions:0,last:null,finished:!1,review:e,lastCorrect:!1};if(n)return a.dealer.push(n),a.finished=A(a.dealer)||A(t.cards),a;let o=ct(a);for(;f(o)+f(t.up)===21;)o=ct(a);return a.dealer.push(o),A(t.cards)&&!t.afterSplit&&(a.finished=!0),a}function L(t){return{cards:t.hands[t.index].slice(),up:t.dealer[0],decks:t.decks,afterSplit:t.afterSplit}}function b(t){return y(t.cards,!t.afterSplit)}function Q(t){return W(b(t),f(t.up),t.cards.length===2,t.decks)}function Y(t,e){if(t.finished)return!1;let n=L(t);return e==="P"?b(n).category==="pairs":e!=="D"||n.cards.length===2}function Dt(t,e,n=ct,a=e){if(!Y(t,e))throw Error("Unavailable action");t.lastCorrect=Q(L(t)).action===a,t.lastCorrect||t.mistakes++,t.decisions++,t.last=e;let o=t.hands[t.index];if(e==="P"){t.afterSplit=!0,t.bets.push(10),t.hands=[[o[0]],[o[1]]];for(let i of t.hands)i.push(n(t));o[0].rank==="A"&&(t.index=2)}else e==="D"&&(t.bets[t.index]*=2),(e==="H"||e==="D")&&o.push(n(t)),e!=="H"&&t.index++;for(;t.index<t.hands.length&&y(t.hands[t.index]).total>=21;)t.index++;if(!(t.index<t.hands.length)&&(t.finished=!0,t.index=t.hands.length-1,!t.hands.every(i=>y(i).total>21)))for(;;){let{total:i,soft:s}=y(t.dealer);if(i>17||i===17&&!s)break;t.dealer.push(n(t))}}function A(t){return t.length===2&&y(t).total===21}function z(t){if(!t.finished)return[];let e=y(t.dealer).total;return t.hands.map((n,a)=>{let o=t.bets[a],i=y(n).total,s=!t.afterSplit&&A(n);return A(t.dealer)?s?0:-o:s?o*1.5:i>21?-o:e>21||i>e?o:i===e?0:-o})}function X(){return{right:0,wrong:0,streak:0,best:0,matchups:{},recent:[]}}function U(t){let{category:e,value:n}=b(t);return[e,n,f(t.up),Q(t).action,t.cards.length===2?"opening":"draw"].join("-")}function Tt(t,e,n){let a=Q(e).action,o=t.matchups[U(e)]??={deal:e,right:0,wrong:0,run:0,due:null,last:0},i=t.right+t.wrong+1;o.last=i,a===n?(t.right++,t.best=Math.max(t.best,++t.streak),o.right++,o.due!==null&&(o.run++,o.due=o.run===3?null:i+(o.run===1?6:14))):(t.wrong++,t.streak=0,o.deal=e,o.wrong++,o.run=0,o.due=i+2);let s={deal:e,choice:n,best:a};return t.recent.unshift(s),t.recent.length=Math.min(t.recent.length,40),s}function R(t){return Object.values(t.matchups).filter(e=>e.due!==null).sort((e,n)=>e.due-n.due||e.last-n.last)}function Rt(t,e,n,a){let o=R(t),i=n?o:o.filter(l=>l.due<=t.right+t.wrong&&e.includes(b(l.deal).category)),s=l=>!a||U(l)!==U(a),c=i.find(l=>s(l.deal))??(n?i[0]:void 0);if(c)return{deal:c.deal,review:!0};for(let l=0;l<40;l++){let d=lt(v(e));if(s(d)&&t.matchups[U(d)]?.due==null)return{deal:d,review:!1}}return{deal:lt(v(e)),review:!1}}var Ht="21trainer:v1";function se(){return{settings:{auto:!1,sound:!0,totals:!0},filters:["hard","soft","pairs"],reviewOnly:!1,mode:"practice",practice:B({cards:[{rank:"8",suit:"spades"},{rank:"8",suit:"hearts"}],up:{rank:"6",suit:"diamonds"},afterSplit:!1}),shoe:null,stats:X(),countStats:{checks:0,running:0,trueCount:0},net:0,correction:null,countFeedback:!1}}function x(t){return t.mode==="count"?t.shoe.round:t.practice}function jt(){document.getElementById("warning").hidden=!1}function Pt(){try{let t=localStorage.getItem(Ht);if(t){let e=JSON.parse(t);if(e.practice?.hands?.length&&e.stats?.matchups&&e.filters?.length&&(e.mode==="practice"||e.shoe?.round))return e}}catch{jt()}return se()}function _(t){try{localStorage.setItem(Ht,JSON.stringify(t))}catch{jt()}}function Zt(t){if(!Number.isInteger(t)||t<1||t>6)throw Error("Choose 1 to 6 decks");let e=[];for(let n=0;n<t;n++)for(let a of O)for(let o of k)e.push({rank:o,suit:a});for(let n=e.length-1;n>0;n--){let a=Math.floor(Math.random()*(n+1));[e[n],e[a]]=[e[a],e[n]]}return{decks:t,remaining:e,round:ut(e,t),check:null,net:0}}function ut(t,e){let[n,a,o,i]=t.splice(0,4);return B({cards:[n,o],up:a,afterSplit:!1,decks:e},!1,i)}function G(t){return t.remaining.length<=Math.max(22,t.decks*13)}function I(t){let e=f(t);return e<=6?1:e<=9?0:-1}function j(t){let e=t.round.finished?0:I(t.round.dealer[1]),n=-t.remaining.reduce((s,c)=>s+I(c),0)-e||0,a=t.remaining.length/52,o=n/a,i=Math.sign(o)*Math.round(Math.abs(o))||0;return{running:n,trueCount:i,left:a,exact:o}}var dt=(t,e)=>Array.from({length:t},(n,a)=>`<g transform="rotate(${a*360/t})">${e}</g>`).join(""),ie={spades:"M0 -10C-3 -5 -10 -2 -10 3A5.4 5.4 0 0 0 -1 6Q-1 9 -4 10H4Q1 9 1 6A5.4 5.4 0 0 0 10 3C10 -2 3 -5 0 -10Z",clubs:"M-3 -1A5.4 5.4 0 1 1 3 -1A5.2 5.2 0 1 1 1 6Q1 9 4 10H-4Q-1 9 -1 6A5.2 5.2 0 1 1 -3 -1Z",diamonds:"M0 -11Q4 -4 9 0Q4 4 0 11Q-4 4 -9 0Q-4 -4 0 -11Z",hearts:"M0 -5C-4 -13 -14 -7 -9 1Q-7 4 0 11Q7 4 9 1C14 -7 4 -13 0 -5Z"},Ot=`<svg width="0" height="0" style="position:absolute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${Object.entries(ie).map(([t,e])=>`<path id="${t}" d="${e}"/>`).join("")}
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
          ${dt(32,'<path d="M-3 -28L0 -33 3 -28 0 -23Z"/>')}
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
    <g id="chip">
      <g transform="translate(0 6) scale(1 .76)">
        <circle r="37" fill="currentColor"/>
        ${dt(8,'<path d="M-6 -36.4Q0 -37.5 6 -36.4L4 -25H-4Z" fill="#eee4ce"/>')}
      </g>
      <path d="M-37 0H37V6A37 28.1 0 0 1 -37 6Z" fill="url(#rim)"/>
      <g transform="scale(1 .76)">
        <circle r="37" fill="currentColor" stroke="#0003"/>
        ${dt(8,'<path d="M-6 -36.4Q0 -37.5 6 -36.4L4 -25H-4Z" fill="#fff3d8"/><path d="M-11 -33L-8 -26M11 -33L8 -26" fill="none" opacity=".65" stroke="#fff3d8" stroke-width="1.6"/>')}
        <circle r="25" stroke="#ffefcb" stroke-width="1.6" fill="none"/>
        <circle r="22" stroke="#ffefcb" stroke-dasharray="2 2" fill="none"/>
        <circle r="19" fill="#ffefcb"/>
        <circle r="16" fill="none" stroke="currentColor"/>
        <use href="#spades" fill="currentColor" transform="rotate(-16) scale(1.08)"/>
      </g>
    </g>
  </defs>
</svg>`;function ht(t,e,n,a){return`<g transform="translate(${t} ${e})" color="${a}">
    <ellipse rx="41" ry="31" cy="9" fill="#0005"/>
    ${Array.from({length:n},(o,i)=>`<use href="#chip" y="${-i*6}"/>`).join("")}
  </g>`}var Et=`<svg class="chips" aria-hidden="true" viewBox="0 0 186 146">
  ${ht(49,80,7,"#b02e39")}${ht(118,62,4,"#202533")}${ht(115,102,1,"#d89d40")}
</svg>`,qt=`<svg class="print" viewBox="0 0 1000 118" aria-hidden="true">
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
</svg>`;function P(t,e,n,a=1){return`<use href="#${t}" transform="translate(${e} ${n}) rotate(${n>84?180:0}) scale(${a})"/>`}function ce(t){let{rank:e,suit:n}=t;if(e==="A")return P(n,60,84,2.7);if(["J","Q","K"].includes(e))return le(t);let a=Number(e);if(a<4)return[36,...a===3?[84]:[],132].map(s=>P(n,60,s,1.28)).join("");let o=a<6?[33,135]:a<9?[33,84,135]:[30,66,102,138],i=a===5||a===9?[84]:a===7?[58]:a===8||a===10?[57,111]:[];return o.map(s=>P(n,40,s,1.14)+P(n,80,s,1.14)).join("")+i.map(s=>P(n,60,s,1.1)).join("")}function le({rank:t,suit:e}){let o=`<g stroke="#202330" stroke-width="1.8" stroke-linejoin="round">
    <path d="M25 80L54 55 78 67 95 88V95H25Z" fill="currentColor"/>
    <path d="M35 64Q36 45 44 32L75 34 80 70Q69 80 35 64" fill="${t==="Q"?"#e3b347":"#24364d"}"/>
    <path d="M53 34L52 46 47 53 52 54 54 64 64 65 64 71 76 63 69 54 69 36Z" fill="#ffeaca"/>
    <path d="M54 43L62 45M54 48H58M53 58H58" fill="none"/>
    ${t==="K"?'<path d="M51 55L63 59 69 48 68 66 54 74Z" fill="#253248"/>':""}
    ${t==="J"?'<path d="M37 36Q38 9 81 22L75 32Z" fill="currentColor"/><path d="M55 31Q63 12 81 13Q71 25 55 31" fill="#dfae44"/>':'<path d="M42 38L35 16 49 24 59 12 67 24 80 16 74 38Z" fill="#e3b347"/><path d="M39 30H76M59 19L62 25 59 29 56 25Z" fill="currentColor"/>'}
    <path d="M25 84L80 62 94 77 54 95Z" fill="#e4b04d"/>
    <path d="M31 88L81 67" stroke="#24364d" stroke-width="6" stroke-dasharray="4 3"/>
    <g stroke="none">${P(e,36,51,.82)}</g>
  </g>`;return`<rect x="25" y="11" width="70" height="146" rx="3" stroke="#1d2731" stroke-width="1.6" fill="#fff3d7"/>
    ${o}<g transform="rotate(180 60 84)">${o}</g>`}function pt(t){if(!t)return'<svg class="card" viewBox="0 0 120 168" role="img" aria-label="Face down"><use href="#reverse"/></svg>';let e=["hearts","diamonds"].includes(t.suit),n=`<text transform="translate(15 27) scale(${t.rank==="10"?".72":".94"} 1)" text-anchor="middle"
      font-size="27" font-weight="720" letter-spacing="-1">${t.rank}</text>${P(t.suit,15,40,.72)}`;return`<svg class="card${e?" red":""}" viewBox="0 0 120 168" fill="currentColor" role="img" aria-label="${t.rank} of ${t.suit}">
    ${n}<g transform="rotate(180 60 84)">${n}</g>${ce(t)}</svg>`}function ft(t){let e=t.length,n=e===2?.86:Math.min(.69,2.2/(e-1));return`<div class="fan" style="--span:${1+(e-1)*n}">
    ${t.map((a,o)=>{let i=o-(e-1)/2;return`<div class="slot" style="left:${o*n*100/(1+(e-1)*n)}%;transform:translateY(${e>2?Math.abs(i)*2:0}%) rotate(${i*10/Math.max(e-1,1)}deg)">${pt(a)}</div>`}).join("")}
  </div>`}var ue={play:'<rect x="8" y="4" width="12" height="16" rx="2" transform="rotate(12 14 12)"/><path d="M10 5L6 4a2 2 0 0 0-2 2L2 17q0 2 3 2l4 1M14 9l-2 3 2 3 2-3Z"/>',count:'<path d="M5 3v18M10 3v18M15 3v18M20 3v18M2 17L22 7"/>',grid:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 10v10M15 10v10"/>',stats:'<path d="M5 20v-7M12 20V4M19 20V9" stroke-width="3"/>',volume:'<path d="M11 4L5 9H2v6h3l6 5ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',mute:'<path d="M11 4L5 9H2v6h3l6 5ZM16 9l6 6m0-6-6 6"/>',settings:'<path d="M10 2h4l.7 2.6 2 1.2 2.6-.7 2 3.5-1.9 2v2.8l1.9 2-2 3.5-2.6-.7-2 1.2L14 22h-4l-.7-2.6-2-1.2-2.6.7-2-3.5 1.9-2v-2.8l-1.9-2 2-3.5 2.6.7 2-1.2Z"/><circle cx="12" cy="12" r="3.4"/>',cards:'<path d="M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',down:'<path d="M6 9l6 6 6-6"/>',refresh:'<path d="M3 11a9 9 0 1 1 3 8M3 5v6h6"/>',clock:'<path d="M3 11a9 9 0 1 1 3 8M3 5v6h6M12 7v6l3 2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',flame:'<path d="M12 22c-7 0-10-7-6-13 0 0 0 3 2 4-1-5 5-7 4-11 5 4 6 7 5 10 1 0 2-2 2-2 4 8-2 12-7 12Z"/><path d="M12 22q-5-1 0-8 6 7 0 8Z"/>',check:'<path d="M4 12l5 5L20 6"/>',cross:'<path d="M6 6l12 12M6 18L18 6"/>',close:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6m-6 0 6-6"/>',plus:'<path d="M12 4v16M4 12h16" stroke-width="2.6"/>',hand:'<path d="M7 12V5a1.7 1.7 0 0 1 3.4 0v5-7a1.7 1.7 0 0 1 3.4 0v7-5a1.7 1.7 0 0 1 3.4 0v6-3a1.7 1.7 0 0 1 3.4 0v6a8 8 0 0 1-14 5L2 12q-.3-3.5 2.8-2L7 13Z"/>',double:'<path d="M2 8a4 4 0 1 1 7 3l-7 8h8m4-9 8 9m0-9-8 9" stroke-width="2.2"/>',split:'<path d="M12 21v-5L4 8V4m0 0v6m0-6h6M12 16l8-8V4m0 0v6m0-6h-6" stroke-width="2.2"/>',skip:'<path d="M5 5v14l11-7ZM19 5v14"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',minus:'<path d="M4 12h16"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2l-2 2v.5M12 17v.1"/>',edit:'<path d="M4 16 16 4l4 4L8 20l-5 1ZM14 6l4 4"/>',book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',checkCircle:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',shuffle:'<path d="M3 6h3q3 0 5 4m2 4q2 4 5 4h3M18 3l3 3-3 3M3 18h3q3 0 6-6t6-6h3m-3 9 3 3-3 3"/>',eye:'<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',cloud:'<path d="M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9M9 16l2 2 4-5"/>'};function u(t){return`<svg class="icon i-${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ue[t]}</svg>`}var Bt=`<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
  <rect x="4" y="6" width="21" height="29" rx="3.5" transform="rotate(-16 14 20)" fill="#cf9e57"/>
  <g transform="rotate(12 24 20)">
    <rect x="13" y="4" width="22" height="31" rx="4" stroke="#0d1111" stroke-width="2" fill="#ffdf99"/>
    <use href="#spades" transform="translate(24 19) scale(.7)" fill="#111914"/>
  </g>
</svg>`;var $=t=>t>0?"+"+t:String(t),gt=(t,e)=>e?Math.round(t/e*100)+"%":"\u2014",Nt=Object.keys(g),Vt=Object.keys(E),Yt={H:"plus",S:"hand",D:"double",P:"split"},tt=t=>t+(t===1?" deck":" decks"),Qt=t=>`${q(b(t))} vs ${t.up.rank}`,Ft=t=>[tt(t.decks??6),t.afterSplit?"After split":"",t.cards.length>2?"After hit":""].filter(Boolean).join(" \xB7 ");function zt(t,e,n,a){let o=(i,s,c,l)=>`<button data-do="${i}" class="nav-button ${l?"selected":""}" aria-pressed="${l}">${u(c)}${s}</button>`;return`<div class="bar">
    <button class="brand" data-do="home">${Bt}<span>21 Trainer</span></button>
    <nav aria-label="Main">
      ${o("practice","Practice","play",!e&&t.mode==="practice")}
      ${o("count","Counting","count",!e&&t.mode==="count")}
      ${o("chart","Chart","grid",n&&!e)}
      ${o("stats","Stats","stats",e)}
    </nav>
    <div class="utility">
      <button class="availability" data-do="offline"><span class="dot"></span><span id="offline-status">${a}</span></button>
      <button class="icon-button" data-do="sound" aria-label="${t.settings.sound?"Mute sounds":"Enable sounds"}">${u(t.settings.sound?"volume":"mute")}</button>
      <button class="icon-button" data-do="settings" aria-label="Settings">${u("settings")}</button>
    </div>
  </div>`}function de(t){let{stats:e,filters:n,reviewOnly:a,shoe:o}=t;if(t.mode==="count"&&o)return`<button class="pill" data-do="shoe">${u("cards")}${tt(o.decks)}${u("down")}</button>
      <button class="plain" data-do="count-help">${u("help")} Hi-Lo</button>
      <div class="metrics"><span><b>${j(o).left.toFixed(2)}</b> left</span><span>Chips <b>${$(o.net)}</b></span></div>`;let i=R(e).length,s=n.length===3?"All hands":n.length===1?E[n[0]]:"2 types";return`<button class="pill" data-do="filter">${u("cards")}${s}${u("down")}</button>
    <button class="plain review ${a?"on":""}" data-do="review" aria-pressed="${a}">
      ${u(a?"cross":"refresh")}<span>${a?"End review":"Review"}<span class="long">${a?"":" mistakes"}</span></span>${i?`<small>${i}</small>`:""}
    </button>
    <div class="metrics">
      <span title="Accuracy">${u("target")}<span class="long">Accuracy</span><b>${gt(e.right,e.right+e.wrong)}</b></span>
      <span title="Streak">${u("flame")}<span class="long">Streak</span><b>${e.streak}</b></span>
      <span class="long" title="Right / total">${u("checkCircle")}Correct <b>${e.right}<i> / </i>${e.right+e.wrong}</b></span>
    </div>`}function Kt(t,e,n){return`<div class="hand-label">${t}${n?`<b>${e}</b>`:""}</div>`}function he(t,e,n){let a=t.finished,o=t.hands.length>1,i=a?y(t.dealer).total:f(t.dealer[0])===11?"A":f(t.dealer[0]),s=z(t),c=t.hands.map((d,h)=>{let m=y(d,!t.afterSplit),T=!t.finished&&t.index===h,V=o?`Hand ${h+1}`:"Your hand";return a&&(V=!t.afterSplit&&A(d)?"Blackjack":m.total>21?"Bust":s[h]>0?"Win":s[h]<0?"Loss":"Push"),`<div class="player ${T?"turn":""}">
      ${ft(d)}${Kt(V,(m.soft&&m.total<21?"Soft ":"")+m.total,e||a)}
    </div>`}).join(""),l=t.review&&!t.decisions?"Review":!t.finished&&t.last?t.lastCorrect?"Correct":g[t.last]:"";return`<section class="felt ${n?"dealing":""}" aria-label="Blackjack table">
    <div class="rail"></div><div class="rail inner"></div>
    ${qt}${Et}
    <div class="deck" aria-hidden="true">${pt()}</div>
    ${l?`<div class="tag">${u(l==="Review"?"refresh":t.lastCorrect?"check":Yt[t.last])}${l}${t.review&&t.decks!==6?" \xB7 "+tt(t.decks):""}</div>`:""}
    <div class="house">
      ${Kt("Dealer",i,e||a)}
      ${ft(a?t.dealer:[t.dealer[0],void 0])}
    </div>
    <button class="pays" data-do="payout" aria-label="How blackjack pays 3 to 2">Pays 3 to 2 ${u("help")}</button>
    <div class="players ${o?"multiple":""}">${c}</div>
  </section>`}function pe(t,e){if(!t.finished)return`<div class="actions">${Nt.map(c=>`<button data-move="${c}" class="move ${c}" ${Y(t,c)?"":"disabled"} aria-label="${g[c]}">${u(Yt[c])}${g[c]}<kbd>${c}</kbd></button>`).join("")}</div>`;let n=t.mistakes===0,a=z(t).reduce((c,l)=>c+l,0),o=e&&!e.check,i=t.decisions?n?"Perfect play":t.mistakes===1?"1 mistake":t.mistakes+" mistakes":A(t.dealer)?"Dealer blackjack":"Blackjack!",s=a===15?"10 stake + 15 profit = 25":a===0?"Even":$(a)+" chips";return`<div class="end">
    <div class="result ${n?"good":"bad"}">${u(n?"checkCircle":"close")}<div><b>${i}</b><small>${s}</small></div></div>
    <button class="primary" data-do="${o?"quiz":"next"}">${o?"Check counts":e&&G(e)?"New shoe":"Next hand"} ${u("next")}</button>
  </div>`}function It(t,e,n){let a=x(t),o=t.mode==="count"?t.shoe:null;return`<div class="layout ${e?"side":""}">
    ${e?`<aside class="reference" aria-label="Strategy chart">${mt(a,!0)}</aside>`:""}
    <div class="game">
      <div class="toolbar">${de(t)}</div>
      ${he(a,t.settings.totals,n)}
      ${pe(a,o)}
      <div class="below">
      ${o?`<button data-do="show-count">${u("eye")} See count</button><button data-do="shoe">${u("shuffle")} New shoe</button>`:`<button role="switch" aria-checked="${t.settings.auto}" data-do="auto"><span class="switch"></span>Auto replay</button>
         <button data-do="custom">${u("edit")} Custom hand</button>
         <button data-do="skip">${u("skip")} Skip<span class="long"> hand</span></button>`}
      </div>
    </div>
  </div>`}function mt(t,e=!1){let n=L(t),a=b(n),o=[2,3,4,5,6,7,8,9,10,11],i={hard:[["4\u20137",4,7],["8",8],["9",9],["10",10],["11",11],["12",12],["13\u201316",13,16],["17+",17,21]],soft:[["A,2",13],["A,3",14],["A,4",15],["A,5",16],["A,6",17],["A,7",18],["A,8",19],["A,9+",20,21]],pairs:o.map(c=>[c===11?"A,A":c+","+c,c])},s=c=>{let l=`<tr><th>${c==="pairs"?"Pairs":c==="hard"?"Hard":"Soft"}</th>${o.map(h=>`<th>${h===11?"A":h}</th>`).join("")}</tr>`,d=i[c].map(([h,m,T])=>{let V=!t.finished&&a.category===c&&a.value>=m&&a.value<=(T??m);return`<tr><th scope="row">${h}</th>${o.map(At=>{let it=W({category:c,value:m},At,!V||n.cards.length===2,t.decks).action;return`<td class="${it}${V&&At===f(n.up)?" cell":""}" title="${g[it]}">${it}</td>`}).join("")}</tr>`}).join("");return l+d};return`<div class="reference-head"><h2 id="${e?"ref-title":"dialog-title"}">Strategy chart</h2>
    <button class="plain" data-do="guide">${u("book")} Guide</button>
    <button class="icon-button" data-do="${e?"chart":"close"}" aria-label="Close chart">${u("cross")}</button></div>
    <div class="legend">${Nt.map(c=>`<span><b class="${c}">${c}</b> ${g[c]}</span>`).join("")}</div>
    <table class="chart" aria-label="Basic strategy by dealer upcard">${Vt.map(s).join("")}</table>
    <p class="chart-foot">${tt(t.decks)} \xB7 ${n.cards.length>2&&!t.finished?'<span class="chart-note">Current row adjusted after a hit</span>':"Dealer hits soft 17 \xB7 Double after split"}</p>`}function Gt(t){let e=t.stats,n=t.countStats,a=R(e),o=(s,c,l="")=>`<div><span>${s}</span><b class="${l}">${c}</b></div>`,i=(s,c,l)=>`<div class="stat-row"><b>${s}</b><span class="good">${c} right</span><span class="bad">${l} wrong</span><strong>${gt(c,c+l)}</strong></div>`;return`<div class="stats">
    <div class="line"><h1>Practice stats</h1><button data-do="home" class="plain">Back to table ${u("next")}</button></div>
    <div class="tiles">${o("Accuracy",gt(e.right,e.right+e.wrong))}${o("Right",e.right,"good")}${o("Wrong",e.wrong,"bad")}${o("Best streak",e.best)}</div>
    <div class="line"><h2>Review mistakes</h2>${a.length?'<button class="accent" data-do="review-all">Review all</button>':""}</div>
    <p>${a.length?"Get each matchup right three times to clear it. Tap any hand to practice it.":"No hands waiting for review. Missed decisions come back automatically."}</p>
    ${a.length?`<div class="panel">${a.map(({deal:s,run:c,right:l,wrong:d},h)=>`
      <button class="review-row" data-practice="${h}"><span>${Qt(s)}<small>${Ft(s)} \xB7 ${l} right \xB7 ${d} wrong</small></span><span>${c}/3 ${u("next")}</span></button>`).join("")}</div>`:""}
    <h2>By hand type</h2><div class="panel">${Vt.map(s=>{let c=Object.values(e.matchups).filter(l=>s===b(l.deal).category);return i(E[s],c.reduce((l,d)=>l+d.right,0),c.reduce((l,d)=>l+d.wrong,0))}).join("")}</div>
    <h2>Count checks</h2><div class="panel">${i("Running",n.running,n.checks-n.running)}${i("True",n.trueCount,n.checks-n.trueCount)}</div>
    <h2>Chip balance</h2><p>Practice ${$(t.net)} \xB7 Current shoe ${$(t.shoe?.net??0)} \xB7 10 chips per hand</p>
    <h2>Recent decisions</h2>
    ${e.recent.length?`<div class="panel">${e.recent.map(({deal:s,choice:c,best:l})=>`<div class="history"><span>${Qt(s)}<small>${Ft(s)}</small></span><span class="${c===l?"good":"bad"}">${g[c]}${u(c===l?"checkCircle":"close")}</span><span>Best <b>${g[l]}</b></span></div>`).join("")}</div>`:"<p>Your last 40 decisions will appear here.</p>"}
    <button class="plain reset" data-do="reset">Reset stats</button>
  </div>`}function bt(t){let{running:e,trueCount:n,left:a,exact:o}=j(t),{round:i,check:s}=t,c=[...i.hands.flat(),...i.dealer.slice(0,i.finished?void 0:1)],l=c.reduce((h,m)=>h+I(m),0),d=(h,m,T)=>`<div><span>${h}</span>
    <b class="${T===void 0?"":T===m?"good":"bad"}">${$(m)}</b>
    ${T===void 0?"":`<small>You entered ${$(T)}</small>`}</div>`;return`<div class="tiles two">${d("Running count",e,s?.running)}${d("True count",n,s?.trueCount)}</div>
    <p>You started this round at <b>${$(e-l)}</b>. The visible cards add <b>${$(l)}</b>.</p>
    <div class="values">${c.map(h=>`<span>${h.rank} <b>${$(I(h))}</b></span>`).join("")}</div>
    <p>${$(e)} \xF7 ${a.toFixed(3)} decks \u2248 ${o.toFixed(2)}. Rounded to the nearest whole count, that\u2019s <b>${$(n)}</b>.</p>`}var et=`
  <p>A blackjack is an ace and a ten-value card (10, J, Q or K) in your first two cards, before a split.</p>
  <p><b>3 to 2</b> means you earn 3 chips for every 2 you put down. This table starts each hand with 10 practice chips.</p>
  <div class="pay-example">
    <div>Starting stake <b>10</b></div>
    <div>Blackjack profit <b class="good">+15</b></div>
    <div>Total returned <b>25 chips</b></div>
  </div>
  <p>An ordinary win pays 1 to 1, so 10 earns 10. A 21 after a hit or split is an ordinary hand. A double puts 20 at stake. Splitting gives you two separate 10-chip hands.</p>
  <p>A loss costs the stake. A tie is a push, so you get it back. Two blackjacks push. Balances show your net gain or loss.</p>`,nt=`
  <p>A shoe holds the shuffled decks for a series of rounds. Start each new shoe at zero. Add each exposed card once, including the dealer\u2019s second card when it turns over.</p>
  <div class="pay-example">
    <div>2, 3, 4, 5, 6 <b class="good">+1</b></div>
    <div>7, 8, 9 <b>0</b></div>
    <div>10, J, Q, K, A <b class="bad">\u22121</b></div>
  </div>
  <p><b>Running count</b> is the sum so far. Carry it into the next round. For example, 3, K, 8 and 5 add +1.</p>
  <p><b>True count</b> divides that sum by the decks remaining (cards left \xF7 52). With +6 and 1.5 decks left, enter +4. Round to the nearest integer, with half values away from zero. \u22122.5 becomes \u22123.</p>
  <p>Check both counts at the end of each round. The cut card ends the shoe with about a quarter left, or at least 22 cards reserved before the next deal. The next shoe starts at zero.</p>`,Jt=`
  <h3>Reading the chart</h3>
  <p>Find your hand on the left, then look across to the dealer\u2019s visible card. Face cards use the 10 column. Play pairs first, then soft totals (an ace counted as 11), then hard totals.</p>
  <p>Hit draws one card. Stand keeps your total. Double doubles the stake for one last card. Split plays two equal-value cards as separate hands. If you can\u2019t double, hit instead, except on soft 18 or 19, where you stand.</p>
  <h3>American rules</h3>
  <p>Try to finish closer to 21 than the dealer without going over. An ace counts as 1 or 11. The dealer checks for blackjack, hits soft 17 and stands on hard 17. You can split once, double on two cards after splitting, and get one draw on each split ace. No surrender or insurance.</p>
  <h3>How practice works</h3>
  <p>A mistake pauses the game before your move changes the cards. Read the explanation and tap the gold button to play the recommended move. You can also keep your original move. Either way, the first answer stays in your stats and you get coaching on every decision that follows.</p>
  <p>Practice balances six-deck hands across your selected types. Each choice is graded on strategy, even if the cards go against you. A missed matchup returns after two other choices, then after six and fourteen more as you improve. Three correct answers clear it.</p>
  <p>Counting uses a continuous shoe. Misses go to Practice for review with the same rules. The chart uses single-, double- or multi-deck strategy, without count-based deviations.</p>
  <details><summary>How 3 to 2 pays</summary>${et}</details>
  <details><summary>Keeping a Hi-Lo count</summary>${nt}</details>
  <h3>Shortcuts</h3>
  <p>H to hit, S to stand, D to double, P to split. C toggles the chart. Space advances a completed hand.</p>`;var H=t=>document.querySelector(t),r=Pt(),p=H("#modal"),fe=H("#app");document.body.insertAdjacentHTML("afterbegin",Ot);var K=matchMedia("(orientation: landscape) and (min-width: 800px) and (min-height: 500px)"),Ut=matchMedia("(max-width: 1050px), (pointer: coarse)"),at=K.matches&&Ut.matches,D=!1,kt=0,xt=location.protocol==="file:"?"Offline file":"Caching\u2026",Z;function Ct(t){if(!r.settings.sound||!window.AudioContext)return;Z??=new AudioContext,Z.state==="suspended"&&Z.resume();let e=Z.createOscillator(),n=Z.createGain();e.connect(n).connect(Z.destination);let a=Z.currentTime;e.frequency.setValueAtTime(t?620:255,a),e.frequency.setValueAtTime(t?820:190,a+.075),n.gain.setValueAtTime(.055,a),n.gain.exponentialRampToValueAtTime(.001,a+.24),e.start(a),e.stop(a+.25)}function Mt(){clearTimeout(kt),!(p.open||D||document.hidden||r.mode==="count"||!r.settings.auto||!r.practice.finished||r.practice.mistakes||r.correction)&&(kt=window.setTimeout(ot,1600))}function N(t=!1){let e=K.matches&&at;if(H("#header").innerHTML=zt(r,D,e,xt),fe.innerHTML=D?Gt(r):It(r,e,t),t){let n=L(x(r));H("#live").textContent=`${q(b(n))} against ${n.up.rank}`}Mt()}function C(t=!1){_(r),N(t)}function M(){p.close(),p.innerHTML="",p.removeAttribute("data-kind"),Mt()}function S(t,e,n="info",a=!1){clearTimeout(kt),p.dataset.kind=n,p.innerHTML=t?`<div class="dialog-head"><h2 id="dialog-title">${t}</h2>
    ${a?"":`<button data-do="close" class="icon-button" aria-label="Close">${u("cross")}</button>`}</div>${e}`:e,p.open||p.showModal(),p.scrollTop=0,a&&p.querySelector("button")?.focus({preventScroll:!0})}function F(t,e){S(t,e+'<button class="primary fill" data-do="close">Got it</button>')}function Xt(){let{deal:t,choice:e,best:n}=r.correction,a=x(r),o=a.hands.length>1?`Hand ${a.index+1} \xB7 `:"",i=n==="P"?"Play the split":n==="S"?"Stand instead":n==="D"?"Double instead":"Hit instead",c={H:"Draw one card. Below 21, you\u2019ll choose again.",S:a.index+1<a.hands.length?"Keep this total and move to the next hand.":"Keep this total and let the dealer play.",D:"Double your stake and take one last card.",P:t.cards[0].rank==="A"?"Take one card on each ace.":"Play each new hand in turn."};S("Review this play",`
    <p class="eyebrow">${o}${q(b(t))} against ${t.up.rank} \xB7 ${t.decks} ${t.decks===1?"deck":"decks"}</p>
    <div class="tiles two">
      <div><span>Your play</span><b class="bad">${u("close")}${g[e]}</b></div>
      <div><span>Best play</span><b class="good">${u("checkCircle")}${g[n]}</b></div>
    </div>
    <p class="explanation">${Q(t).reason}</p>
    <p class="fine">${u("refresh")} First answer saved for review.</p>
    <button data-do="ack" class="primary fill" autofocus>${i} ${u("next")}</button>
    <small class="consequence">${c[n]}</small>
    <button data-do="original" class="plain fill">Keep my ${g[e].toLowerCase()}</button>`,"correction",!0)}function rt(){D=!1,window.scrollTo(0,0)}function St(t,e=!1){r.mode="practice",r.practice=B(t,e,t.hole),r.practice.finished&&st(),p.open&&M(),rt(),C(!0)}function J(){R(r.stats).length||(r.reviewOnly=!1);let{deal:t,review:e}=Rt(r.stats,r.filters,r.reviewOnly,L(r.practice));St(t,e)}function st(){let t=z(x(r)).reduce((e,n)=>e+n,0);r.mode==="count"?r.shoe.net+=t:r.net+=t}function _t(t){r.mode="count",r.shoe=Zt(t),st(),p.open&&M(),rt(),C(!0)}function ot(){if(p.open||D)return;if(r.mode==="practice")return J();let t=r.shoe;if(t.round.finished){if(!t.check)return ne();if(G(t))return _t(t.decks);t.round=ut(t.remaining,t.decks),t.check=null,st(),C(!0)}}function te(t){let e=x(r);if(p.open||D||!Y(e,t))return;let n=Tt(r.stats,L(e),t);t===n.best?(wt(t,t),H("#live").textContent=`Correct. ${g[t]}. ${e.finished?"Round over.":q(b(L(e)))}`):(r.correction=n,_(r),Xt()),Ct(!r.correction)}function wt(t,e){let n=x(r);Dt(n,t,r.mode==="count"?()=>r.shoe.remaining.shift():void 0,e),n.finished&&st(),r.correction&&(r.correction=null,M()),C()}function ee(){let t=r.shoe?.decks??6;S("Counting practice",`
    <p>Keep a running count as you play. Check your running and true counts after each round.</p>
    <form id="shoe-form"><fieldset><legend>Decks in the shoe</legend>
      <div class="deck-choices">${[1,2,3,4,5,6].map(e=>`<label><input type="radio" name="decks" value="${e}" ${e===t?"checked":""}><span>${e}</span></label>`).join("")}</div>
    </fieldset>
    <p class="fine">${r.shoe?"Starting a new shoe resets the current count and shoe balance.":"Start at zero. Count each card once when it becomes visible."}</p>
    <button type="submit" class="primary fill">${u("shuffle")} Start new shoe</button></form>
    <details><summary>Learn Hi-Lo counting</summary>${nt}</details>
    <details><summary>How blackjack pays 3 to 2</summary>${et}</details>`)}function ne(){let t=r.shoe,e=(n,a)=>`<div class="stepper"><label for="${n}">${a}</label>
    <button type="button" data-step="-1" aria-label="Decrease ${a}">${u("minus")}</button>
    <input type="text" inputmode="numeric" id="${n}" name="${n}" value="0" pattern="(\\+|-)?[0-9]+" required aria-label="${a}" autocomplete="off">
    <button type="button" data-step="1" aria-label="Increase ${a}">${u("plus")}</button></div>`;S("Check your counts",`
    <p>${t.remaining.length} cards left \xB7 ${j(t).left.toFixed(3)} decks</p>
    <form id="count-form">${e("running","Running count")}${e("trueCount","True count")}
    <p class="fine">Round to the nearest whole number, away from zero on ties. Use \u2212 to go below zero.</p>
    <button class="primary fill" type="submit">Check answers</button></form>`,"quiz")}function ae(){let t=r.shoe,e=j(t),n=t.check.running===e.running&&t.check.trueCount===e.trueCount;S(n?"Both counts correct":"Review your counts",bt(t)+`<button data-do="ack-count" class="primary fill">${G(t)?"Finish shoe":"Continue"} ${u("next")}</button>`,"count-result",!0)}function yt(t,e,n){return`<button class="setting" data-setting="${t}" role="switch" aria-checked="${r.settings[t]}"><span>${e}<small>${n}</small></span><span class="switch"></span></button>`}function ge(){S("Settings",`
    ${yt("totals","Show totals","Display the value of each hand.")}
    ${yt("sound","Sound effects","Play a tone after each decision.")}
    ${yt("auto","Auto replay","Deal again after a perfect Practice round.")}
    <button class="setting" data-do="guide">How to play ${u("book")}</button>
    <button class="setting" data-do="payout">Blackjack pays 3 to 2 ${u("help")}</button>
    <button class="setting" data-do="offline">Offline and installation ${u("cloud")}</button>
    <p class="fine">American rules \xB7 Dealer hits soft 17 \xB7 10 practice chips per hand</p>`,"settings")}function me(){S("Practice hands",`<form id="filters">
    <p>Mix hand types or focus on one.</p>
    ${Object.entries(E).map(([t,e])=>`<label class="setting">${e}<input type="checkbox" name="filter" value="${t}" ${r.filters.includes(t)?"checked":""}></label>`).join("")}
    <p class="error" role="alert"></p><button type="submit" class="primary fill">Apply and deal</button></form>`)}function Wt(t=!0){if(!t&&r.reviewOnly)return r.reviewOnly=!1,J();if(!R(r.stats).length)return F("Review mistakes","<p>No missed hands yet. Once you miss a play, it will return in Practice. You can also use this button to focus on missed hands until you get each one right three times.</p>");r.reviewOnly=!0,J()}function vt(t){if(t==="count"&&!r.shoe)return ee();rt(),r.mode=t,C()}function oe(){D&&rt(),K.matches?(at=!at,N()):(N(),S("",mt(x(r)),"chart"))}var be={home:()=>vt(r.mode),practice:()=>vt("practice"),count:()=>vt("count"),shoe:ee,stats:()=>{D=!0,N(),window.scrollTo(0,0)},chart:oe,settings:ge,filter:me,review:()=>Wt(!1),"review-all":Wt,sound:()=>{r.settings.sound=!r.settings.sound,C(),Ct(!0)},auto:()=>{r.settings.auto=!r.settings.auto,C()},skip:J,custom:()=>S("Custom hand",`
    <form id="custom"><p>Separate card ranks with commas. Use A, 2\u201310, J, Q or K.</p>
    <label>Your cards<input name="player" placeholder="A, 7" required autocapitalize="characters" maxlength="40" autocomplete="off"></label>
    <label>Dealer upcard<input name="dealer" placeholder="9" required autocapitalize="characters" maxlength="6" autocomplete="off"></label><small>Optionally add a second dealer card to set the hidden card.</small>
    <p role="alert" class="error"></p><button class="primary fill" type="submit">Deal hand</button></form>`),ack:()=>wt(r.correction.best,r.correction.choice),original:()=>wt(r.correction.choice,r.correction.choice),"ack-count":()=>{r.countFeedback=!1,M(),_(r),ot()},next:ot,quiz:ne,close:M,guide:()=>F("How to play",Jt),"count-help":()=>F("Hi-Lo counting",nt),payout:()=>F("Blackjack pays 3 to 2",et),"show-count":()=>F("Current count",bt(r.shoe)),offline:()=>F(xt,`<p>Open this page in Safari. Tap Share, choose Add to Home Screen and enable Open as Web App.</p>
    <p>Launch from your Home Screen once while connected and wait for \u201COffline ready\u201D. Then you can play in airplane mode.</p>
    <p>Stats and cards stay in this browser\u2019s local storage. Removing website data clears them. Home Screen apps can have separate storage from Safari.</p>`),reset:()=>S("Reset stats?",'<p>Clear decision history, count scores, review hands and chip balances on this device? Your settings will stay the same.</p><button class="primary fill" data-do="clear">Reset stats</button>'),clear:()=>{r.stats=X(),r.countStats={checks:0,running:0,trueCount:0},r.net=0,r.shoe&&(r.shoe.net=0),r.reviewOnly=!1,M(),C()}};document.addEventListener("click",t=>{let e=t.target.closest("button");if(!e||e.disabled)return;let{do:n,move:a,practice:o,step:i,setting:s}=e.dataset;if(n&&be[n](),a&&te(a),o&&(r.reviewOnly=!1,St(R(r.stats)[Number(o)].deal,!0)),i){let c=e.parentElement.querySelector("input");c.value=String((Number(c.value)||0)+Number(i))}if(s){let c=s;r.settings[c]=!r.settings[c],e.setAttribute("aria-checked",String(r.settings[c])),C()}});p.addEventListener("submit",t=>{t.preventDefault();let e=t.target,n=new FormData(e);if(e.id==="filters"){let a=n.getAll("filter");if(!a.length){H(".error").textContent="Select at least one hand type.";return}r.filters=a,r.reviewOnly=!1,J()}if(e.id==="custom")try{let a=Lt(String(n.get("player")),String(n.get("dealer")));r.reviewOnly=!1,St(a)}catch(a){H(".error").textContent=a.message}if(e.id==="shoe-form"&&_t(Number(n.get("decks"))),e.id==="count-form"){let a=r.shoe,o=j(a);a.check={running:Number(n.get("running")),trueCount:Number(n.get("trueCount"))};let i=a.check.running===o.running,s=a.check.trueCount===o.trueCount;r.countStats.checks++,i&&r.countStats.running++,s&&r.countStats.trueCount++,r.countFeedback=!0,C(),ae(),Ct(i&&s)}});var re=()=>!!(r.correction||r.countFeedback);p.addEventListener("cancel",t=>{t.preventDefault(),re()||M()});p.addEventListener("click",t=>{if(t.target!==p||re())return;let e=p.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&M()});document.addEventListener("keydown",t=>{if(t.ctrlKey||t.altKey||t.metaKey||t.repeat)return;let e=t.key.toUpperCase();if(p.open){p.dataset.kind==="chart"&&e==="C"&&M();return}D||(Object.hasOwn(g,e)&&te(e),e==="C"&&oe(),e===" "&&x(r).finished&&!(t.target instanceof HTMLButtonElement)&&(t.preventDefault(),ot()))});K.addEventListener("change",()=>{p.dataset.kind==="chart"&&K.matches&&M(),at=K.matches&&Ut.matches,N()});document.addEventListener("visibilitychange",Mt);N(!0);r.correction?Xt():r.countFeedback&&ae();function $t(t){xt=t,H("#offline-status").textContent=t}location.protocol!=="file:"&&("serviceWorker"in navigator?navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(()=>navigator.serviceWorker.ready).then(()=>$t("Offline ready")).catch(()=>$t("Online only")):$t("Online only"));})();
