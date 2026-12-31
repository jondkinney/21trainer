"use strict";(()=>{var R=["2","3","4","5","6","7","8","9","10","J","Q","K","A"],J=["spades","hearts","diamonds","clubs"],_={hard:"Hard hands",soft:"Soft hands",pairs:"Pairs"},v={H:"Hit",S:"Stand",D:"Double",P:"Split"};function g({rank:t}){return t==="A"?11:Number(t)||10}function $(t,e=!0){let n=t.reduce((s,r)=>s+g(r),0),a=t.filter(s=>s.rank==="A").length;for(;n>21&&a;)n-=10,a--;let o=e&&t.length===2&&g(t[0])===g(t[1]),i=o?"pairs":a?"soft":"hard";return{total:n,soft:a>0,category:i,value:o?g(t[0]):n}}function rt({category:t,value:e}){return t==="pairs"?"Pair of "+(e===11?"aces":e+"s"):(t==="hard"?"Hard ":"Soft ")+e}function wt(t,e,n=!0,a=6){let o=t.value,i=l=>({action:"H",reason:l}),s=l=>({action:"S",reason:l}),r=l=>({action:"P",reason:l});function d(l){return n?{action:"D",reason:l}:t.category==="soft"&&o>=18?s("Doubling is unavailable. Keep your strong soft total."):i("Doubling is unavailable. Draw another card to improve your hand.")}if(t.category==="pairs"){if(a===1){if(o===7&&e===10)return s("Two of the four sevens are already in your hand, so there are fewer ways to draw to 21. In single deck, keep this 14 against a ten.");if(o===9&&e===11)return r("The dealer has ruled out blackjack. With one deck and doubling after a split, playing two nines has a slight edge over keeping 18 here.");if(o===4&&e===4||o===3&&e===8)return r("Splitting gives you two chances to start a hand you can double. That tips this close single-deck decision toward splitting.")}if(o===11)return r("Each ace can start a strong hand with just one more card.");if(o===10)return s("Keep 20 together. Very few hands can beat it.");if(o===9)return e===7?s("Keep 18 against a 7. You already beat a likely dealer total of 17."):e>=10?s("Keep 18 against this strong upcard. A split puts both hands at risk."):r("Split nines against 2 through 6, 8 or 9. Two chances to make 19 are worth more here than keeping 18.");if(o===8)return r("Break up a hard 16 into two hands starting at 8. Each can become 18 with a ten-value card.");if(o===5)return e<10?d("Together your fives make 10. A ten-value draw makes 20, so double the strong hand instead of starting two weak ones."):i("Your fives make a strong starting total of 10. Hit to improve it without putting a second stake up against a ten or ace.");let l=o===4?a===1?4:5:2,u=7;return o===4&&(u=6),o===6&&a>2&&(u=6),(o===7&&a<=2||o===3&&a===1)&&(u=8),e>=l&&e<=u?r(o<5?`Split ${o}s against ${l} through ${u}. You get two chances to build a hand you can double.`:`Splitting breaks up a weak ${o*2}. Against ${l} through ${u}, two hands starting at ${o} are worth more.`):i(o<5?`You can safely draw to ${o*2}. Splitting would put a second stake on another low card against this upcard.`:`The dealer has a strong upcard. Hit to improve your ${o*2} without risking another stake on a second hand.`)}if(t.category==="soft"){if(o>=19)return o===19&&e===6?d("A 6 puts the dealer at risk of busting. Your ace makes the draw safe, and a ten-value card would still leave you with 19."):s("A soft 19 or higher is strong enough to keep here.");if(o===18)return e>=9?i("Against 9, 10 or ace, soft 18 needs help. The ace protects you from busting."):a===1&&e===2?s("In single deck, keep soft 18 against a 2."):e<=6?d("The dealer is vulnerable and your ace gives you a safe draw."):s("A ten under that upcard would give the dealer 17 or 18. Keep your 18 rather than risk turning it into a weaker hard hand.");let l=o>=15||o===14&&a<=2||a===1,u=o===17?a===1?2:3:l?4:5;return e>=u&&e<=6?d(`The ace gives you flexibility. Double soft ${o} against ${u} through 6.`):i("The ace can drop to 1, so one more card cannot bust this soft hand.")}return o>=17?s("On hard 17 or higher, the risk of busting outweighs the chance of improving."):o>=12?e>=(o===12?4:2)&&e<=6?s(`A ten would bust your ${o}. The dealer has to draw on 16 or less, so let them take that risk with this weak upcard.`):i(`Standing on ${o} only wins if the dealer busts. That happens too rarely against this upcard, so take a chance to improve.`):a===1&&o===8&&(e===5||e===6)?d("With a single deck, double hard 8 against 5 and 6."):a<=2&&o===9&&e===2?d("With one or two decks, double hard 9 against 2 through 6."):o===11||o===10&&e<=9||o===9&&e>=3&&e<=6?d(`One card cannot bust your ${o}, and a ten would make ${o+10}. You have enough of an advantage to double here.`):i("You cannot bust on the next card. Improve your total without doubling.")}var Et=4;function Y(t){return t.splitsLeft??(t.afterSplit?0:Et)}function L(t){return t[Math.floor(Math.random()*t.length)]}function E(t=L(R)){return{rank:t,suit:L(J)}}function Pt(t){let e;if(t==="pairs"){let n=L(R);e=[E(n),E(n)]}else if(t==="soft")e=[E("A"),E(L(R.slice(0,8)))];else{let n=E(L(R.slice(0,-1))),a=R.filter(o=>o!=="A"&&g({...n,rank:o})!==g(n));e=[n,E(L(a))]}return e[0].suit===e[1].suit&&(e[1].suit=L(J.filter(n=>n!==e[0].suit))),{cards:e,up:E(),afterSplit:!1}}function ae(t,e){let n=i=>{let s=i.trim().toUpperCase().split(/[,\s]+/);if(!s.every(r=>R.includes(r)))throw Error("Enter ranks from 2 to 10, J, Q, K or A.");return s},a=n(t).map(i=>E(i)),o=n(e);if(o.length>2)throw Error("Enter the dealer upcard and an optional hole card.");if(a.length<2||$(a).total>=21&&!Q(a))throw Error("Choose at least two player cards with a total below 21, or a natural blackjack.");return{cards:a,up:E(o[0]),hole:o[1]?E(o[1]):void 0,afterSplit:!1}}function Rt(t){let e=t.dealer.concat(...t.hands),n=[];for(let a of R)for(let o of J){let i=e.filter(s=>s.rank===a&&s.suit===o).length;for(let s=i;s<t.decks;s++)n.push({rank:a,suit:o})}return L(n)}function X(t,e=!1,n){let a={dealer:[t.up],decks:t.decks??6,bets:[10],hands:[t.cards.slice()],index:0,afterSplit:t.afterSplit,splitsLeft:Y(t),mistakes:0,decisions:0,last:null,finished:!1,review:e,lastCorrect:!1};if(n)return a.dealer.push(n),a.finished=Q(a.dealer)||$(t.cards).total===21,a;let o=Rt(a);for(;g(o)+g(t.up)===21;)o=Rt(a);return a.dealer.push(o),Q(t.cards)&&!t.afterSplit&&(a.finished=!0),a}function U(t){return{cards:t.hands[t.index].slice(),up:t.dealer[0],decks:t.decks,afterSplit:t.afterSplit,splitsLeft:Y(t)}}function x(t){return $(t.cards,Y(t)>0)}function tt(t){return wt(x(t),g(t.up),t.cards.length===2,t.decks)}function it(t,e){if(t.finished)return!1;let n=U(t);return e==="P"?x(n).category==="pairs":n.afterSplit&&n.cards[0].rank==="A"?e==="S":e!=="D"||n.cards.length===2}function Ie(t){let e=t.hands[t.index];return t.afterSplit&&e[0].rank==="A"?e[1].rank==="A"&&Y(t)>0:$(e).total<21}function oe(t,e,n=Rt,a=e){if(!it(t,e))throw Error("Unavailable action");t.lastCorrect=tt(U(t)).action===a,t.lastCorrect||t.mistakes++,t.decisions++,t.last=e;let o=t.hands[t.index];if(e==="P"){let i=t.index;t.splitsLeft=Y(t)-1,t.afterSplit=!0,t.bets.splice(i,0,t.bets[i]),t.hands.splice(i,1,[o[0]],[o[1]]),t.hands[i].push(n(t)),t.hands[i+1].push(n(t))}else e==="D"&&(t.bets[t.index]*=2),(e==="H"||e==="D")&&o.push(n(t)),e!=="H"&&t.index++;for(;t.index<t.hands.length&&!Ie(t);)t.index++;if(!(t.index<t.hands.length)&&(t.finished=!0,t.index=t.hands.length-1,!t.hands.every(i=>$(i).total>21)))for(;;){let{total:i,soft:s}=$(t.dealer);if(i>17||i===17&&!s)break;t.dealer.push(n(t))}}function Q(t){return t.length===2&&$(t).total===21}function et(t){if(!t.finished)return[];let e=$(t.dealer).total;return t.hands.map((n,a)=>{let o=t.bets[a],i=$(n).total,s=!t.afterSplit&&Q(n);return Q(t.dealer)?s?0:-o:s?o*1.5:i>21?-o:e>21||i>e?o:i===e?0:-o})}function kt(){return{right:0,wrong:0,streak:0,best:0,matchups:{},recent:[]}}function vt(t){let{category:e,value:n}=x(t);return[e,n,g(t.up),tt(t).action,t.cards.length===2?"opening":"draw"].join("-")}function se(t,e,n){let a=tt(e).action,o=t.matchups[vt(e)]??={deal:e,right:0,wrong:0,run:0,due:null,last:0},i=t.right+t.wrong+1;o.last=i,a===n?(t.right++,t.best=Math.max(t.best,++t.streak),o.right++,o.due!==null&&(o.run++,o.due=o.run===3?null:i+(o.run===1?6:14))):(t.wrong++,t.streak=0,o.deal=e,o.wrong++,o.run=0,o.due=i+2);let s={deal:e,choice:n,best:a};return t.recent.unshift(s),t.recent.length=Math.min(t.recent.length,40),s}function V(t){return Object.values(t.matchups).filter(e=>e.due!==null).sort((e,n)=>e.due-n.due||e.last-n.last)}function re(t,e,n,a){let o=V(t),i=n?o:o.filter(d=>d.due<=t.right+t.wrong&&e.includes(x(d.deal).category)),s=d=>!a||vt(d)!==vt(a),r=i.find(d=>s(d.deal))??(n?i[0]:void 0);if(r)return{deal:r.deal,review:!0};for(let d=0;d<40;d++){let l=Pt(L(e));if(s(l)&&t.matchups[vt(l)]?.due==null)return{deal:l,review:!1}}return{deal:Pt(L(e)),review:!1}}var ie="21trainer:v1",jt=1e3,ce={auto:!1,sound:!0,alwaysShowTotals:!1,highlightPlay:!1,showDecksLeft:!0};function Fe(){return{settings:{...ce},filters:["hard","soft","pairs"],reviewOnly:!1,mode:"practice",practice:X({cards:[{rank:"8",suit:"spades"},{rank:"8",suit:"hearts"}],up:{rank:"6",suit:"diamonds"},afterSplit:!1}),shoe:null,stats:kt(),countStats:{checks:0,running:0,trueCount:0},net:0,previousShoesNet:0,correction:null,countFeedback:!1}}function le(t){return jt+t.net+t.previousShoesNet+(t.shoe?.net??0)}function k(t){return t.mode==="count"?t.shoe.round:t.practice}function de(){document.getElementById("warning").hidden=!1}function ue(){try{let t=localStorage.getItem(ie);if(t){let e=JSON.parse(t);if(e.practice?.hands?.length&&e.stats?.matchups&&e.filters?.length&&(e.mode==="practice"||e.shoe?.round)){let{totals:n,...a}=e.settings??{};return{previousShoesNet:0,...e,settings:{...ce,...a}}}}}catch{de()}return Fe()}function ct(t){try{localStorage.setItem(ie,JSON.stringify(t))}catch{de()}}var dt=t=>Math.max(22,t*13);function Bt(t){let e=Array.from({length:t*4-1},(n,a)=>(a+1)*13);return t===1&&e.splice(1,0,dt(1)),e}function he(t,e=dt(t)){if(!Number.isInteger(t)||t<1||t>6)throw Error("Choose 1 to 6 decks");if(!Bt(t).includes(e))throw Error("Choose a cut within the shoe");let n=[];for(let a=0;a<t;a++)for(let o of J)for(let i of R)n.push({rank:i,suit:o});for(let a=n.length-1;a>0;a--){let o=Math.floor(Math.random()*(a+1));[n[a],n[o]]=[n[o],n[a]]}return{decks:t,cutCards:e,remaining:n,round:Zt(n,t),check:null,net:0}}function Zt(t,e){let[n,a,o,i]=t.splice(0,4);return X({cards:[n,o],up:a,afterSplit:!1,decks:e},!1,i)}function ut(t){let e=t.remaining.length,n=t.cutCards??dt(t.decks),a=Math.max(0,e-n);return{left:e,beforeCut:a,behindCut:e-a}}function I(t){if(!ut(t).beforeCut)return!0;let e=t.remaining;if(e.length<6)return!0;let n=g(e[0]),a=n===g(e[2]),i=a&&(n===g(e[4])||n===g(e[5]))?Et+1:a?2:1;return e.reduce((r,d)=>r+(d.rank==="A"?1:g(d)),0)<=i*30+26}function lt(t){let e=g(t);return e<=6?1:e<=9?0:-1}function F(t){let e=t.round.finished?0:lt(t.round.dealer[1]),n=-t.remaining.reduce((s,r)=>s+lt(r),0)-e||0,a=t.remaining.length/52,o=n/a,i=Math.sign(o)*Math.round(Math.abs(o))||0;return{running:n,trueCount:i,left:a,exact:o}}function $t(t,e){let n=k(e),a=Y(n),o=n.afterSplit&&n.hands[n.index][0].rank==="A",i={auto:e.settings.auto?"Turn off automatic deals and wait for Next hand after every round.":"Automatically deal the next hand after a perfect round. Mistakes always pause for review.",review:e.reviewOnly?"Return to your selected hand types. Your review progress is saved.":"Practice only the hands you missed. Get a matchup right three times in a row to clear it.","review-all":"Practice all missed matchups, including ones outside your current filters.",filter:"Choose hard hands, soft hands, pairs or a mix for your next deals.",custom:"Set your own cards and the dealer\u2019s upcard to practice a specific decision.",skip:"Deal a different hand. Choices already graded stay in your stats.",practice:"Train basic strategy with a mix of fresh hands and spaced reviews.",count:e.shoe?"Resume your saved shoe and keep counting.":"Practice running and true counts in a shuffled shoe of 1 to 6 decks.",chart:e.settings.highlightPlay?"Show or hide the strategy chart. The marked square shows the recommended play.":"Look up your hand on the chart. Reveal a player hand to highlight its recommended play.",peek:"Show or hide this hand\u2019s total and chart hint for this decision.",stats:"See right and wrong decisions, review hands, streaks and count accuracy.",sound:e.settings.sound?"Mute the feedback tones.":"Play a tone after each answer.",settings:"Change hand totals, chart hints, sounds and automatic dealing, or read the guide.",offline:"Check offline availability and learn how to install the app on your Home Screen.","check-update":"Check for a new version or reload a downloaded update. Your hand and progress are saved.",reload:"Reload 21 Trainer with the downloaded update. Your hand and progress are saved.",guide:"Learn the rules, how to read the chart and how coaching works. Tap or swipe the guide to dismiss it.",payout:"See how a 10-chip stake pays 15 chips in profit on a natural blackjack.",shoe:"Choose the decks and cut card. A new shoe resets the count and keeps your bankroll.",bet:"See each hand\u2019s bet and your practice bankroll. Splits and doubles increase the total bet.","shoe-info":"Inspect the shoe and see how many cards remain before and behind the yellow cut card.","count-help":"Learn Hi-Lo card values and how to calculate the true count.","show-count":"Reveal the current running count and true count without recording an answer.",quiz:"Test both counts before the next deal. Each answer is scored separately.",next:e.mode==="count"&&e.shoe&&I(e.shoe)?"Shuffle with the same deck count and cut card. Your bankroll carries over.":"Deal the next round.",ack:"Apply the recommended move to these cards. Your first answer stays in your stats.",original:"Play out your original move and keep receiving coaching on later decisions.",reset:"Review what will be erased before resetting your stats.",H:o?"A split ace gets one draw. You can stand or split the aces again.":"Take one more card. Going over 21 busts this hand.",S:"Keep your total and finish this hand. Any other hands still get their turns.",D:o?"You can\u2019t double on a split ace.":"Double the stake and take exactly one last card. Only available on two cards.",P:a===0?"No splits left this round. Play this hand by its total.":"Separate two equal-value cards into two hands. Each split adds a 10-chip stake. "+(a===1?"One split left.":a+" splits left.")};for(let s of t.querySelectorAll("button")){let r=s.dataset.practice?"Replay this missed matchup with the same cards and rules.":s.dataset.hand==="dealer"?"Show or hide the value of the dealer\u2019s face-up cards. The hidden card stays hidden.":s.matches('button.deck[data-do="peek"]')?"Show or hide the active hand\u2019s total and chart hint without drawing a card.":i[s.dataset.move??s.dataset.do??""];r&&s.setAttribute("aria-description",r)}}function pe(){let t=document.createElement("div");t.id="control-tip",t.className="tooltip",t.setAttribute("role","tooltip");let e=null,n=0,a=null,o=null,i=!1,s=l=>l.target.closest?.("[aria-description]");function r(){clearTimeout(n),e?.removeAttribute("aria-describedby"),t.remove(),e=null,a=null}function d(l){if(!l.isConnected)return;e=l,t.textContent=l.getAttribute("aria-description");let u=l.closest("dialog")||document.body;u.append(t),l.setAttribute("aria-describedby",t.id);let b=(l.closest(".player,.house")??l).getBoundingClientRect(),y=u===document.body?{left:0,right:innerWidth}:u.getBoundingClientRect(),H=(b.left+b.right)/2,f=Math.max(y.left+10,Math.min(H-t.offsetWidth/2,y.right-t.offsetWidth-10)),j=b.top>t.offsetHeight+18;t.classList.toggle("above",j),t.style.left=f+"px",t.style.top=(j?b.top-t.offsetHeight-9:b.bottom+9)+"px",t.style.setProperty("--tip-x",H-f+"px")}return document.addEventListener("pointerover",l=>{if(l.pointerType!=="mouse")return;let u=s(l);!u||u.contains(l.relatedTarget)||(r(),n=window.setTimeout(()=>d(u),400))}),document.addEventListener("pointerout",l=>{if(l.pointerType!=="mouse")return;let u=s(l);u&&!u.contains(l.relatedTarget)&&(clearTimeout(n),n=window.setTimeout(r,150))}),t.onpointerenter=()=>clearTimeout(n),t.onpointerleave=r,document.addEventListener("pointerdown",l=>{i=!1,o=null,r();let u=s(l);!u||!l.isPrimary||l.pointerType==="mouse"||(a={id:l.pointerId,x:l.clientX,y:l.clientY},n=window.setTimeout(()=>{o=u,d(u)},460))}),document.addEventListener("pointermove",l=>{a?.id===l.pointerId&&Math.hypot(l.clientX-a.x,l.clientY-a.y)>10&&r()}),document.addEventListener("pointerup",()=>{a&&clearTimeout(n),a=null}),document.addEventListener("pointercancel",r),document.addEventListener("contextmenu",l=>{s(l)&&(a||o)&&l.preventDefault()}),document.addEventListener("click",l=>{o&&o===s(l)?(o=null,l.preventDefault(),l.stopImmediatePropagation()):r()},!0),document.addEventListener("keydown",l=>{i=l.key==="Tab",o=null,l.key==="Escape"&&e&&(l.preventDefault(),l.stopImmediatePropagation()),r()},!0),document.addEventListener("focusin",l=>{let u=s(l);i&&u&&l.target===u&&d(u)}),document.addEventListener("focusout",l=>{l.target===e&&i&&r()}),window.addEventListener("scroll",r,!0),window.addEventListener("resize",r),r}var Ot=(t,e)=>Array.from({length:t},(n,a)=>`<g transform="rotate(${a*360/t})">${e}</g>`).join(""),Ke={spades:"M0 -10C-3 -5 -10 -2 -10 3A5.4 5.4 0 0 0 -1 6Q-1 9 -4 10H4Q1 9 1 6A5.4 5.4 0 0 0 10 3C10 -2 3 -5 0 -10Z",clubs:"M-3 -1A5.4 5.4 0 1 1 3 -1A5.2 5.2 0 1 1 1 6Q1 9 4 10H-4Q-1 9 -1 6A5.2 5.2 0 1 1 -3 -1Z",diamonds:"M0 -11Q4 -4 9 0Q4 4 0 11Q-4 4 -9 0Q-4 -4 0 -11Z",hearts:"M0 -5C-4 -13 -14 -7 -9 1Q-7 4 0 11Q7 4 9 1C14 -7 4 -13 0 -5Z"},fe=`<svg width="0" height="0" style="position:absolute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${Object.entries(Ke).map(([t,e])=>`<path id="${t}" d="${e}"/>`).join("")}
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
          ${Ot(32,'<path d="M-3 -28L0 -33 3 -28 0 -23Z"/>')}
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
    <linearGradient id="shoe-shade" x2="0" y2="1">
      <stop stop-color="#544733" stop-opacity=".04"/><stop offset="1" stop-color="#30291c" stop-opacity=".38"/>
    </linearGradient>
    <linearGradient id="paper-light" x2="0" y2="1">
      <stop stop-color="#6a5b46" stop-opacity=".24"/><stop offset=".28" stop-color="#fff" stop-opacity=".5"/>
      <stop offset="1" stop-color="#fff7dd" stop-opacity=".1"/>
    </linearGradient>
    <linearGradient id="roller">
      <stop stop-color="#4d5c64"/><stop offset=".3" stop-color="#edf5f7"/><stop offset=".48" stop-color="#aab8c1"/>
      <stop offset=".86" stop-color="#435159"/><stop offset="1" stop-color="#151e24"/>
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
        ${Ot(8,'<path d="M-6 -36.4Q0 -37.5 6 -36.4L4 -25H-4Z" fill="#eee4ce"/>')}
      </g>
      <path d="M-37 0H37V6A37 28.1 0 0 1 -37 6Z" fill="url(#rim)"/>
      <g transform="scale(1 .76)">
        <circle r="37" fill="currentColor" stroke="#0003"/>
        ${Ot(8,'<path d="M-6 -36.4Q0 -37.5 6 -36.4L4 -25H-4Z" fill="#fff3d8"/><path d="M-11 -33L-8 -26M11 -33L8 -26" fill="none" opacity=".65" stroke="#fff3d8" stroke-width="1.6"/>')}
        <circle r="25" stroke="#ffefcb" stroke-width="1.6" fill="none"/>
        <circle r="22" stroke="#ffefcb" stroke-dasharray="2 2" fill="none"/>
        <circle r="19" fill="#ffefcb"/>
        <circle r="16" fill="none" stroke="currentColor"/>
      </g>
    </g>
  </defs>
</svg>`;function nt(t){let{left:e,beforeCut:n}=ut(t);return qt(t.decks,e,n)}var Yt=5;function qt(t,e,n){let o=e*44/52,i=n*44/52,s=t*44+27,r=1.12,d="scale(1 .8)",l=`matrix(1 ${-r} 0 .8 120 0)`,u=`matrix(1 ${-r} 1 0 0 0)`,b=D=>`translate(${D} ${-D*r})`,y=Yt*Math.PI/180,H=Math.cos(y)+r*Math.sin(y),f=r*Math.cos(y)-Math.sin(y),j=170+(s+8)*H,B=-5-(s+8)*f,Z=182-B;return`<svg class="shoe-art" viewBox="-38 ${B} ${j} ${Z}" style="--shoe-ratio:${j/Z}" aria-hidden="true">
  <g transform="rotate(${Yt})">
    <g transform="${b(s)}">
      <rect transform="${d}" x="-3" y="-6" width="129" height="180" rx="6" fill="#0b1519" stroke="#729497" stroke-width="3"/>
    </g>
    <g transform="${l}">
      <rect x="-6" y="1" width="${s+10}" height="179" rx="5" fill="#122024" stroke="#334349" stroke-width="3"/>
      <rect x="0" y="0" width="${o}" height="168" fill="url(#card-edges)"/>
      <rect width="${o}" height="168" fill="url(#shoe-shade)"/>
      <path d="M${o} 0h19l7 158h-26Z" fill="url(#shoe-base)" stroke="#0b171e" stroke-width="2"/>
      <circle cx="${o+9}" cy="22" r="5" fill="#a9babe" stroke="#374447" stroke-width="3"/>
    </g>
    <g transform="${u}">
      <rect x="-4" y="-7" width="${s+10}" height="127" rx="6" fill="#34444c" stroke="#819397" stroke-width="2.6"/>
      <rect width="${s}" height="120" rx="4" fill="#111c22"/>
      <path d="M1 11H${s}M1 109H${s}" stroke="#516067" stroke-width="4"/>
      <path d="M1 24H${s}M1 96H${s}" stroke="#081318" stroke-width="7"/>
      <rect width="${o}" height="120" fill="url(#card-edges)"/>
      <rect width="${o}" height="120" fill="url(#paper-light)"/>
      <rect x="${o}" y="1" width="20" height="118" rx="3" fill="#263237" stroke="#0b1619" stroke-width="2"/>
      <rect x="${o+3}" y="13" width="15" height="94" rx="6" fill="url(#roller)" stroke="#0e2229" stroke-width="1.4"/>
    </g>
    <g transform="${l}">
      <path d="M-3 6Q-3 0 3 0H${s}v165H-3Z" fill="url(#shoe-glass)" stroke="#d9ffff" stroke-opacity=".58" stroke-width="2"/>
      <path d="M1 9H${s-2}M${s-4} 6v146" fill="none" stroke="#e9ffff" stroke-width="3" stroke-opacity=".36"/>
    </g>
    <g transform="${b(i)}" stroke-linejoin="round">
      <path d="M-4 ${4*r}h120v136l8 ${-8*r}v-136H4Z" fill="#ffbd10" stroke="#a15c05" stroke-width="1.5"/>
      <path d="M-3 ${3*r}h120l6 ${-6*r}H3Z" fill="#ffdb43"/>
      <path d="M-1.5 ${1.5*r}h120v136" fill="none" stroke="#ffec89" stroke-width="2"/>
    </g>
    <g transform="${l}">
      <rect x="-4" y="166" width="${s+11}" height="38" rx="5" fill="url(#shoe-base)" stroke="#050d10" stroke-width="2.8"/>
      <path d="M-3 170H${s+3}M-3 194H${s+3}" stroke="#aebdc2" opacity=".45" stroke-width="2.3"/>
      ${Array.from({length:t*2+1},(D,O)=>`<path d="M${O*44/2} 171v${O%2?8:17}" stroke="#ffe9ae" stroke-width="${O%2?2:3.7}"/>`).join("")}
    </g>
    <g transform="${d}">
      <rect x="-6" y="-5" width="132" height="164" rx="9" fill="#212b31" stroke="#b1c2c4" stroke-width="2.4"/>
      <rect width="120" height="168" rx="7" fill="${n?"#fffdf7":"#ffbf18"}"/>
      ${n?'<use href="#reverse"/>':""}
      <path d="M-6 33Q-6 26 2 26H11Q18 26 18 33V100C18 157 102 157 102 100V33Q102 26 109 26H126V158H-6Z"
        fill="url(#shoe-base)" stroke="#9eaeb4" stroke-width="3"/>
      <path d="M-4 38V158M116 33V158" stroke="#8d9ba0" stroke-width="3" opacity=".55"/>
    </g>
    <g transform="${b(-11)}">
      <g transform="${d}">
        <path d="M-7 159Q-8 158 -6 155L3 143H138l-11 16Z" fill="#455665" stroke="#09151c" stroke-width="2" stroke-linejoin="round"/>
        <rect x="-8" y="158" width="136" height="36" rx="5" fill="url(#shoe-base)" stroke="#060f13" stroke-width="3"/>
        <rect x="-2" y="163" width="124" height="12" rx="4" fill="#040b0d"/>
        <rect x="2" y="166" width="116" height="5" rx="2" fill="#fff4d2"/>
      </g>
    </g>
  </g>
  </svg>`}function Ge(t,e,n,a){let o=a===5?"#c82d41":a===25?"#118459":"#222932",i=-(n-1)*8;return`<g transform="translate(${t} ${e})" color="${o}">
    <ellipse rx="41" ry="31" cy="9" fill="#0005"/>
    ${Array.from({length:n},(s,r)=>`<use href="#chip" y="${-r*8}"/>`).join("")}
    <text transform="translate(0 ${i}) scale(1 .84)" text-anchor="middle" y="${a===5?11:8}"
      font-size="${a===5?32:a===25?23:17}" font-weight="900" letter-spacing="-1" fill="currentColor">${a}</text>
  </g>`}function ge(t){let e=[100,25,5].map(n=>{let a=Math.floor(t/n);return t%=n,{value:n,count:a}}).filter(n=>n.count);if(e.length===1&&e[0].count>1){let n=Math.floor(e[0].count/2);e[0].count-=n,e.push({value:e[0].value,count:n})}return`<svg class="chips" aria-hidden="true" viewBox="0 -6 148 112">
    ${e.map(({value:n,count:a},o)=>Ge(e.length===1?74:42+o*64,50+o*15,a,n)).join("")}
  </svg>`}var me=`<svg class="print" viewBox="0 0 1000 118" aria-hidden="true">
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
</svg>`;function K(t,e,n,a=1){return`<use href="#${t}" transform="translate(${e} ${n}) rotate(${n>84?180:0}) scale(${a})"/>`}function ze(t){let{rank:e,suit:n}=t;if(e==="A")return K(n,60,84,2.7);if(["J","Q","K"].includes(e))return We(t);let a=Number(e);if(a<4)return[36,...a===3?[84]:[],132].map(s=>K(n,60,s,1.28)).join("");let o=a<6?[33,135]:a<9?[33,84,135]:[30,66,102,138],i=a===5||a===9?[84]:a===7?[58]:a===8||a===10?[57,111]:[];return o.map(s=>K(n,40,s,1.14)+K(n,80,s,1.14)).join("")+i.map(s=>K(n,60,s,1.1)).join("")}function We({rank:t,suit:e}){let o=`<g stroke="#202330" stroke-width="1.8" stroke-linejoin="round">
    <path d="M25 80L54 55 78 67 95 88V95H25Z" fill="currentColor"/>
    <path d="M35 64Q36 45 44 32L75 34 80 70Q69 80 35 64" fill="${t==="Q"?"#e3b347":"#24364d"}"/>
    <path d="M53 34L52 46 47 53 52 54 54 64 64 65 64 71 76 63 69 54 69 36Z" fill="#ffeaca"/>
    <path d="M54 43L62 45M54 48H58M53 58H58" fill="none"/>
    ${t==="K"?'<path d="M51 55L63 59 69 48 68 66 54 74Z" fill="#253248"/>':""}
    ${t==="J"?'<path d="M37 36Q38 9 81 22L75 32Z" fill="currentColor"/><path d="M55 31Q63 12 81 13Q71 25 55 31" fill="#dfae44"/>':'<path d="M42 38L35 16 49 24 59 12 67 24 80 16 74 38Z" fill="#e3b347"/><path d="M39 30H76M59 19L62 25 59 29 56 25Z" fill="currentColor"/>'}
    <path d="M25 84L80 62 94 77 54 95Z" fill="#e4b04d"/>
    <path d="M31 88L81 67" stroke="#24364d" stroke-width="6" stroke-dasharray="4 3"/>
    <g stroke="none">${K(e,36,51,.82)}</g>
  </g>`;return`<rect x="25" y="11" width="70" height="146" rx="3" stroke="#1d2731" stroke-width="1.6" fill="#fff3d7"/>
    ${o}<g transform="rotate(180 60 84)">${o}</g>`}function Nt(t){if(!t)return'<svg class="card" viewBox="0 0 120 168" role="img" aria-label="Face down"><use href="#reverse"/></svg>';let e=["hearts","diamonds"].includes(t.suit),n=`<text transform="translate(15 27) scale(${t.rank==="10"?".72":".94"} 1)" text-anchor="middle"
      font-size="27" font-weight="720" letter-spacing="-1">${t.rank}</text>${K(t.suit,15,40,.72)}`;return`<svg class="card${e?" red":""}" viewBox="0 0 120 168" fill="currentColor" role="img" aria-label="${t.rank} of ${t.suit}">
    ${n}<g transform="rotate(180 60 84)">${n}</g>${ze(t)}</svg>`}function Qt(t){return t===2?1.86:1+Math.min(.69*(t-1),2.2)}function Ut(t){let e=t.length,n=Qt(e),a=(n-1)/Math.max(e-1,1);return`<div class="fan" style="--span:${n}">
    ${t.map((o,i)=>{let s=i-(e-1)/2;return`<div class="slot" style="left:${i*a*100/n}%;transform:translateY(${e>2?Math.abs(s)*2:0}%) rotate(${s*2*Yt/Math.max(e-1,1)}deg)">${Nt(o)}</div>`}).join("")}
  </div>`}var Je={play:'<rect x="8" y="4" width="12" height="16" rx="2" transform="rotate(12 14 12)"/><path d="M10 5L6 4a2 2 0 0 0-2 2L2 17q0 2 3 2l4 1M14 9l-2 3 2 3 2-3Z"/>',count:'<path d="M5 3v18M10 3v18M15 3v18M20 3v18M2 17L22 7"/>',grid:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 10v10M15 10v10"/>',stats:'<path d="M5 20v-7M12 20V4M19 20V9" stroke-width="3"/>',volume:'<path d="M11 4L5 9H2v6h3l6 5ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',mute:'<path d="M11 4L5 9H2v6h3l6 5ZM16 9l6 6m0-6-6 6"/>',settings:'<path d="M10 2h4l.7 2.6 2 1.2 2.6-.7 2 3.5-1.9 2v2.8l1.9 2-2 3.5-2.6-.7-2 1.2L14 22h-4l-.7-2.6-2-1.2-2.6.7-2-3.5 1.9-2v-2.8l-1.9-2 2-3.5 2.6.7 2-1.2Z"/><circle cx="12" cy="12" r="3.4"/>',cards:'<path d="M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',coins:'<ellipse cx="12" cy="6" rx="9" ry="3.5"/><path d="M3 6v12c0 4.7 18 4.7 18 0V6M3 10c0 4.7 18 4.7 18 0M3 14c0 4.7 18 4.7 18 0"/>',down:'<path d="M6 9l6 6 6-6"/>',refresh:'<path d="M3 11a9 9 0 1 1 3 8M3 5v6h6"/>',clock:'<path d="M3 11a9 9 0 1 1 3 8M3 5v6h6M12 7v6l3 2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',flame:'<path d="M12 22c-7 0-10-7-6-13 0 0 0 3 2 4-1-5 5-7 4-11 5 4 6 7 5 10 1 0 2-2 2-2 4 8-2 12-7 12Z"/><path d="M12 22q-5-1 0-8 6 7 0 8Z"/>',check:'<path d="M4 12l5 5L20 6"/>',cross:'<path d="M6 6l12 12M6 18L18 6"/>',close:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6m-6 0 6-6"/>',plus:'<path d="M12 4v16M4 12h16" stroke-width="2.6"/>',hit:'<path d="M7.5 13.5V3.8a1.8 1.8 0 0 1 3.6 0v7-2a1.7 1.7 0 0 1 3.4 0v2.8-1.3a1.7 1.7 0 0 1 3.4 0v2.3-1a1.6 1.6 0 0 1 3.2 0V15a7 7 0 0 1-7 7h-1.8a7 7 0 0 1-5.6-2.8l-3.6-4.8a1.85 1.85 0 0 1 2.7-2.5l1.7 1.6Z"/>',hand:'<g transform="translate(.8 3) scale(.84) rotate(-18 12 12)" stroke-width="2.1"><path d="M7 12V5a1.7 1.7 0 0 1 3.4 0v5-7a1.7 1.7 0 0 1 3.4 0v7-5a1.7 1.7 0 0 1 3.4 0v6-3a1.7 1.7 0 0 1 3.4 0v6a8 8 0 0 1-14 5L2 12q-.3-3.5 2.8-2L7 13Z"/></g><path d="M16.2 5.6q2 1 2.6 3.1M17.6 2.1q4 2 5 6.1M1.5 17.6q.8 2.3 3.2 3.3" stroke-width="1.55"/>',double:'<path d="M22 4h-2L14 2q-1.4-.4-3 0L6 3.5l-3.2 4a1.6 1.6 0 0 0 2.6 2l2.9-2.8 3.2-1M15 6.7 11 8a1.7 1.7 0 0 0 .5 3.4l5.3-.4c2.5 0 3-1.6 5.2-1.6"/><path d="M2.8 10.6q0-1.3 6.4-1.2m-6.4 1.2v2.7c0 2.4 11 2.4 11 0v-1.8M2.8 18.6v1.6c0 2.5 11 2.5 11 0v-1.6c0-2.2-11-2.2-11 0Z" stroke-width="1.7"/>',split:'<path d="M7 14.3 4.2 4.4a1.8 1.8 0 0 1 3.4-1.2l3.6 8 3.4-8a1.8 1.8 0 0 1 3.4 1.2l-2.8 7.2a1.8 1.8 0 0 1 2.6 1.6v1.5-1.1a1.7 1.7 0 0 1 3.4 0V15c0 4-3 7-7 7h-3.4c-2 0-3.5-.7-4.8-2.4l-3.6-4.9a1.8 1.8 0 0 1 2.7-2.4L7 14.3Z"/>',skip:'<path d="M5 5v14l11-7ZM19 5v14"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',minus:'<path d="M4 12h16"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2l-2 2v.5M12 17v.1"/>',edit:'<path d="M4 16 16 4l4 4L8 20l-5 1ZM14 6l4 4"/>',book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',checkCircle:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',shuffle:'<path d="M3 6h3q3 0 5 4m2 4q2 4 5 4h3M18 3l3 3-3 3M3 18h3q3 0 6-6t6-6h3m-3 9 3 3-3 3"/>',eye:'<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',cloud:'<path d="M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9M9 16l2 2 4-5"/>'};function h(t){return`<svg class="icon i-${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Je[t]}</svg>`}var be=`<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
  <rect x="4" y="6" width="21" height="29" rx="3.5" transform="rotate(-16 14 20)" fill="#cf9e57"/>
  <g transform="rotate(12 24 20)">
    <rect x="13" y="4" width="22" height="31" rx="4" stroke="#0d1111" stroke-width="2" fill="#ffdf99"/>
    <use href="#spades" transform="translate(24 19) scale(.7)" fill="#111914"/>
  </g>
</svg>`;var S=t=>t>0?"+"+t:String(t),Vt=(t,e)=>e?Math.round(t/e*100)+"%":"\u2014",ve=Object.keys(v),ke=Object.keys(_),$e={H:"hit",S:"hand",D:"double",P:"split"},St=t=>t+(t===1?" deck":" decks"),xt=t=>le(t).toLocaleString("en-US"),xe=t=>t.bets.reduce((e,n)=>e+n,0),ye=t=>`${rt(x(t))} vs ${t.up.rank}`,we=t=>[St(t.decks??6),t.afterSplit?"After split":"",t.cards.length>2?"After hit":""].filter(Boolean).join(" \xB7 ");function Se(t,e,n,a){let o=(i,s,r,d)=>`<button data-do="${i}" class="nav-button ${d?"selected":""}" aria-pressed="${d}">${h(r)}${s}</button>`;return`<div class="bar">
    <button class="brand" data-do="home">${be}<span>21 Trainer</span></button>
    <nav aria-label="Main">
      ${o("practice","Practice","play",!e&&t.mode==="practice")}
      ${o("count","Counting","count",!e&&t.mode==="count")}
      ${o("chart","Chart","grid",n&&!e)}
      ${o("stats","Stats","stats",e)}
    </nav>
    <div class="utility">
      <button class="availability" data-do="offline"><span class="dot"></span><span id="offline-status">${a}</span></button>
      <button class="availability" data-do="reload" aria-label="Update ready, tap to reload">${h("refresh")}<span>Update ready</span></button>
      <button class="icon-button" data-do="sound" aria-label="${t.settings.sound?"Mute sounds":"Enable sounds"}">${h(t.settings.sound?"volume":"mute")}</button>
      <button class="icon-button" data-do="settings" aria-label="Settings">${h("settings")}</button>
    </div>
  </div>`}function _e(t){let{stats:e,filters:n,reviewOnly:a,shoe:o}=t,i=`<span><button class="bank" data-do="bet" aria-label="Bankroll, ${xt(t)} chips">${h("coins")}<span class="long">Bankroll</span><b>${xt(t)}</b></button></span>`;if(t.mode==="count"&&o){let d=t.settings.showDecksLeft?`<b>${F(o).left.toFixed(2)}</b> left`:"View shoe";return`<button class="pill" data-do="shoe">${h("cards")}${St(o.decks)}${h("down")}</button>
      <button class="plain" data-do="count-help">${h("help")} Hi-Lo</button>
      <div class="metrics"><span><button class="shoe-level" data-do="shoe-info">${nt(o)}${d}${h("down")}</button></span>
        ${i}</div>`}let s=V(e).length,r=n.length===3?"All hands":n.length===1?_[n[0]]:"2 types";return`<button class="pill" data-do="filter">${h("cards")}${r}${h("down")}</button>
    <button class="plain review ${a?"on":""}" data-do="review" aria-label="${a?"End review":"Review mistakes"}" aria-pressed="${a}">
      ${h(a?"cross":"refresh")}<span>${a?"End review":"Review"}<span class="long">${a?"":" mistakes"}</span></span>${s?`<small>${s}</small>`:""}
    </button>
    <div class="metrics">
      <span aria-description="Accuracy is the percentage of strategy decisions you got right on your first try.">${h("target")}<span class="long">Accuracy</span><b>${Vt(e.right,e.right+e.wrong)}</b></span>
      <span aria-description="Your streak counts consecutive correct decisions. A mistake starts it over.">${h("flame")}<span class="long">Streak</span><b>${e.streak}</b></span>
      <span class="long" aria-description="Correct strategy decisions out of all attempts. Count checks are scored separately.">${h("checkCircle")}Correct <b>${e.right}<i> / </i>${e.right+e.wrong}</b></span>
      ${i}
    </div>`}function Xe(t){let e=t.length<=4?t.length:Math.ceil(t.length/2);return`<div class="mini-fan ${t.length>4?"two-rows":""}" style="--items:${e}">${t.map(n=>`<span class="mini-card ${["hearts","diamonds"].includes(n.suit)?"red":""}" role="img" aria-label="${n.rank} of ${n.suit}">${n.rank}<svg viewBox="-11 -11 22 22" aria-hidden="true"><use href="#${n.suit}" fill="currentColor"/></svg></span>`).join("")}</div>`}function tn(t,e,n){let a=k(t),o=t.settings.alwaysShowTotals,i=t.mode==="count"?t.shoe:null,s=a.finished,r=s?a.dealer:[a.dealer[0],void 0],d=a.hands.length,l=d>1,u=d>2;function b(w,A=!1){let N=w==="dealer"?"dealer":l?"hand "+w:"hand";return`data-do="peek" data-hand="${w}" aria-label="${e.has(w)?"Hide":"Show"} ${N} total${A?" using deck":""}"`}function y(w,A,N){let st=o||e.has(w)?`<b>${N}</b>`:`<span class="peek-icon">${h("eye")}</span>`,yt=o?st:`<button class="peek" ${b(w)}>${st}</button>`;return`<div class="hand-label">${A}${yt}</div>`}let H=i?nt(i):Nt(),f=i?"deck shoe-stack":"deck",j=!o&&!s?`<button class="${f}" ${b(String(a.index+1),!0)}>${H}</button>`:i?`<button class="${f}" data-do="shoe-info" aria-label="Inspect shoe">${H}</button>`:`<div class="deck" aria-hidden="true">${H}</div>`,B=Y(a),Z=s?$(a.dealer).total:g(a.dealer[0])===11?"A":g(a.dealer[0]),D=et(a),O=xe(a),mt=a.hands.map((w,A)=>{let N=$(w,B>0),st=!a.finished&&a.index===A,yt=u?`<span class="hand-number">${A+1}</span>`:l?`Hand ${A+1}`:"Your hand";return s&&(yt=!a.afterSplit&&Q(w)?"Blackjack":N.total>21?"Bust":D[A]>0?"Win":D[A]<0?"Loss":"Push"),`<div class="player ${st?"turn":""}" role="group" aria-label="Hand ${A+1} of ${d}${st?", your turn":""}">
      ${Ut(w)}${u?Xe(w):""}${y(String(A+1),yt,(N.soft&&N.total<21&&!s?"Soft ":"")+N.total)}
    </div>`}).join(""),ot=a.review&&!a.decisions?"Review":!a.finished&&a.last?a.lastCorrect?"Correct":v[a.last]:"",bt=B===0?"Split limit":`${B} split${B===1?"":"s"} left`;return`<section class="felt ${n?"dealing":""} ${u?"crowded":""}" style="--dealer-span:${Qt(r.length)}" data-hands="${d}" aria-label="Blackjack table">
    <div class="rail"></div><div class="rail inner"></div>
    ${me}${j}
    <button class="wager" data-do="bet" aria-label="Total bet, ${O} chips">${ge(O)}<span>Bet <b>${O}</b></span></button>
    ${!s&&a.afterSplit?`<div class="tag">${h("split")}${bt}</div>`:ot?`<div class="tag">${h(ot==="Review"?"refresh":a.lastCorrect?"check":$e[a.last])}${ot}${a.review&&a.decks!==6?" \xB7 "+St(a.decks):""}</div>`:""}
    <div class="house">
      ${y("dealer","Dealer",Z)}
      ${Ut(r)}
    </div>
    <button class="pays" data-do="payout" aria-label="How blackjack pays 3 to 2">Pays 3 to 2 ${h("help")}</button>
    <div class="players ${l?"multiple":""}" style="--hands:${d}">${mt}</div>
  </section>`}function en(t,e){if(!t.finished)return`<div class="actions">${ve.map(r=>`<button data-move="${r}" class="move ${r}" ${it(t,r)?"":"disabled"} aria-label="${v[r]}">${h($e[r])}${v[r]}<kbd>${r}</kbd></button>`).join("")}</div>`;let n=t.mistakes===0,a=et(t).reduce((r,d)=>r+d,0),o=e&&!e.check,i=t.decisions?n?"Perfect play":t.mistakes===1?"1 mistake":t.mistakes+" mistakes":Q(t.dealer)?"Dealer blackjack":"Blackjack!",s=a===15?"10 stake + 15 profit = 25":a===0?"Even":S(a)+" chips";return`<div class="end">
    <div class="result ${n?"good":"bad"}">${h(n?"checkCircle":"close")}<div><b>${i}</b><small>${s}</small></div></div>
    <button class="primary" data-do="${o?"quiz":"next"}">${o?"Check counts":e&&I(e)?"New shoe":"Next hand"} ${h("next")}</button>
  </div>`}function Ce(t,e,n,a){let o=k(t),i=t.mode==="count"?t.shoe:null;return`<div class="layout ${e?"side":""}">
    ${e?`<aside class="reference" aria-label="Strategy chart">${It(t,a,"side")}</aside>`:""}
    <div class="game">
      <div class="toolbar">${_e(t)}</div>
      ${tn(t,a,n)}
      ${en(o,i)}
      <div class="below">
      ${i?`<button data-do="show-count">${h("eye")} See count</button><button data-do="shoe">${h("shuffle")} New shoe</button>`:`<button role="switch" aria-checked="${t.settings.auto}" data-do="auto"><span class="switch"></span>Auto replay</button>
         <button data-do="custom">${h("edit")} Custom hand</button>
         <button data-do="skip">${h("skip")} Skip<span class="long"> hand</span></button>`}
      </div>
    </div>
  </div>`}function Me(t){let e=k(t),n=et(e);return`<div class="tiles two">
    <div><span>Total bet</span><b>${xe(e)}</b></div>
    <div><span>Bankroll</span><b>${xt(t)}</b></div>
    </div>
    <div class="pay-example">${e.bets.map((a,o)=>`
      <div>Hand ${o+1} \xB7 ${a} chips<b>${e.finished?S(n[o]):a===20?"Doubled":"In play"}</b></div>`).join("")}
    </div>
    <p>Each hand starts at 10 practice chips. A split adds another 10. Doubling adds 10 to that hand.</p>
    <p>Your bankroll starts at ${jt.toLocaleString("en-US")} chips. It changes when a round finishes and carries across Practice and Counting, including new shoes.</p>`}function Ae(t){let{left:e,beforeCut:n,behindCut:a}=ut(t),o=t.round.finished&&I(t),i=n?o?"The shoe will shuffle early to leave enough cards for a full round.":"The yellow card marks the cut. Each long notch measures one deck.":"The yellow cut card has reached the front. This is the last round.";return`<div class="shoe-picture">${nt(t)}</div>
    <p>${i}</p>
    <div class="pay-example">
      <div>Before the cut <b>${n} ${n===1?"card":"cards"}</b></div>
      <div>Behind the cut <b>${a} cards</b></div>
      <div>Undealt <b>${e} cards \xB7 ${F(t).left.toFixed(2)} decks</b></div>
    </div>
    <p>Use all ${e} undealt cards for the true count, including the cards behind the cut. The running count resets at the shuffle.</p>`}function It(t,e,n){let a=k(t),o=[...e].filter(f=>f!=="dealer").at(-1),i=o?Number(o)-1:a.index,s=U({...a,index:i}),r=x(s),d=r.total<21&&(o!==void 0||t.settings.highlightPlay&&!a.finished),l=s.cards.length>2&&(!a.finished||d),u=[2,3,4,5,6,7,8,9,10,11],b={hard:[["4\u20137",4,7],["8",8],["9",9],["10",10],["11",11],["12",12],["13\u201316",13,16],["17+",17,21]],soft:[["A,2",13],["A,3",14],["A,4",15],["A,5",16],["A,6",17],["A,7",18],["A,8",19],["A,9+",20,21]],pairs:u.map(f=>[f===11?"A,A":f+","+f,f])},y=f=>{let j=`<tr><th>${f==="pairs"?"Pairs":f==="hard"?"Hard":"Soft"}</th>${u.map(Z=>`<th>${Z===11?"A":Z}</th>`).join("")}</tr>`,B=b[f].map(([Z,D,O])=>{let mt=d&&r.category===f&&r.value>=D&&r.value<=(O??D),ot=!l||(d?!mt:f==="pairs");return`<tr><th scope="row">${Z}</th>${u.map(bt=>{let w=wt({category:f,value:D},bt,ot,a.decks).action;return`<td class="${w}${mt&&bt===g(s.up)?" cell":""}" title="${v[w]}">${w}</td>`}).join("")}</tr>`}).join("");return j+B},H=d&&a.hands.length>1?`Hand ${i+1} \xB7 `:"";return`<div class="reference-head"><h2 id="${n==="side"?"ref-title":"dialog-title"}" ${n==="tap"?'tabindex="-1" autofocus':""}>Strategy chart</h2>
    <button class="plain" data-do="guide">${h("book")} Guide</button>
    <button class="icon-button" data-do="${n==="side"?"chart":"close"}" aria-label="Close chart">${h("cross")}</button></div>
    <div class="legend">${ve.map(f=>`<span><b class="${f}">${f}</b> ${v[f]}</span>`).join("")}</div>
    <table class="chart" aria-label="Basic strategy by dealer upcard">${ke.map(y).join("")}</table>
    <p class="chart-foot">${H}${St(a.decks)} \xB7 ${l?`<span class="chart-note">${d?"Current row adjusted after a hit":"Hard and soft rows adjusted after a hit"}</span>`:"Dealer hits soft 17 \xB7 Double after split"}</p>`}function Le(t){let e=t.stats,n=t.countStats,a=V(e),o=(s,r,d="")=>`<div><span>${s}</span><b class="${d}">${r}</b></div>`,i=(s,r,d)=>`<div class="stat-row"><b>${s}</b><span class="good">${r} right</span><span class="bad">${d} wrong</span><strong>${Vt(r,r+d)}</strong></div>`;return`<div class="stats">
    <div class="line"><h1>Practice stats</h1><button data-do="home" class="plain">Back to table ${h("next")}</button></div>
    <div class="tiles">${o("Accuracy",Vt(e.right,e.right+e.wrong))}${o("Right",e.right,"good")}${o("Wrong",e.wrong,"bad")}${o("Best streak",e.best)}</div>
    <div class="line"><h2>Review mistakes</h2>${a.length?'<button class="accent" data-do="review-all">Review all</button>':""}</div>
    <p>${a.length?"Get each matchup right three times to clear it. Tap any hand to practice it.":"No hands waiting for review. Missed decisions come back automatically."}</p>
    ${a.length?`<div class="panel">${a.map(({deal:s,run:r,right:d,wrong:l},u)=>`
      <button class="review-row" data-practice="${u}"><span>${ye(s)}<small>${we(s)} \xB7 ${d} right \xB7 ${l} wrong</small></span><span>${r}/3 ${h("next")}</span></button>`).join("")}</div>`:""}
    <h2>By hand type</h2><div class="panel">${ke.map(s=>{let r=Object.values(e.matchups).filter(d=>s===x(d.deal).category);return i(_[s],r.reduce((d,l)=>d+l.right,0),r.reduce((d,l)=>d+l.wrong,0))}).join("")}</div>
    <h2>Count checks</h2><div class="panel">${i("Running",n.running,n.checks-n.running)}${i("True",n.trueCount,n.checks-n.trueCount)}</div>
    <h2>Bankroll \xB7 ${xt(t)} chips</h2>
    <p>Practice ${S(t.net)} \xB7 Counting ${S(t.previousShoesNet+(t.shoe?.net??0))} \xB7 Current shoe ${S(t.shoe?.net??0)}</p>
    <h2>Recent decisions</h2>
    ${e.recent.length?`<div class="panel">${e.recent.map(({deal:s,choice:r,best:d})=>`<div class="history"><span>${ye(s)}<small>${we(s)}</small></span><span class="${r===d?"good":"bad"}">${v[r]}${h(r===d?"checkCircle":"close")}</span><span>Best <b>${v[d]}</b></span></div>`).join("")}</div>`:"<p>Your last 40 decisions will appear here.</p>"}
    <button class="plain reset" data-do="reset">Reset stats</button>
  </div>`}function Ft(t){let{running:e,trueCount:n,left:a,exact:o}=F(t),{round:i,check:s}=t,r=[...i.hands.flat(),...i.dealer.slice(0,i.finished?void 0:1)],d=r.reduce((u,b)=>u+lt(b),0),l=(u,b,y)=>`<div><span>${u}</span>
    <b class="${y===void 0?"":y===b?"good":"bad"}">${S(b)}</b>
    ${y===void 0?"":`<small>You entered ${S(y)}</small>`}</div>`;return`<div class="tiles two">${l("Running count",e,s?.running)}${l("True count",n,s?.trueCount)}</div>
    <p>You started this round at <b>${S(e-d)}</b>. The visible cards add <b>${S(d)}</b>.</p>
    <div class="values">${r.map(u=>`<span>${u.rank} <b>${S(lt(u))}</b></span>`).join("")}</div>
    <p>${S(e)} \xF7 ${a.toFixed(3)} decks \u2248 ${o.toFixed(2)}. Rounded to the nearest whole count, that\u2019s <b>${S(n)}</b>.</p>`}var Ct=`
  <p>A blackjack is an ace and a ten-value card (10, J, Q or K) in your first two cards, before a split.</p>
  <p><b>3 to 2</b> means you earn 3 chips for every 2 you put down. This table starts each hand with 10 practice chips.</p>
  <div class="pay-example">
    <div>Starting stake <b>10</b></div>
    <div>Blackjack profit <b class="good">+15</b></div>
    <div>Total returned <b>25 chips</b></div>
  </div>
  <p>An ordinary win pays 1 to 1, so 10 earns 10. A 21 after a hit or split is an ordinary hand. A double puts 20 at stake. Splitting gives you two separate 10-chip hands.</p>
  <p>A loss costs the stake. A tie is a push, so you get it back. Two blackjacks push. Balances show your net gain or loss.</p>`,Mt=`
  <p>A shoe holds the shuffled decks for a series of rounds. Start each new shoe at zero. Add each exposed card once, including the dealer\u2019s second card when it turns over.</p>
  <p>Use <b>Cut off</b> to set how many cards sit behind the yellow divider. In a two-deck shoe, cutting off half a deck puts 26 cards behind the divider and leaves 78 in front. Cutting off one deck leaves 52 on each side.</p>
  <p>Read the stack from the front of the shoe. Each long notch marks a deck. The yellow cut card signals the last round. Tap the decks left above the table or <b>View shoe</b> for a closer look. Turn off <b>Show exact decks left</b> to practice estimating.</p>
  <p>Include cards behind the cut when estimating decks left. For example, a three-deck shoe starts with 156 cards. With 39 before the cut and 39 behind, you have 78 undealt cards, or 1.5 decks. A running count of +6 gives a true count of +4.</p>
  <div class="pay-example">
    <div>2, 3, 4, 5, 6 <b class="good">+1</b></div>
    <div>7, 8, 9 <b>0</b></div>
    <div>10, J, Q, K, A <b class="bad">\u22121</b></div>
  </div>
  <p><b>Running count</b> is the sum so far. Carry it into the next round. For example, 3, K, 8 and 5 add +1.</p>
  <p><b>True count</b> divides that sum by the decks remaining (cards left \xF7 52). With +6 and 1.5 decks left, enter +4. Round to the nearest integer, with half values away from zero. \u22122.5 becomes \u22123.</p>
  <p>Check both counts after each round. When the cut card comes out, finish the round and check your counts before shuffling. The trainer may shuffle early if a round could run out of cards. Each new shoe resets the count and keeps your bankroll.</p>`,Te=`
  <h3>Checking your total</h3>
  <p>Add the cards yourself, then tap any hand to check its total. Tap again to hide it. The deck checks your active hand. Tapping the dealer counts only face-up cards. Each new decision starts hidden, even after a hit or split. Tap a finished hand to check its final total.</p>
  <p>Revealing a player hand marks its play on the chart. After a split, the chart follows the last hand you revealed. Checking the dealer never gives away your play.</p>
  <p>In Settings, enable <b>Show totals</b> for automatic values or <b>Highlight recommended play</b> for automatic chart hints. You can use either one or both.</p>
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
  <details><summary>How 3 to 2 pays</summary>${Ct}</details>
  <details><summary>Keeping a Hi-Lo count</summary>${Mt}</details>
  <h3>Shortcuts</h3>
  <p>H to hit, S to stand, D to double, P to split. C toggles the chart. Space advances a completed hand.</p>`;var nn="e519423eab6d9141";function an(t){return new Promise((e,n)=>{let a=new MessageChannel,o=window.setTimeout(()=>i(),2e4);function i(r){clearTimeout(o),t.removeEventListener("statechange",s),a.port1.close(),r?e(r):n(new Error("Update did not finish"))}function s(){t.state==="redundant"&&i(),t.state==="activated"&&(t.removeEventListener("statechange",s),a.port1.onmessage=r=>i(r.data),t.postMessage("21trainer:version",[a.port2]))}t.addEventListener("statechange",s),s()})}function He(t,e){let n=navigator.serviceWorker,a,o,i=!1,s=0;async function r(u){await an(u)!==nn&&(i=!0,e("ready"))}async function d(){s=Date.now();try{a||(a=await n.register("./sw.js",{updateViaCache:"none"}),a.active&&t("Offline ready")),navigator.onLine&&!a.installing&&await a.update();let u=a.installing??a.waiting??a.active;if(!u)throw new Error("Missing worker");return await r(u),t("Offline ready"),navigator.onLine?"latest":"offline"}catch{return!n.controller&&!a?.active&&t("Online only"),navigator.onLine?"failed":"offline"}}async function l(u=!1){if(i)return;u&&e("checking"),o??=d().finally(()=>{o=void 0});let b=await o;u&&!i&&e(b)}return n.addEventListener("controllerchange",()=>{let u=n.controller;u&&(t("Offline ready"),r(u).catch(()=>{}))}),window.addEventListener("online",()=>{l()}),document.addEventListener("visibilitychange",()=>{!document.hidden&&Date.now()-s>=6e4&&l()}),window.setInterval(()=>{document.hidden||l()},30*6e4),l(),()=>l(!0)}var m=t=>document.querySelector(t),c=ue(),on=pe(),p=m("#modal"),De=m("#app");document.body.insertAdjacentHTML("afterbegin",fe);var at=matchMedia("(orientation: landscape) and (min-width: 800px) and (min-height: 500px)"),je=matchMedia("(max-width: 1050px), (pointer: coarse)"),At=at.matches&&je.matches,C=!1,q=new Set,Gt=0,Wt=location.protocol==="file:"?"Offline file":"Caching\u2026",Lt,Jt="idle",G;function _t(t){if(!c.settings.sound||!window.AudioContext)return;G??=new AudioContext,G.state==="suspended"&&G.resume();let e=G.createOscillator(),n=G.createGain();e.connect(n).connect(G.destination);let a=G.currentTime;e.frequency.setValueAtTime(t?620:255,a),e.frequency.setValueAtTime(t?820:190,a+.075),n.gain.setValueAtTime(.055,a),n.gain.exponentialRampToValueAtTime(.001,a+.24),e.start(a),e.stop(a+.25)}function Xt(){clearTimeout(Gt),!(p.open||C||document.hidden||c.mode==="count"||!c.settings.auto||!c.practice.finished||c.practice.mistakes||c.correction)&&(Gt=window.setTimeout(Tt,1600))}function gt(){let t=k(c),e=U(t),n=e.cards.map(o=>o.rank).join(", "),a=c.settings.alwaysShowTotals?` (${rt(x(e))})`:"";return`Your cards are ${n}${a} against ${e.up.rank}.`}function W(t=!1){on(),(t||C)&&q.clear();let e=at.matches&&At;m("#header").innerHTML=Se(c,C,e,Wt),De.innerHTML=C?Le(c):Ce(c,e,t,q),$t(m("#header"),c),$t(De,c),C&&(m("#live").textContent=""),t&&(m("#live").textContent=gt()),Xt()}function P(t=!1){ct(c),W(t)}function M(){p.close(),p.innerHTML="",p.removeAttribute("data-kind"),Xt()}function T(t,e,n="info",a=!1){clearTimeout(Gt),p.dataset.kind=n,p.innerHTML=t?`<div class="dialog-head"><h2 id="dialog-title">${t}</h2>
    ${a?"":`<button data-do="close" class="icon-button" aria-label="Close">${h("cross")}</button>`}</div>${e}`:e,$t(p,c),p.open||p.showModal(),p.scrollTop=0,a&&p.querySelector("button")?.focus({preventScroll:!0})}function z(t,e,n="info"){T(t,e+'<button class="primary fill" data-do="close">Got it</button>',n)}function Be(){let{deal:t,choice:e,best:n}=c.correction,a=k(c),o=a.hands.length>1?`Hand ${a.index+1} \xB7 `:"",i=n==="P"?"Play the split":n==="S"?"Stand instead":n==="D"?"Double instead":"Hit instead",r={H:"Draw one card. Below 21, you\u2019ll choose again.",S:a.index+1<a.hands.length?"Keep this total and move to the next hand.":"Keep this total and let the dealer play.",D:"Double your stake and take one last card.",P:t.cards[0].rank==="A"?"Take one card per ace.":"Play each new hand in turn."};T("Review this play",`
    <p class="eyebrow">${o}${rt(x(t))} against ${t.up.rank} \xB7 ${t.decks} ${t.decks===1?"deck":"decks"}</p>
    <div class="tiles two">
      <div><span>Your play</span><b class="bad">${h("close")}${v[e]}</b></div>
      <div><span>Best play</span><b class="good">${h("checkCircle")}${v[n]}</b></div>
    </div>
    <p class="explanation">${tt(t).reason}</p>
    <p class="fine">${h("refresh")} First answer saved for review.</p>
    <button data-do="ack" class="primary fill" autofocus>${i} ${h("next")}</button>
    <small class="consequence">${r[n]}</small>
    <button data-do="original" class="plain fill">Keep my ${v[e].toLowerCase()}</button>`,"correction",!0)}function pt(){C=!1,window.scrollTo(0,0)}function te(t,e=!1){c.mode="practice",c.practice=X(t,e,t.hole),c.practice.finished&&Dt(),p.open&&M(),pt(),P(!0)}function ft(){V(c.stats).length||(c.reviewOnly=!1);let{deal:t,review:e}=re(c.stats,c.filters,c.reviewOnly,U(c.practice));te(t,e)}function Dt(){let t=et(k(c)).reduce((e,n)=>e+n,0);c.mode==="count"?c.shoe.net+=t:c.net+=t}function Ze(t,e){let n=he(t,e);c.previousShoesNet+=c.shoe?.net??0,c.mode="count",c.shoe=n,Dt(),p.open&&M(),pt(),P(!0)}function Tt(){if(p.open||C)return;if(c.mode==="practice")return ft();let t=c.shoe;if(t.round.finished){if(!t.check)return qe();if(I(t))return Ze(t.decks,t.cutCards);t.round=Zt(t.remaining,t.decks),t.check=null,Dt(),P(!0)}}function Oe(t){let e=k(c);if(p.open||C||!it(e,t))return;let n=se(c.stats,U(e),t);t===n.best?(zt(t,t),m("#live").textContent=`Correct. ${v[t]}. ${e.finished?"Round over.":gt()}`):(c.correction=n,ct(c),Be()),_t(!c.correction)}function zt(t,e){let n=k(c);oe(n,t,c.mode==="count"?()=>c.shoe.remaining.shift():void 0,e),q.clear(),n.finished&&Dt(),c.correction&&(c.correction=null,M(),m("#live").textContent=n.finished?"Round over.":gt()),P()}function Ye(){let t=c.shoe?.decks??6;T("Counting practice",`
    <form id="shoe-form"><fieldset><legend>Decks in the shoe</legend>
      <div class="deck-choices">${[1,2,3,4,5,6].map(s=>`<label><input type="radio" name="decks" value="${s}" ${s===t?"checked":""}><span>${s}</span></label>`).join("")}</div>
    </fieldset>
    <label class="cut-choice">Cut off <select name="cutCards" aria-label="Cards behind the cut"></select></label>
    <div class="shoe-picture preview" id="cut-preview"></div>
    <p class="fine">${c.shoe?"A new shoe resets the count. Your bankroll carries over.":"Start at zero. Check your running and true counts after each round."}</p>
    <button type="submit" class="primary fill">${h("shuffle")} Start new shoe</button></form>
    ${ee()}
    <details><summary>Learn Hi-Lo counting</summary>${Mt}</details>
    <details><summary>How blackjack pays 3 to 2</summary>${Ct}</details>`);let e=m("#shoe-form"),n=m("#shoe-form select"),a=new Map;c.shoe?.cutCards&&a.set(t,c.shoe.cutCards);function o(){let s=Number(n.value),r=t*52;a.set(t,s),m("#cut-preview").innerHTML=`${qt(t,r,r-s)}
      <output aria-live="polite"><b>${r-s}</b> cards before the cut \xB7 ${Math.round((r-s)/r*100)}%</output>`}function i(){t=Number(new FormData(e).get("decks"));let s=a.get(t)??dt(t);n.replaceChildren(...Bt(t).map(r=>{let d=Math.floor(r/52),l=["","\xBC","\xBD","\xBE"][r%52/13],u=r%13?"":`${d||""}${l} ${r>52?"decks":"deck"} \xB7 `;return new Option(`${u}${r} cards`,String(r),!1,r===s)})),o()}e.onchange=s=>s.target===n?o():i(),i()}function qe(){let t=c.shoe,e=`${t.remaining.length} cards left \xB7 ${F(t).left.toFixed(3)} decks`,n=(a,o)=>`<div class="stepper"><label for="${a}">${o}</label>
    <button type="button" data-step="-1" aria-label="Decrease ${o}">${h("minus")}</button>
    <input type="text" inputmode="numeric" id="${a}" name="${a}" value="0" pattern="(\\+|-)?[0-9]+" required aria-label="${o}" autocomplete="off">
    <button type="button" data-step="1" aria-label="Increase ${o}">${h("plus")}</button></div>`;T("Check your counts",`
    <div class="shoe-picture compact">${nt(t)}</div>
    ${c.settings.showDecksLeft?`<p>${e}</p>`:`<details><summary>Check decks left</summary><p>${e}</p></details>`}
    <form id="count-form">${n("running","Running count")}${n("trueCount","True count")}
    <p class="fine">Round to the nearest whole number, away from zero on ties. Use \u2212 to go below zero.</p>
    <button class="primary fill" type="submit">Check answers</button></form>`,"quiz")}function Ne(){let t=c.shoe,e=F(t),n=t.check.running===e.running&&t.check.trueCount===e.trueCount;T(n?"Both counts correct":"Review your counts",Ft(t)+`<button data-do="ack-count" class="primary fill">${I(t)?"Finish shoe":"Continue"} ${h("next")}</button>`,"count-result",!0)}function ht(t,e,n){return`<button class="setting" data-setting="${t}" role="switch" aria-checked="${c.settings[t]}"><span>${e}<small>${n}</small></span><span class="switch"></span></button>`}function ee(){return ht("showDecksLeft","Show exact decks left","Turn off to estimate by sight in Counting and during count checks.")}var sn={idle:"",checking:"Checking for updates\u2026",latest:"You\u2019re up to date.",ready:"Update ready. Your hand and progress will carry over.",offline:"You\u2019re offline. Reconnect to check for updates.",failed:"Couldn\u2019t check for updates. Try again in a moment."};function Qe(t){Jt=t;let e=t==="ready";m("#header").toggleAttribute("data-update-ready",e);let n=p.querySelector('[data-do="check-update"]');n&&(n.disabled=t==="checking",n.querySelector("span").textContent=e?"Reload to update":"Check for updates",m("#update-message").textContent=sn[t])}function Re(){ct(c),!(!m("#warning").hidden&&!confirm("Storage is unavailable. Reload and lose unsaved progress?"))&&location.reload()}function rn(){T("Settings",`
    ${ht("alwaysShowTotals","Show totals","When off, tap any hand to check its total, or tap the deck for your active hand.")}
    ${ht("highlightPlay","Highlight recommended play","Mark every play automatically. When off, revealing a hand marks just that play on the chart.")}
    ${ee()}
    ${ht("sound","Sound effects","Play a tone after each decision.")}
    ${ht("auto","Auto replay","Deal again after a perfect Practice round.")}
    <button class="setting" data-do="guide">How to play ${h("book")}</button>
    <button class="setting" data-do="payout">Blackjack pays 3 to 2 ${h("help")}</button>
    ${Lt?`<button class="setting" data-do="check-update"><span>Check for updates</span>${h("refresh")}</button>
    <small id="update-message" role="status"></small>`:""}
    <button class="setting" data-do="offline">Offline and installation ${h("cloud")}</button>
    <p class="fine">Press and hold a table control to see what it does.</p>
    <p class="fine">American rules \xB7 Dealer hits soft 17 \xB7 10 practice chips per hand</p>`,"settings"),Qe(Jt)}function cn(){T("Practice hands",`<form id="filters">
    <p>Mix hand types or focus on one.</p>
    ${Object.entries(_).map(([t,e])=>`<label class="setting">${e}<input type="checkbox" name="filter" value="${t}" ${c.filters.includes(t)?"checked":""}></label>`).join("")}
    <p class="error" role="alert"></p><button type="submit" class="primary fill">Apply and deal</button></form>`)}function Ee(t=!0){if(!t&&c.reviewOnly)return c.reviewOnly=!1,ft();if(!V(c.stats).length)return z("Review mistakes","<p>No missed hands yet. Once you miss a play, it will return in Practice. You can also use this button to focus on missed hands until you get each one right three times.</p>");c.reviewOnly=!0,ft()}function Kt(t){if(t==="count"&&!c.shoe)return Ye();pt(),q.clear(),c.mode=t,P(),m("#live").textContent=gt()}function Ue(t=!1){at.matches?(C&&pt(),At=!At,W()):(C&&(pt(),W()),T("",It(c,q,t?"tap":"keyboard"),"chart"))}function ln(t){let e=t.target.closest("button"),n=e.dataset.hand;q.has(n)?q.delete(n):q.add(n),W();let a=m(`.peek[data-hand="${n}"]`),o=n==="dealer"?"Dealer":"Hand "+n;m("#live").textContent=`${o} total ${a.textContent||"hidden"}.`,t.detail||(e.classList.contains("deck")?m("button.deck"):a).focus({preventScroll:!0})}var dn={home:()=>Kt(c.mode),practice:()=>Kt("practice"),count:()=>Kt("count"),shoe:Ye,"shoe-info":()=>{let t=c.shoe;T(`${t.decks}-deck shoe`,Ae(t)+ee()+'<button class="primary fill" data-do="close">Back to table</button>')},stats:()=>{C=!0,W(),window.scrollTo(0,0)},chart:t=>Ue(t.detail>0),peek:ln,"check-update":()=>Jt==="ready"?Re():void Lt?.(),reload:Re,settings:rn,filter:cn,review:()=>Ee(!1),"review-all":()=>Ee(),sound:()=>{c.settings.sound=!c.settings.sound,P(),_t(!0)},auto:()=>{c.settings.auto=!c.settings.auto,P()},skip:ft,custom:()=>T("Custom hand",`
    <form id="custom"><p>Separate card ranks with commas. Use A, 2\u201310, J, Q or K.</p>
    <label>Your cards<input name="player" placeholder="A, 7" required autocapitalize="characters" maxlength="40" autocomplete="off"></label>
    <label>Dealer upcard<input name="dealer" placeholder="9" required autocapitalize="characters" maxlength="6" autocomplete="off"></label><small>Optionally add a second dealer card to set the hidden card.</small>
    <p role="alert" class="error"></p><button class="primary fill" type="submit">Deal hand</button></form>`),ack:()=>zt(c.correction.best,c.correction.choice),original:()=>zt(c.correction.choice,c.correction.choice),"ack-count":()=>{c.countFeedback=!1,M(),ct(c),Tt()},next:Tt,quiz:qe,close:M,guide:()=>z("How to play",Te,"guide"),"count-help":()=>z("Hi-Lo counting",Mt,"guide"),bet:()=>z("Bet and bankroll",Me(c)),payout:()=>z("Blackjack pays 3 to 2",Ct,"guide"),"show-count":()=>z("Current count",Ft(c.shoe)),offline:()=>z(Wt,`<p>Open this page in Safari. Tap Share, choose Add to Home Screen and enable Open as Web App.</p>
    <p>Launch from your Home Screen once while connected and wait for \u201COffline ready\u201D. Then you can play in airplane mode.</p>
    ${Lt?"<p>Updates download automatically. Tap \u201CUpdate ready\u201D to reload when it suits you, or use Check for updates in Settings.</p>":""}
    <p>Stats and cards stay in this browser\u2019s local storage. Removing website data clears them. Home Screen apps can have separate storage from Safari.</p>`),reset:()=>T("Reset stats?",'<p>Clear decisions, count scores and review hands, and return your bankroll to 1,000 chips? Your settings will stay the same.</p><button class="primary fill" data-do="clear">Reset stats</button>'),clear:()=>{c.stats=kt(),c.countStats={checks:0,running:0,trueCount:0},c.net=0,c.previousShoesNet=0,c.shoe&&(c.shoe.net=0),c.reviewOnly=!1,M(),P()}};document.addEventListener("click",t=>{let e=t.target.closest("button");if(!e||e.disabled)return;let{do:n,move:a,practice:o,step:i,setting:s}=e.dataset;if(n&&dn[n](t),a&&Oe(a),o&&(c.reviewOnly=!1,te(V(c.stats)[Number(o)].deal,!0)),i){let r=e.parentElement.querySelector("input");r.value=String((Number(r.value)||0)+Number(i))}if(s){let r=s;c.settings[r]=!c.settings[r],e.setAttribute("aria-checked",String(c.settings[r])),r==="alwaysShowTotals"&&(q.clear(),m("#live").textContent=gt()),P()}});p.addEventListener("submit",t=>{t.preventDefault();let e=t.target,n=new FormData(e);if(e.id==="filters"){let a=n.getAll("filter");if(!a.length){m(".error").textContent="Select at least one hand type.";return}c.filters=a,c.reviewOnly=!1,ft()}if(e.id==="custom")try{let a=ae(String(n.get("player")),String(n.get("dealer")));c.reviewOnly=!1,te(a)}catch(a){m(".error").textContent=a.message}if(e.id==="shoe-form"&&Ze(Number(n.get("decks")),Number(n.get("cutCards"))),e.id==="count-form"){let a=c.shoe,o=F(a);a.check={running:Number(n.get("running")),trueCount:Number(n.get("trueCount"))};let i=a.check.running===o.running,s=a.check.trueCount===o.trueCount;c.countStats.checks++,i&&c.countStats.running++,s&&c.countStats.trueCount++,c.countFeedback=!0,P(),Ne(),_t(i&&s)}});var Ve=()=>!!(c.correction||c.countFeedback),ne=()=>p.open&&(p.dataset.kind==="chart"||p.dataset.kind==="guide");p.addEventListener("cancel",t=>{t.preventDefault(),Ve()||M()});p.addEventListener("click",t=>{if(Ve())return;let e=t.target;if(ne()&&!e.closest("button, summary, a")&&!window.getSelection()?.toString()){M();return}if(e!==p)return;let n=p.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&M()});var Ht;p.addEventListener("touchstart",t=>{let e=t.touches[0];Ht=ne()&&t.touches.length===1?{x:e.clientX,y:e.clientY,top:p.scrollTop<=0,fits:p.scrollHeight<=p.clientHeight}:void 0},{passive:!0});p.addEventListener("touchcancel",()=>{Ht=void 0});p.addEventListener("touchend",t=>{let e=Ht;if(Ht=void 0,!e||!ne()||t.touches.length)return;let n=t.changedTouches[0],a=Math.abs(n.clientX-e.x),o=n.clientY-e.y,i=a>=56&&a>Math.abs(o)*1.2,s=Math.abs(o)>=64&&Math.abs(o)>a*1.2&&(o>0?e.top:e.fits);(i||s)&&(t.cancelable&&t.preventDefault(),M())},{passive:!1});document.addEventListener("keydown",t=>{if(t.ctrlKey||t.altKey||t.metaKey||t.repeat)return;let e=t.key.toUpperCase();if(p.open){p.dataset.kind==="chart"&&e==="C"&&M();return}C||(Object.hasOwn(v,e)&&Oe(e),e==="C"&&Ue(),e===" "&&k(c).finished&&!(t.target instanceof HTMLButtonElement)&&(t.preventDefault(),Tt()))});at.addEventListener("change",()=>{p.dataset.kind==="chart"&&at.matches&&M(),At=at.matches&&je.matches,W()});document.addEventListener("visibilitychange",Xt);W(!0);c.correction?Be():c.countFeedback&&Ne();function Pe(t){Wt=t,m("#offline-status").textContent=t}location.protocol!=="file:"&&("serviceWorker"in navigator?Lt=He(Pe,Qe):Pe("Online only"));})();
