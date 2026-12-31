"use strict";(()=>{var B=["2","3","4","5","6","7","8","9","10","J","Q","K","A"],ee=["spades","hearts","diamonds","clubs"],te={hard:"Hard hands",soft:"Soft hands",pairs:"Pairs"},$={H:"Hit",S:"Stand",D:"Double",P:"Split"};function b({rank:e}){return e==="A"?11:Number(e)||10}function ht(e,t){let n=e.rank==="A"?1:b(e),a=Array.from({length:11},(r,s)=>t*(s===10?16:4));a[n]--;function o(r,s,c=!1){if(r>21)return 1;if(s&&r<=11?r+10>17:r>=17)return 0;let u=0,l=0;for(let p=1;p<=10;p++){if(!a[p]||c&&(n===1&&p===10||n===10&&p===1))continue;let y=a[p]--;u+=y,l+=y*o(r+p,s||p===1),a[p]++}return l/u}return o(n,n===1,!0)}function x(e,t=!0){let n=e.reduce((s,c)=>s+b(c),0),a=e.filter(s=>s.rank==="A").length;for(;n>21&&a;)n-=10,a--;let o=t&&e.length===2&&b(e[0])===b(e[1]),r=o?"pairs":a?"soft":"hard";return{total:n,soft:a>0,category:r,value:o?b(e[0]):n}}function he({category:e,value:t}){return e==="pairs"?"Pair of "+(t===11?"aces":t+"s"):(e==="hard"?"Hard ":"Soft ")+t}function we(e,t,n=!0,a=6){let o=e.value,r=u=>({action:"H",reason:u}),s=u=>({action:"S",reason:u}),c=u=>({action:"P",reason:u});function d(u){return n?{action:"D",reason:u}:e.category==="soft"&&o>=18?s("Doubling is unavailable. Keep your strong soft total."):r("Doubling is unavailable. Draw another card to improve your hand.")}if(e.category==="pairs"){if(a===1){if(o===7&&t===10)return s("Two of the four sevens are already in your hand, so there are fewer ways to draw to 21. In single deck, keep this 14 against a ten.");if(o===9&&t===11)return c("The dealer has ruled out blackjack. With one deck and doubling after a split, playing two nines has a slight edge over keeping 18 here.");if(o===4&&t===4||o===3&&t===8)return c("Splitting gives you two chances to start a hand you can double. That tips this close single-deck decision toward splitting.")}if(o===11)return c("Each ace can start a strong hand with just one more card.");if(o===10)return s("Keep 20 together. Very few hands can beat it.");if(o===9)return t===7?s("Keep 18 against a 7. You already beat a likely dealer total of 17."):t>=10?s("Keep 18 against this strong upcard. A split puts both hands at risk."):c("Split nines against 2 through 6, 8 or 9. Two chances to make 19 are worth more here than keeping 18.");if(o===8)return c("Break up a hard 16 into two hands starting at 8. Each can become 18 with a ten-value card.");if(o===5)return t<10?d("Together your fives make 10. A ten-value draw makes 20, so double the strong hand instead of starting two weak ones."):r("Your fives make a strong starting total of 10. Hit to improve it without putting a second stake up against a ten or ace.");let u=o===4?a===1?4:5:2,l=7;return o===4&&(l=6),o===6&&a>2&&(l=6),(o===7&&a<=2||o===3&&a===1)&&(l=8),t>=u&&t<=l?c(o<5?`Split ${o}s against ${u} through ${l}. You get two chances to build a hand you can double.`:`Splitting breaks up a weak ${o*2}. Against ${u} through ${l}, two hands starting at ${o} are worth more.`):r(o<5?`You can safely draw to ${o*2}. Splitting would put a second stake on another low card against this upcard.`:`The dealer has a strong upcard. Hit to improve your ${o*2} without risking another stake on a second hand.`)}if(e.category==="soft"){if(o>=19)return o===19&&t===6?d("A 6 puts the dealer at risk of busting. Your ace makes the draw safe, and a ten-value card would still leave you with 19."):s("A soft 19 or higher is strong enough to keep here.");if(o===18)return t>=9?r("Against 9, 10 or ace, soft 18 needs help. The ace protects you from busting."):a===1&&t===2?s("In single deck, keep soft 18 against a 2."):t<=6?d("The dealer is vulnerable and your ace gives you a safe draw."):s("A ten under that upcard would give the dealer 17 or 18. Keep your 18 rather than risk turning it into a weaker hard hand.");let u=o>=15||o===14&&a<=2||a===1,l=o===17?a===1?2:3:u?4:5;return t>=l&&t<=6?d(`The ace gives you flexibility. Double soft ${o} against ${l} through 6.`):r("The ace can drop to 1, so one more card cannot bust this soft hand.")}return o>=17?s("On hard 17 or higher, the risk of busting outweighs the chance of improving."):o>=12?t>=(o===12?4:2)&&t<=6?s(`A ten would bust your ${o}. The dealer has to draw on 16 or less, so let them take that risk with this weak upcard.`):r(`Standing on ${o} only wins if the dealer busts. That happens too rarely against this upcard, so take a chance to improve.`):a===1&&o===8&&(t===5||t===6)?d("With a single deck, double hard 8 against 5 and 6."):a<=2&&o===9&&t===2?d("With one or two decks, double hard 9 against 2 through 6."):o===11||o===10&&t<=9||o===9&&t>=3&&t<=6?d(`One card cannot bust your ${o}, and a ten would make ${o+10}. You have enough of an advantage to double here.`):r("You cannot bust on the next card. Improve your total without doubling.")}var Be=4;function q(e){return e.splitsLeft??(e.afterSplit?0:Be)}function H(e){return e[Math.floor(Math.random()*e.length)]}function Z(e=H(B)){return{rank:e,suit:H(ee)}}function Ze(e){let t;if(e==="pairs"){let n=H(B);t=[Z(n),Z(n)]}else if(e==="soft")t=[Z("A"),Z(H(B.slice(0,8)))];else{let n=Z(H(B.slice(0,-1))),a=B.filter(o=>o!=="A"&&b({...n,rank:o})!==b(n));t=[n,Z(H(a))]}return t[0].suit===t[1].suit&&(t[1].suit=H(ee.filter(n=>n!==t[0].suit))),{cards:t,up:Z(),afterSplit:!1}}function pt(e,t){let n=r=>{let s=r.trim().toUpperCase().split(/[,\s]+/);if(!s.every(c=>B.includes(c)))throw Error("Enter ranks from 2 to 10, J, Q, K or A.");return s},a=n(e).map(r=>Z(r)),o=n(t);if(o.length>2)throw Error("Enter the dealer upcard and an optional hole card.");if(a.length<2||x(a).total>=21&&!Y(a))throw Error("Choose at least two player cards with a total below 21, or a natural blackjack.");return{cards:a,up:Z(o[0]),hole:o[1]?Z(o[1]):void 0,afterSplit:!1}}function ae(e){let t=e.dealer.concat(...e.hands),n=[];for(let a of B)for(let o of ee){let r=t.filter(s=>s.rank===a&&s.suit===o).length;for(let s=r;s<e.decks;s++)n.push({rank:a,suit:o})}return H(n)}function ne(e,t=!1,n,a=!1){let o={dealer:[e.up],decks:e.decks??6,bets:[10],hands:[e.cards.slice()],index:0,afterSplit:e.afterSplit,splitsLeft:q(e),mistakes:0,decisions:0,last:null,finished:!1,review:t,lastCorrect:!1},r=n??ae(o);for(;!n&&b(r)+b(e.up)===21;)r=ae(o);return o.dealer.push(r),(Y(o.dealer)||!e.afterSplit&&Y(e.cards))&&gt(o,a),o}function V(e){return{cards:e.hands[e.index].slice(),up:e.dealer[0],decks:e.decks,afterSplit:e.afterSplit,splitsLeft:q(e)}}function M(e){return x(e.cards,q(e)>0)}function oe(e){return we(M(e),b(e.up),e.cards.length===2,e.decks)}function pe(e,t){if(e.finished||e.dealerTurn)return!1;let n=V(e);return t==="P"?M(n).category==="pairs":n.afterSplit&&n.cards[0].rank==="A"?t==="S":t!=="D"||n.cards.length===2}function oa(e){let t=e.hands[e.index];return e.afterSplit&&t[0].rank==="A"?t[1].rank==="A"&&q(e)>0:x(t).total<21}function ft(e,t,n=ae,a=t,o=!1){if(!pe(e,t))throw Error("Unavailable action");e.lastCorrect=oe(V(e)).action===a,e.lastCorrect||e.mistakes++,e.decisions++,e.last=t;let r=e.hands[e.index];if(t==="P"){let s=e.index;e.splitsLeft=q(e)-1,e.afterSplit=!0,e.bets.splice(s,0,e.bets[s]),e.hands.splice(s,1,[r[0]],[r[1]]),e.hands[s].push(n(e)),e.hands[s+1].push(n(e))}else t==="D"&&(e.bets[e.index]*=2),(t==="H"||t==="D")&&r.push(n(e)),t!=="H"&&e.index++;for(;e.index<e.hands.length&&!oa(e);)e.index++;e.index<e.hands.length||(e.index=e.hands.length-1,gt(e,o,n))}function gt(e,t,n=ae){e.dealerTurn="flip",t||Ye(e,n)}function U(e){return e.finished||e.dealerTurn==="draw"}function Oe(e,t=ae){if(!e.dealerTurn)throw Error("Not the dealer\u2019s turn");e.dealerTurn==="draw"&&e.dealer.push(t(e));let{total:n,soft:a}=x(e.dealer);(n<17||n===17&&a)&&(e.afterSplit||!Y(e.hands[0]))&&e.hands.some(r=>x(r).total<=21)?e.dealerTurn="draw":(delete e.dealerTurn,e.finished=!0)}function Ye(e,t=ae){for(;e.dealerTurn;)Oe(e,t)}function Y(e){return e.length===2&&x(e).total===21}function se(e){if(!e.finished)return[];let t=x(e.dealer).total;return e.hands.map((n,a)=>{let o=e.bets[a],r=x(n).total,s=!e.afterSplit&&Y(n);return Y(e.dealer)?s?0:-o:s?o*1.5:r>21?-o:t>21||r>t?o:r===t?0:-o})}function $e(){return{right:0,wrong:0,streak:0,best:0,matchups:{},recent:[]}}function ke(e){let{category:t,value:n}=M(e);return[t,n,b(e.up),oe(e).action,e.cards.length===2?"opening":"draw"].join("-")}function mt(e,t,n){let a=oe(t).action,o=e.matchups[ke(t)]??={deal:t,right:0,wrong:0,run:0,due:null,last:0},r=e.right+e.wrong+1;o.last=r,a===n?(e.right++,e.best=Math.max(e.best,++e.streak),o.right++,o.due!==null&&(o.run++,o.due=o.run===3?null:r+(o.run===1?6:14))):(e.wrong++,e.streak=0,o.deal=t,o.wrong++,o.run=0,o.due=r+2);let s={deal:t,choice:n,best:a};return e.recent.unshift(s),e.recent.length=Math.min(e.recent.length,40),s}function I(e){return Object.values(e.matchups).filter(t=>t.due!==null).sort((t,n)=>t.due-n.due||t.last-n.last)}function bt(e,t,n,a){let o=I(e),r=n?o:o.filter(d=>d.due<=e.right+e.wrong&&t.includes(M(d.deal).category)),s=d=>!a||ke(d)!==ke(a),c=r.find(d=>s(d.deal))??(n?r[0]:void 0);if(c)return{deal:c.deal,review:!0};for(let d=0;d<40;d++){let u=Ze(H(t));if(s(u)&&e.matchups[ke(u)]?.due==null)return{deal:u,review:!1}}return{deal:Ze(H(t)),review:!1}}var yt="21trainer:v1",qe=1e3,vt={auto:!1,sound:!0,alwaysShowTotals:!1,showBustChance:!0,highlightPlay:!1,showDecksLeft:!0,pacedDealer:!1,dealerSeconds:2};function sa(){return{settings:{...vt},filters:["hard","soft","pairs"],reviewOnly:!1,mode:"practice",practice:ne({cards:[{rank:"8",suit:"spades"},{rank:"8",suit:"hearts"}],up:{rank:"6",suit:"diamonds"},afterSplit:!1}),shoe:null,stats:$e(),countStats:{checks:0,running:0,trueCount:0},net:0,previousShoesNet:0,correction:null,countFeedback:!1}}function wt(e){return qe+e.net+e.previousShoesNet+(e.shoe?.net??0)}function v(e){return e.mode==="count"?e.shoe.round:e.practice}function kt(){document.getElementById("warning").hidden=!1}function $t(){try{let e=localStorage.getItem(yt);if(e){let t=JSON.parse(e);if(t.practice?.hands?.length&&t.stats?.matchups&&t.filters?.length&&(t.mode==="practice"||t.shoe?.round)){let{totals:n,...a}=t.settings??{};return{previousShoesNet:0,...t,settings:{...vt,...a}}}}}catch{kt()}return sa()}function re(e){try{localStorage.setItem(yt,JSON.stringify(e))}catch{kt()}}var ge=e=>Math.max(22,e*13);function Ne(e){let t=Array.from({length:e*4-1},(n,a)=>(a+1)*13);return e===1&&t.splice(1,0,ge(1)),t}function xt(e,t=ge(e),n=!1){if(!Number.isInteger(e)||e<1||e>6)throw Error("Choose 1 to 6 decks");if(!Ne(e).includes(t))throw Error("Choose a cut within the shoe");let a=[];for(let o=0;o<e;o++)for(let r of ee)for(let s of B)a.push({rank:s,suit:r});for(let o=a.length-1;o>0;o--){let r=Math.floor(Math.random()*(o+1));[a[o],a[r]]=[a[r],a[o]]}return{decks:e,cutCards:t,remaining:a,round:Ve(a,e,n),check:null,net:0}}function Ve(e,t,n=!1){let[a,o,r,s]=e.splice(0,4);return ne({cards:[a,r],up:o,afterSplit:!1,decks:t},!1,s,n)}function me(e){let t=e.remaining.length,n=e.cutCards??ge(e.decks),a=Math.max(0,t-n);return{left:t,beforeCut:a,behindCut:t-a}}function Q(e){if(!me(e).beforeCut)return!0;let t=e.remaining;if(t.length<6)return!0;let n=b(t[0]),a=n===b(t[2]),r=a&&(n===b(t[4])||n===b(t[5]))?Be+1:a?2:1;return t.reduce((c,d)=>c+(d.rank==="A"?1:b(d)),0)<=r*30+26}function fe(e){let t=b(e);return t<=6?1:t<=9?0:-1}function F(e){let t=U(e.round)?0:fe(e.round.dealer[1]),n=-e.remaining.reduce((s,c)=>s+fe(c),0)-t||0,a=e.remaining.length/52,o=n/a,r=Math.sign(o)*Math.round(Math.abs(o))||0;return{running:n,trueCount:r,left:a,exact:o}}function xe(e,t){let n=v(t),a=q(n),o=n.afterSplit&&n.hands[n.index][0].rank==="A",r={auto:t.settings.auto?"Turn off automatic deals and wait for Next hand after every round.":"Automatically deal the next hand after a perfect round. Mistakes always pause for review.",review:t.reviewOnly?"Return to your selected hand types. Your review progress is saved.":"Practice only the hands you missed. Get a matchup right three times in a row to clear it.","review-all":"Practice all missed matchups, including ones outside your current filters.",filter:"Choose hard hands, soft hands, pairs or a mix for your next deals.",custom:"Set your own cards and the dealer\u2019s upcard to practice a specific decision.",skip:"Deal a different hand. Choices already graded stay in your stats.",practice:"Train basic strategy with a mix of fresh hands and spaced reviews.",count:t.shoe?"Resume your saved shoe and keep counting.":"Practice running and true counts in a shuffled shoe of 1 to 6 decks.",chart:t.settings.highlightPlay?"Show or hide the strategy chart. The marked square shows the recommended play.":"Look up your hand on the chart. Reveal a player hand to highlight its recommended play.",peek:"Show or hide this hand\u2019s total and chart hint for this decision.",stats:"See right and wrong decisions, review hands, streaks and count accuracy.",sound:t.settings.sound?"Mute the feedback tones.":"Play a tone after each answer.",settings:"Change hand totals, chart hints, sounds and automatic dealing, or read the guide.",offline:"Check offline availability and learn how to install the app on your Home Screen.","check-update":"Check for a new version or reload a downloaded update. Your hand and progress are saved.",reload:"Reload 21 Trainer with the downloaded update. Your hand and progress are saved.",guide:"Learn the rules, how to read the chart and how coaching works. Tap or swipe the guide to dismiss it.",payout:"See how a 10-chip stake pays 15 chips in profit on a natural blackjack.",shoe:"Choose the decks and cut card. A new shoe resets the count and keeps your bankroll.",bet:"See each hand\u2019s bet and your practice bankroll. Splits and doubles increase the total bet.","shoe-info":"Inspect the shoe and see how many cards remain before and behind the yellow cut card.","count-help":"Learn Hi-Lo card values and how to calculate the true count.","show-count":"Reveal the current running count and true count without recording an answer.","dealer-card":"Reveal one dealer card now and restart the timer for the next card.",quiz:"Test both counts before the next deal. Each answer is scored separately.",next:t.mode==="count"&&t.shoe&&Q(t.shoe)?"Shuffle with the same deck count and cut card. Your bankroll carries over.":"Deal the next round.",ack:"Apply the recommended move to these cards. Your first answer stays in your stats.",original:"Play out your original move and keep receiving coaching on later decisions.",reset:"Review what will be erased before resetting your stats.",H:o?"A split ace gets one draw. You can stand or split the aces again.":"Take one more card. Going over 21 busts this hand.",S:"Keep your total and finish this hand. Any other hands still get their turns.",D:o?"You can\u2019t double on a split ace.":"Double the stake and take exactly one last card. Only available on two cards.",P:a===0?"No splits left this round. Play this hand by its total.":"Separate two equal-value cards into two hands. Each split adds a 10-chip stake. "+(a===1?"One split left.":a+" splits left.")};for(let s of e.querySelectorAll("button")){let c=s.dataset.practice?"Replay this missed matchup with the same cards and rules.":s.dataset.hand==="dealer"?t.settings.showBustChance&&!U(n)?"Show or hide the upcard value and dealer bust chance. The estimate uses a fresh shoe, independent of the count.":"Show or hide the value of the dealer\u2019s face-up cards. The hidden card stays hidden.":s.matches('button.deck[data-do="peek"]')?"Show or hide the active hand\u2019s total and chart hint without drawing a card.":r[s.dataset.move??s.dataset.do??""];c&&s.setAttribute("aria-description",c)}}function St(){let e=document.createElement("div");e.id="control-tip",e.className="tooltip",e.setAttribute("role","tooltip");let t=null,n=null,a=0,o=null,r=null,s=!1,c=l=>l.target.closest?.("[aria-description]");function d(){clearTimeout(a),t?.removeAttribute("aria-describedby"),e.remove(),t=null,o=null}function u(l){if(!l.isConnected)return;t=l,e.textContent=l.getAttribute("aria-description");let p=l.closest("dialog")||document.body;p.append(e),l.setAttribute("aria-describedby",e.id);let y=(l.closest(".player,.house")??l).getBoundingClientRect(),j=p===document.body?{left:0,right:innerWidth}:p.getBoundingClientRect(),O=(y.left+y.right)/2,m=Math.max(j.left+10,Math.min(O-e.offsetWidth/2,j.right-e.offsetWidth-10)),C=y.top>e.offsetHeight+18;e.classList.toggle("above",C),e.style.left=m+"px",e.style.top=(C?y.top-e.offsetHeight-9:y.bottom+9)+"px",e.style.setProperty("--tip-x",O-m+"px")}return document.addEventListener("pointermove",l=>{if(l.pointerType!=="mouse"||l.buttons)return;let p=c(l);!p||p===n||(n=p,d(),a=window.setTimeout(()=>u(p),400))}),document.addEventListener("pointerout",l=>{if(l.pointerType!=="mouse")return;let p=c(l);p&&!p.contains(l.relatedTarget)&&(n=null,clearTimeout(a),a=window.setTimeout(d,150))}),e.onpointerenter=()=>clearTimeout(a),e.onpointerleave=d,document.addEventListener("pointerdown",l=>{s=!1,r=null,d();let p=c(l);!p||!l.isPrimary||l.pointerType==="mouse"||(o={id:l.pointerId,x:l.clientX,y:l.clientY},a=window.setTimeout(()=>{r=p,u(p)},460))}),document.addEventListener("pointermove",l=>{o?.id===l.pointerId&&Math.hypot(l.clientX-o.x,l.clientY-o.y)>10&&d()}),document.addEventListener("pointerup",()=>{o&&clearTimeout(a),o=null}),document.addEventListener("pointercancel",d),document.addEventListener("contextmenu",l=>{c(l)&&(o||r)&&l.preventDefault()}),document.addEventListener("click",l=>{r&&r===c(l)?(r=null,l.preventDefault(),l.stopImmediatePropagation()):d()},!0),document.addEventListener("keydown",l=>{s=l.key==="Tab",r=null,l.key==="Escape"&&t&&(l.preventDefault(),l.stopImmediatePropagation()),d()},!0),document.addEventListener("focusin",l=>{let p=c(l);s&&p&&l.target===p&&u(p)}),document.addEventListener("focusout",l=>{l.target===t&&s&&d()}),window.addEventListener("scroll",d,!0),window.addEventListener("resize",d),d}var Ie=(e,t)=>Array.from({length:e},(n,a)=>`<g transform="rotate(${a*360/e})">${t}</g>`).join(""),ra={spades:"M0 -10C-3 -5 -10 -2 -10 3A5.4 5.4 0 0 0 -1 6Q-1 9 -4 10H4Q1 9 1 6A5.4 5.4 0 0 0 10 3C10 -2 3 -5 0 -10Z",clubs:"M-3 -1A5.4 5.4 0 1 1 3 -1A5.2 5.2 0 1 1 1 6Q1 9 4 10H-4Q-1 9 -1 6A5.2 5.2 0 1 1 -3 -1Z",diamonds:"M0 -11Q4 -4 9 0Q4 4 0 11Q-4 4 -9 0Q-4 -4 0 -11Z",hearts:"M0 -5C-4 -13 -14 -7 -9 1Q-7 4 0 11Q7 4 9 1C14 -7 4 -13 0 -5Z"},Ct=`<svg width="0" height="0" style="position:absolute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${Object.entries(ra).map(([e,t])=>`<path id="${e}" d="${t}"/>`).join("")}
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
          ${Ie(32,'<path d="M-3 -28L0 -33 3 -28 0 -23Z"/>')}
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
        ${Ie(8,'<path d="M-6 -36.4Q0 -37.5 6 -36.4L4 -25H-4Z" fill="#eee4ce"/>')}
      </g>
      <path d="M-37 0H37V6A37 28.1 0 0 1 -37 6Z" fill="url(#rim)"/>
      <g transform="scale(1 .76)">
        <circle r="37" fill="currentColor" stroke="#0003"/>
        ${Ie(8,'<path d="M-6 -36.4Q0 -37.5 6 -36.4L4 -25H-4Z" fill="#fff3d8"/><path d="M-11 -33L-8 -26M11 -33L8 -26" fill="none" opacity=".65" stroke="#fff3d8" stroke-width="1.6"/>')}
        <circle r="25" stroke="#ffefcb" stroke-width="1.6" fill="none"/>
        <circle r="22" stroke="#ffefcb" stroke-dasharray="2 2" fill="none"/>
        <circle r="19" fill="#ffefcb"/>
        <circle r="16" fill="none" stroke="currentColor"/>
      </g>
    </g>
  </defs>
</svg>`;function ie(e){let{left:t,beforeCut:n}=me(e);return Fe(e.decks,t,n)}var Qe=5;function Fe(e,t,n){let o=t*44/52,r=n*44/52,s=e*44+27,c=1.12,d="scale(1 .8)",u=`matrix(1 ${-c} 0 .8 120 0)`,l=`matrix(1 ${-c} 1 0 0 0)`,p=L=>`translate(${L} ${-L*c})`,y=Qe*Math.PI/180,j=Math.cos(y)+c*Math.sin(y),O=c*Math.cos(y)-Math.sin(y),m=156+(s+8)*j,C=-5-(s+8)*O,J=157-C;return`<svg class="shoe-art" viewBox="-24 ${C} ${m} ${J}" style="--shoe-ratio:${m/J}" aria-hidden="true">
  <g transform="rotate(${Qe})">
    <g transform="${p(s)}">
      <rect transform="${d}" x="-3" y="-6" width="129" height="180" rx="6" fill="#0b1519" stroke="#729497" stroke-width="3"/>
    </g>
    <g transform="${u}">
      <rect x="-3" y="1" width="${s+8}" height="163" rx="5" fill="#122024" stroke="#334349" stroke-width="3"/>
      <rect x="0" y="0" width="${o}" height="168" fill="url(#card-edges)"/>
      <rect width="${o}" height="168" fill="url(#shoe-shade)"/>
      <path d="M${o} 0h19l7 158h-26Z" fill="url(#shoe-base)" stroke="#0b171e" stroke-width="2"/>
      <circle cx="${o+9}" cy="22" r="5" fill="#a9babe" stroke="#374447" stroke-width="3"/>
    </g>
    <g transform="${l}">
      <rect y="-6" width="${s+6}" height="126" rx="4" fill="#34444c" stroke="#819397" stroke-width="2.6"/>
      <rect width="${s}" height="120" rx="4" fill="#111c22"/>
      <path d="M1 11H${s}M1 109H${s}" stroke="#516067" stroke-width="4"/>
      <path d="M1 24H${s}M1 96H${s}" stroke="#081318" stroke-width="7"/>
      <rect width="${o}" height="120" fill="url(#card-edges)"/>
      <rect width="${o}" height="120" fill="url(#paper-light)"/>
      <rect x="${o}" y="1" width="20" height="118" rx="3" fill="#263237" stroke="#0b1619" stroke-width="2"/>
      <rect x="${o+3}" y="13" width="15" height="94" rx="6" fill="url(#roller)" stroke="#0e2229" stroke-width="1.4"/>
    </g>
    <g transform="${u}">
      <path d="M-3 6Q-3 0 3 0H${s}v165H-3Z" fill="url(#shoe-glass)" stroke="#d9ffff" stroke-opacity=".58" stroke-width="2"/>
      <path d="M1 9H${s-2}M${s-4} 6v146" fill="none" stroke="#e9ffff" stroke-width="3" stroke-opacity=".36"/>
    </g>
    <g transform="${p(r)}" stroke-linejoin="round">
      <path d="M-4 ${4*c}h120v136l8 ${-8*c}v-136H4Z" fill="#ffbd10" stroke="#a15c05" stroke-width="1.5"/>
      <path d="M-3 ${3*c}h120l6 ${-6*c}H3Z" fill="#ffdb43"/>
      <path d="M-1.5 ${1.5*c}h120v136" fill="none" stroke="#ffec89" stroke-width="2"/>
    </g>
    <g transform="${u}">
      <rect x="5" y="153" width="${s+2}" height="31" rx="3" fill="url(#shoe-base)" stroke="#050d10" stroke-width="2.5"/>
      <path d="M6 157H${s+3}M6 180H${s+3}" stroke="#aebdc2" opacity=".45" stroke-width="2"/>
      ${Array.from({length:e*2},(L,D)=>`<path d="M${(D+1)*44/2} 157v${D%2?20:9}" stroke="#ffedb4" stroke-width="${D%2?4.2:2.2}"/>`).join("")}
    </g>
    <g transform="${d}">
      <rect x="-6" y="-5" width="132" height="181" rx="5" fill="#050c11" stroke="#111d25" stroke-width="2"/>
      <rect width="120" height="168" rx="7" fill="${n?"#fffdf7":"#ffbf18"}"/>
      ${n?'<use href="#reverse"/>':""}
      <path d="M-4 0H124V153H90V86C90 39 30 39 30 86V153H-4Z" fill="#03070b" opacity=".8"/>
      <path d="M-6 1Q-6 -5 0 -5H120Q126 -5 126 1V147H96Q93 147 93 144V82C93 30 27 30 27 82V144Q27 147 24 147H-6Z"
        fill="url(#shoe-front)" stroke="#9cabb1" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0 1V146M120 1V146" stroke="#19252d" opacity=".64" stroke-width="1.4"/>
      <path d="M-5 0H125" stroke="#c7d1d4" stroke-width="1.5" opacity=".58"/>
      <path d="M-5 171H125" stroke="#52616a" stroke-width="2"/>
    </g>
  </g>
  </svg>`}function ia(e,t,n,a){let o=a===5?"#c82d41":a===25?"#118459":"#222932",r=-(n-1)*8;return`<g transform="translate(${e} ${t})" color="${o}">
    <ellipse rx="41" ry="31" cy="9" fill="#0005"/>
    ${Array.from({length:n},(s,c)=>`<use href="#chip" y="${-c*8}"/>`).join("")}
    <text transform="translate(0 ${r}) scale(1 .84)" text-anchor="middle" y="${a===5?11:8}"
      font-size="${a===5?32:a===25?23:17}" font-weight="900" letter-spacing="-1" fill="currentColor">${a}</text>
  </g>`}function Mt(e){let t=[100,25,5].map(n=>{let a=Math.floor(e/n);return e%=n,{value:n,count:a}}).filter(n=>n.count);if(t.length===1&&t[0].count>1){let n=Math.floor(t[0].count/2);t[0].count-=n,t.push({value:t[0].value,count:n})}return`<svg class="chips" aria-hidden="true" viewBox="0 -6 148 112">
    ${t.map(({value:n,count:a},o)=>ia(t.length===1?74:42+o*64,50+o*15,a,n)).join("")}
  </svg>`}var Tt=`<svg class="print" viewBox="0 0 1000 118" aria-hidden="true">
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
</svg>`;function G(e,t,n,a=1){return`<use href="#${e}" transform="translate(${t} ${n}) rotate(${n>84?180:0}) scale(${a})"/>`}function ca(e){let{rank:t,suit:n}=e;if(t==="A")return G(n,60,84,2.7);if(["J","Q","K"].includes(t))return la(e);let a=Number(t);if(a<4)return[36,...a===3?[84]:[],132].map(s=>G(n,60,s,1.28)).join("");let o=a<6?[33,135]:a<9?[33,84,135]:[30,66,102,138],r=a===5||a===9?[84]:a===7?[58]:a===8||a===10?[57,111]:[];return o.map(s=>G(n,40,s,1.14)+G(n,80,s,1.14)).join("")+r.map(s=>G(n,60,s,1.1)).join("")}function la({rank:e,suit:t}){let o=`<g stroke="#202330" stroke-width="1.8" stroke-linejoin="round">
    <path d="M25 80L54 55 78 67 95 88V95H25Z" fill="currentColor"/>
    <path d="M35 64Q36 45 44 32L75 34 80 70Q69 80 35 64" fill="${e==="Q"?"#e3b347":"#24364d"}"/>
    <path d="M53 34L52 46 47 53 52 54 54 64 64 65 64 71 76 63 69 54 69 36Z" fill="#ffeaca"/>
    <path d="M54 43L62 45M54 48H58M53 58H58" fill="none"/>
    ${e==="K"?'<path d="M51 55L63 59 69 48 68 66 54 74Z" fill="#253248"/>':""}
    ${e==="J"?'<path d="M37 36Q38 9 81 22L75 32Z" fill="currentColor"/><path d="M55 31Q63 12 81 13Q71 25 55 31" fill="#dfae44"/>':'<path d="M42 38L35 16 49 24 59 12 67 24 80 16 74 38Z" fill="#e3b347"/><path d="M39 30H76M59 19L62 25 59 29 56 25Z" fill="currentColor"/>'}
    <path d="M25 84L80 62 94 77 54 95Z" fill="#e4b04d"/>
    <path d="M31 88L81 67" stroke="#24364d" stroke-width="6" stroke-dasharray="4 3"/>
    <g stroke="none">${G(t,36,51,.82)}</g>
  </g>`;return`<rect x="25" y="11" width="70" height="146" rx="3" stroke="#1d2731" stroke-width="1.6" fill="#fff3d7"/>
    ${o}<g transform="rotate(180 60 84)">${o}</g>`}function Ue(e){if(!e)return'<svg class="card" viewBox="0 0 120 168" role="img" aria-label="Face down"><use href="#reverse"/></svg>';let t=["hearts","diamonds"].includes(e.suit),n=`<text transform="translate(15 27) scale(${e.rank==="10"?".72":".94"} 1)" text-anchor="middle"
      font-size="27" font-weight="720" letter-spacing="-1">${e.rank}</text>${G(e.suit,15,40,.72)}`;return`<svg class="card${t?" red":""}" viewBox="0 0 120 168" fill="currentColor" role="img" aria-label="${e.rank} of ${e.suit}">
    ${n}<g transform="rotate(180 60 84)">${n}</g>${ca(e)}</svg>`}function Ge(e){return e===2?1.86:1+Math.min(.69*(e-1),2.2)}function Ke(e){let t=e.length,n=Ge(t),a=(n-1)/Math.max(t-1,1);return`<div class="fan" style="--span:${n}">
    ${e.map((o,r)=>{let s=r-(t-1)/2;return`<div class="slot" style="left:${r*a*100/n}%;transform:translateY(${t>2?Math.abs(s)*2:0}%) rotate(${s*2*Qe/Math.max(t-1,1)}deg)">${Ue(o)}</div>`}).join("")}
  </div>`}var da={play:'<rect x="8" y="4" width="12" height="16" rx="2" transform="rotate(12 14 12)"/><path d="M10 5L6 4a2 2 0 0 0-2 2L2 17q0 2 3 2l4 1M14 9l-2 3 2 3 2-3Z"/>',count:'<path d="M5 3v18M10 3v18M15 3v18M20 3v18M2 17L22 7"/>',grid:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 10v10M15 10v10"/>',stats:'<path d="M5 20v-7M12 20V4M19 20V9" stroke-width="3"/>',volume:'<path d="M11 4L5 9H2v6h3l6 5ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',mute:'<path d="M11 4L5 9H2v6h3l6 5ZM16 9l6 6m0-6-6 6"/>',settings:'<path d="M10 2h4l.7 2.6 2 1.2 2.6-.7 2 3.5-1.9 2v2.8l1.9 2-2 3.5-2.6-.7-2 1.2L14 22h-4l-.7-2.6-2-1.2-2.6.7-2-3.5 1.9-2v-2.8l-1.9-2 2-3.5 2.6.7 2-1.2Z"/><circle cx="12" cy="12" r="3.4"/>',cards:'<path d="M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',coins:'<ellipse cx="12" cy="6" rx="9" ry="3.5"/><path d="M3 6v12c0 4.7 18 4.7 18 0V6M3 10c0 4.7 18 4.7 18 0M3 14c0 4.7 18 4.7 18 0"/>',down:'<path d="M6 9l6 6 6-6"/>',refresh:'<path d="M3 11a9 9 0 1 1 3 8M3 5v6h6"/>',clock:'<path d="M3 11a9 9 0 1 1 3 8M3 5v6h6M12 7v6l3 2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',flame:'<path d="M12 22c-7 0-10-7-6-13 0 0 0 3 2 4-1-5 5-7 4-11 5 4 6 7 5 10 1 0 2-2 2-2 4 8-2 12-7 12Z"/><path d="M12 22q-5-1 0-8 6 7 0 8Z"/>',check:'<path d="M4 12l5 5L20 6"/>',cross:'<path d="M6 6l12 12M6 18L18 6"/>',close:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6m-6 0 6-6"/>',plus:'<path d="M12 4v16M4 12h16" stroke-width="2.6"/>',hit:'<path d="M7.5 13.5V3.8a1.8 1.8 0 0 1 3.6 0v7-2a1.7 1.7 0 0 1 3.4 0v2.8-1.3a1.7 1.7 0 0 1 3.4 0v2.3-1a1.6 1.6 0 0 1 3.2 0V15a7 7 0 0 1-7 7h-1.8a7 7 0 0 1-5.6-2.8l-3.6-4.8a1.85 1.85 0 0 1 2.7-2.5l1.7 1.6Z"/>',hand:'<g transform="translate(.8 3) scale(.84) rotate(-18 12 12)" stroke-width="2.1"><path d="M7 12V5a1.7 1.7 0 0 1 3.4 0v5-7a1.7 1.7 0 0 1 3.4 0v7-5a1.7 1.7 0 0 1 3.4 0v6-3a1.7 1.7 0 0 1 3.4 0v6a8 8 0 0 1-14 5L2 12q-.3-3.5 2.8-2L7 13Z"/></g><path d="M16.2 5.6q2 1 2.6 3.1M17.6 2.1q4 2 5 6.1M1.5 17.6q.8 2.3 3.2 3.3" stroke-width="1.55"/>',double:'<path d="M22 4h-2L14 2q-1.4-.4-3 0L6 3.5l-3.2 4a1.6 1.6 0 0 0 2.6 2l2.9-2.8 3.2-1M15 6.7 11 8a1.7 1.7 0 0 0 .5 3.4l5.3-.4c2.5 0 3-1.6 5.2-1.6"/><path d="M2.8 10.6q0-1.3 6.4-1.2m-6.4 1.2v2.7c0 2.4 11 2.4 11 0v-1.8M2.8 18.6v1.6c0 2.5 11 2.5 11 0v-1.6c0-2.2-11-2.2-11 0Z" stroke-width="1.7"/>',split:'<path d="M5.6 11.7 4.3 4.7a1.8 1.8 0 0 1 3.5-.8l2.3 7.5 2.1-8.1a1.8 1.8 0 0 1 3.5.8l-1.4 7.7v1.6-1.5a1.75 1.75 0 0 1 3.5 0v2.5-1.1a1.7 1.7 0 0 1 3.4 0V15a7 7 0 0 1-7 7h-1.9a7 7 0 0 1-5.8-3.1l-1.6-2.4c-1.1-1.6-.7-3.6.7-4.8Z"/>',skip:'<path d="M5 5v14l11-7ZM19 5v14"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',minus:'<path d="M4 12h16"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2l-2 2v.5M12 17v.1"/>',edit:'<path d="M4 16 16 4l4 4L8 20l-5 1ZM14 6l4 4"/>',book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',checkCircle:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',shuffle:'<path d="M3 6h3q3 0 5 4m2 4q2 4 5 4h3M18 3l3 3-3 3M3 18h3q3 0 6-6t6-6h3m-3 9 3 3-3 3"/>',eye:'<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',cloud:'<path d="M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9M9 16l2 2 4-5"/>'};function h(e){return`<svg class="icon i-${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${da[e]}</svg>`}var At=`<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
  <rect x="4" y="6" width="21" height="29" rx="3.5" transform="rotate(-16 14 20)" fill="#cf9e57"/>
  <g transform="rotate(12 24 20)">
    <rect x="13" y="4" width="22" height="31" rx="4" stroke="#0d1111" stroke-width="2" fill="#ffdf99"/>
    <use href="#spades" transform="translate(24 19) scale(.7)" fill="#111914"/>
  </g>
</svg>`;var T=e=>e>0?"+"+e:String(e),ze=(e,t)=>t?Math.round(e/t*100)+"%":"\u2014",Ht=Object.keys($),Rt=Object.keys(te),Et={H:"hit",S:"hand",D:"double",P:"split"},Ce=e=>e+(e===1?" deck":" decks"),Se=e=>wt(e).toLocaleString("en-US"),Pt=e=>e.bets.reduce((t,n)=>t+n,0),Lt=e=>`${he(M(e))} vs ${e.up.rank}`,Dt=e=>[Ce(e.decks??6),e.afterSplit?"After split":"",e.cards.length>2?"After hit":""].filter(Boolean).join(" \xB7 ");function jt(e,t,n,a){let o=(r,s,c,d)=>`<button data-do="${r}" class="nav-button ${d?"selected":""}" aria-pressed="${d}">${h(c)}${s}</button>`;return`<div class="bar">
    <button class="brand" data-do="home">${At}<span>21 Trainer</span></button>
    <nav aria-label="Main">
      ${o("practice","Practice","play",!t&&e.mode==="practice")}
      ${o("count","Counting","count",!t&&e.mode==="count")}
      ${o("chart","Chart","grid",n&&!t)}
      ${o("stats","Stats","stats",t)}
    </nav>
    <div class="utility">
      <button class="availability" data-do="offline"><span class="dot"></span><span id="offline-status">${a}</span></button>
      <button class="availability" data-do="reload" aria-label="Update ready, tap to reload">${h("refresh")}<span>Update ready</span></button>
      <button class="icon-button" data-do="sound" aria-label="${e.settings.sound?"Mute sounds":"Enable sounds"}">${h(e.settings.sound?"volume":"mute")}</button>
      <button class="icon-button" data-do="settings" aria-label="Settings">${h("settings")}</button>
    </div>
  </div>`}function ua(e){let{stats:t,filters:n,reviewOnly:a,shoe:o}=e,r=`<span><button class="bank" data-do="bet" aria-label="Bankroll, ${Se(e)} chips">${h("coins")}<span class="long">Bankroll</span><b>${Se(e)}</b></button></span>`;if(e.mode==="count"&&o){let d=e.settings.showDecksLeft?`<b>${F(o).left.toFixed(2)}</b> left`:"View shoe";return`<button class="pill" data-do="shoe">${h("cards")}${Ce(o.decks)}${h("down")}</button>
      <button class="plain" data-do="count-help">${h("help")} Hi-Lo</button>
      <div class="metrics"><span><button class="shoe-level" data-do="shoe-info">${ie(o)}${d}${h("down")}</button></span>
        ${r}</div>`}let s=I(t).length,c=n.length===3?"All hands":n.length===1?te[n[0]]:"2 types";return`<button class="pill" data-do="filter">${h("cards")}${c}${h("down")}</button>
    <button class="plain review ${a?"on":""}" data-do="review" aria-label="${a?"End review":"Review mistakes"}" aria-pressed="${a}">
      ${h(a?"cross":"refresh")}<span>${a?"End review":"Review"}<span class="long">${a?"":" mistakes"}</span></span>${s?`<small>${s}</small>`:""}
    </button>
    <div class="metrics">
      <span aria-description="Accuracy is the percentage of strategy decisions you got right on your first try.">${h("target")}<span class="long">Accuracy</span><b>${ze(t.right,t.right+t.wrong)}</b></span>
      <span aria-description="Your streak counts consecutive correct decisions. A mistake starts it over.">${h("flame")}<span class="long">Streak</span><b>${t.streak}</b></span>
      <span class="long" aria-description="Correct strategy decisions out of all attempts. Count checks are scored separately.">${h("checkCircle")}Correct <b>${t.right}<i> / </i>${t.right+t.wrong}</b></span>
      ${r}
    </div>`}function ha(e){let t=e.length<=4?e.length:Math.ceil(e.length/2);return`<div class="mini-fan ${e.length>4?"two-rows":""}" style="--items:${t}">${e.map(n=>`<span class="mini-card ${["hearts","diamonds"].includes(n.suit)?"red":""}" role="img" aria-label="${n.rank} of ${n.suit}">${n.rank}<svg viewBox="-11 -11 22 22" aria-hidden="true"><use href="#${n.suit}" fill="currentColor"/></svg></span>`).join("")}</div>`}function pa(e,t,n){let a=v(e),o=e.settings.alwaysShowTotals,r=e.mode==="count"?e.shoe:null,s=U(a),c=s?a.dealer:[a.dealer[0],void 0],d=a.hands.length,u=d>1,l=d>2;function p(w,k=!1){let N=w==="dealer"?"dealer":u?"hand "+w:"hand";return`data-do="peek" data-hand="${w}" aria-label="${t.has(w)?"Hide":"Show"} ${N} total${k?" using deck":""}"`}function y(w,k,N){let de=o||t.has(w),ue=w==="dealer"&&!s&&e.settings.showBustChance,aa=ue&&de?`<span class="bust-chance">\u2248${Math.round(100*ht(a.dealer[0],a.decks))}% bust</span>`:"",ut=de?`<b>${N}</b>${aa}`:`<span class="peek-icon">${h("eye")}</span>`,na=o?ut:`<button class="peek" ${p(w)}>${ut}</button>`;return`<div class="hand-label${ue?" with-chance":""}">${k}${na}</div>`}let j=r?ie(r):Ue(),O=r?"deck shoe-stack":"deck",m=!o&&!a.finished&&!a.dealerTurn?`<button class="${O}" ${p(String(a.index+1),!0)}>${j}</button>`:r?`<button class="${O}" data-do="shoe-info" aria-label="Inspect shoe">${j}</button>`:`<div class="deck" aria-hidden="true">${j}</div>`,C=q(a),J=s?x(a.dealer).total:b(a.dealer[0])===11?"A":b(a.dealer[0]),L=se(a),D=Pt(a),Pe=a.hands.map((w,k)=>{let N=x(w,C>0),de=!a.finished&&!a.dealerTurn&&a.index===k,ue=l?`<span class="hand-number">${k+1}</span>`:u?`Hand ${k+1}`:"Your hand";return a.finished&&(ue=!a.afterSplit&&Y(w)?"Blackjack":N.total>21?"Bust":L[k]>0?"Win":L[k]<0?"Loss":"Push"),`<div class="player ${de?"turn":""}" role="group" aria-label="Hand ${k+1} of ${d}${de?", your turn":""}">
      ${Ke(w)}${l?ha(w):""}${y(String(k+1),ue,(N.soft&&N.total<21&&!a.finished?"Soft ":"")+N.total)}
    </div>`}).join(""),X=a.dealerTurn?"":a.review&&!a.decisions?"Review":!a.finished&&a.last?a.lastCorrect?"Correct":$[a.last]:"",je=C===0?"Split limit":`${C} split${C===1?"":"s"} left`;return`<section class="felt ${n?"dealing":""} ${l?"crowded":""} ${a.dealerTurn?"dealer-turn":""}" style="--dealer-span:${Ge(c.length)}" data-hands="${d}" aria-label="Blackjack table">
    <div class="rail"></div><div class="rail inner"></div>
    ${Tt}${m}
    <button class="wager" data-do="bet" aria-label="Total bet, ${D} chips">${Mt(D)}<span>Bet <b>${D}</b></span></button>
    ${!a.finished&&!a.dealerTurn&&a.afterSplit?`<div class="tag">${h("split")}${je}</div>`:X?`<div class="tag">${h(X==="Review"?"refresh":a.lastCorrect?"check":Et[a.last])}${X}${a.review&&a.decks!==6?" \xB7 "+Ce(a.decks):""}</div>`:""}
    <div class="house">
      ${y("dealer","Dealer",J)}
      ${Ke(c)}
    </div>
    <button class="pays" data-do="payout" aria-label="How blackjack pays 3 to 2">Pays 3 to 2 ${h("help")}</button>
    <div class="players ${u?"multiple":""}" style="--hands:${d}">${Pe}</div>
  </section>`}function fa(e,t){if(e.dealerTurn)return`<div class="end">
    <div class="result">
      <svg class="icon dealer-clock" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
        <circle cx="14" cy="14" r="11" opacity=".2"/>
        <circle id="dealer-progress" cx="14" cy="14" r="11" pathLength="100" stroke-dasharray="100" stroke-linecap="round" transform="rotate(-90 14 14)"/>
      </svg>
      <div><b>Dealer\u2019s turn</b><small>Tap table to advance</small></div>
    </div>
    <button class="primary" data-do="dealer-card">Next card ${h("next")}</button>
  </div>`;if(!e.finished)return`<div class="actions">${Ht.map(c=>`<button data-move="${c}" class="move ${c}" ${pe(e,c)?"":"disabled"} aria-label="${$[c]}">${h(Et[c])}${$[c]}<kbd>${c}</kbd></button>`).join("")}</div>`;let n=e.mistakes===0,a=se(e).reduce((c,d)=>c+d,0),o=t&&!t.check,r=e.decisions?n?"Perfect play":e.mistakes===1?"1 mistake":e.mistakes+" mistakes":Y(e.dealer)?"Dealer blackjack":"Blackjack!",s=a===15?"10 stake + 15 profit = 25":a===0?"Even":T(a)+" chips";return`<div class="end">
    <div class="result ${n?"good":"bad"}">${h(n?"checkCircle":"close")}<div><b>${r}</b><small>${s}</small></div></div>
    <button class="primary" data-do="${o?"quiz":"next"}">${o?"Check counts":t&&Q(t)?"New shoe":"Next hand"} ${h("next")}</button>
  </div>`}function Bt(e,t,n,a){let o=v(e),r=e.mode==="count"?e.shoe:null;return`<div class="layout ${t?"side":""}">
    ${t?`<aside class="reference" aria-label="Strategy chart">${We(e,a,"side")}</aside>`:""}
    <div class="game">
      <div class="toolbar">${ua(e)}</div>
      ${pa(e,a,n)}
      ${fa(o,r)}
      <div class="below">
      ${r?`<button data-do="show-count">${h("eye")} See count</button><button data-do="shoe">${h("shuffle")} New shoe</button>`:`<button role="switch" aria-checked="${e.settings.auto}" data-do="auto"><span class="switch"></span>Auto replay</button>
         <button data-do="custom">${h("edit")} Custom hand</button>
         <button data-do="skip">${h("skip")} Skip<span class="long"> hand</span></button>`}
      </div>
    </div>
  </div>`}function Zt(e){let t=v(e),n=se(t);return`<div class="tiles two">
    <div><span>Total bet</span><b>${Pt(t)}</b></div>
    <div><span>Bankroll</span><b>${Se(e)}</b></div>
    </div>
    <div class="pay-example">${t.bets.map((a,o)=>`
      <div>Hand ${o+1} \xB7 ${a} chips<b>${t.finished?T(n[o]):a===20?"Doubled":"In play"}</b></div>`).join("")}
    </div>
    <p>Each hand starts at 10 practice chips. A split adds another 10. Doubling adds 10 to that hand.</p>
    <p>Your bankroll starts at ${qe.toLocaleString("en-US")} chips. It changes when a round finishes and carries across Practice and Counting, including new shoes.</p>`}function Ot(e){let{left:t,beforeCut:n,behindCut:a}=me(e),o=e.round.finished&&Q(e),r=n?o?"The shoe will shuffle early to leave enough cards for a full round.":"The yellow card marks the cut. Each long notch measures one deck.":"The yellow cut card has reached the front. This is the last round.";return`<div class="shoe-picture">${ie(e)}</div>
    <p>${r}</p>
    <div class="pay-example">
      <div>Before the cut <b>${n} ${n===1?"card":"cards"}</b></div>
      <div>Behind the cut <b>${a} cards</b></div>
      <div>Undealt <b>${t} cards \xB7 ${F(e).left.toFixed(2)} decks</b></div>
    </div>
    <p>Use all ${t} undealt cards for the true count, including the cards behind the cut. The running count resets at the shuffle.</p>`}function We(e,t,n){let a=v(e),o=[...t].filter(m=>m!=="dealer").at(-1),r=o?Number(o)-1:a.index,s=V({...a,index:r}),c=M(s),d=!a.finished&&!a.dealerTurn,u=c.total<21&&(o!==void 0||e.settings.highlightPlay&&d),l=s.cards.length>2&&(d||u),p=[2,3,4,5,6,7,8,9,10,11],y={hard:[["4\u20137",4,7],["8",8],["9",9],["10",10],["11",11],["12",12],["13\u201316",13,16],["17+",17,21]],soft:[["A,2",13],["A,3",14],["A,4",15],["A,5",16],["A,6",17],["A,7",18],["A,8",19],["A,9+",20,21]],pairs:p.map(m=>[m===11?"A,A":m+","+m,m])},j=m=>{let C=`<tr><th>${m==="pairs"?"Pairs":m==="hard"?"Hard":"Soft"}</th>${p.map(L=>`<th>${L===11?"A":L}</th>`).join("")}</tr>`,J=y[m].map(([L,D,Pe])=>{let X=u&&c.category===m&&c.value>=D&&c.value<=(Pe??D),je=!l||(u?!X:m==="pairs");return`<tr><th scope="row">${L}</th>${p.map(w=>{let k=we({category:m,value:D},w,je,a.decks).action;return`<td class="${k}${X&&w===b(s.up)?" cell":""}" title="${$[k]}">${k}</td>`}).join("")}</tr>`}).join("");return C+J},O=u&&a.hands.length>1?`Hand ${r+1} \xB7 `:"";return`<div class="reference-head"><h2 id="${n==="side"?"ref-title":"dialog-title"}" ${n==="tap"?'tabindex="-1" autofocus':""}>Strategy chart</h2>
    <button class="plain" data-do="guide">${h("book")} Guide</button>
    <button class="icon-button" data-do="${n==="side"?"chart":"close"}" aria-label="Close chart">${h("cross")}</button></div>
    <div class="legend">${Ht.map(m=>`<span><b class="${m}">${m}</b> ${$[m]}</span>`).join("")}</div>
    <table class="chart" aria-label="Basic strategy by dealer upcard">${Rt.map(j).join("")}</table>
    <p class="chart-foot">${O}${Ce(a.decks)} \xB7 ${l?`<span class="chart-note">${u?"Current row adjusted after a hit":"Hard and soft rows adjusted after a hit"}</span>`:"Dealer hits soft 17 \xB7 Double after split"}</p>`}function Yt(e){let t=e.stats,n=e.countStats,a=I(t),o=(s,c,d="")=>`<div><span>${s}</span><b class="${d}">${c}</b></div>`,r=(s,c,d)=>`<div class="stat-row"><b>${s}</b><span class="good">${c} right</span><span class="bad">${d} wrong</span><strong>${ze(c,c+d)}</strong></div>`;return`<div class="stats">
    <div class="line"><h1>Practice stats</h1><button data-do="home" class="plain">Back to table ${h("next")}</button></div>
    <div class="tiles">${o("Accuracy",ze(t.right,t.right+t.wrong))}${o("Right",t.right,"good")}${o("Wrong",t.wrong,"bad")}${o("Best streak",t.best)}</div>
    <div class="line"><h2>Review mistakes</h2>${a.length?'<button class="accent" data-do="review-all">Review all</button>':""}</div>
    <p>${a.length?"Get each matchup right three times to clear it. Tap any hand to practice it.":"No hands waiting for review. Missed decisions come back automatically."}</p>
    ${a.length?`<div class="panel">${a.map(({deal:s,run:c,right:d,wrong:u},l)=>`
      <button class="review-row" data-practice="${l}"><span>${Lt(s)}<small>${Dt(s)} \xB7 ${d} right \xB7 ${u} wrong</small></span><span>${c}/3 ${h("next")}</span></button>`).join("")}</div>`:""}
    <h2>By hand type</h2><div class="panel">${Rt.map(s=>{let c=Object.values(t.matchups).filter(d=>s===M(d.deal).category);return r(te[s],c.reduce((d,u)=>d+u.right,0),c.reduce((d,u)=>d+u.wrong,0))}).join("")}</div>
    <h2>Count checks</h2><div class="panel">${r("Running",n.running,n.checks-n.running)}${r("True",n.trueCount,n.checks-n.trueCount)}</div>
    <h2>Bankroll \xB7 ${Se(e)} chips</h2>
    <p>Practice ${T(e.net)} \xB7 Counting ${T(e.previousShoesNet+(e.shoe?.net??0))} \xB7 Current shoe ${T(e.shoe?.net??0)}</p>
    <h2>Recent decisions</h2>
    ${t.recent.length?`<div class="panel">${t.recent.map(({deal:s,choice:c,best:d})=>`<div class="history"><span>${Lt(s)}<small>${Dt(s)}</small></span><span class="${c===d?"good":"bad"}">${$[c]}${h(c===d?"checkCircle":"close")}</span><span>Best <b>${$[d]}</b></span></div>`).join("")}</div>`:"<p>Your last 40 decisions will appear here.</p>"}
    <button class="plain reset" data-do="reset">Reset stats</button>
  </div>`}function _e(e){let{running:t,trueCount:n,left:a,exact:o}=F(e),{round:r,check:s}=e,c=[...r.hands.flat(),...r.dealer.slice(0,U(r)?void 0:1)],d=c.reduce((l,p)=>l+fe(p),0),u=(l,p,y)=>`<div><span>${l}</span>
    <b class="${y===void 0?"":y===p?"good":"bad"}">${T(p)}</b>
    ${y===void 0?"":`<small>You entered ${T(y)}</small>`}</div>`;return`<div class="tiles two">${u("Running count",t,s?.running)}${u("True count",n,s?.trueCount)}</div>
    <p>You started this round at <b>${T(t-d)}</b>. The visible cards add <b>${T(d)}</b>.</p>
    <div class="values">${c.map(l=>`<span>${l.rank} <b>${T(fe(l))}</b></span>`).join("")}</div>
    <p>${T(t)} \xF7 ${a.toFixed(3)} decks \u2248 ${o.toFixed(2)}. Rounded to the nearest whole count, that\u2019s <b>${T(n)}</b>.</p>`}var Me=`
  <p>A blackjack is an ace and a ten-value card (10, J, Q or K) in your first two cards, before a split.</p>
  <p><b>3 to 2</b> means you earn 3 chips for every 2 you put down. This table starts each hand with 10 practice chips.</p>
  <div class="pay-example">
    <div>Starting stake <b>10</b></div>
    <div>Blackjack profit <b class="good">+15</b></div>
    <div>Total returned <b>25 chips</b></div>
  </div>
  <p>An ordinary win pays 1 to 1, so 10 earns 10. A 21 after a hit or split is an ordinary hand. A double puts 20 at stake. Splitting gives you two separate 10-chip hands.</p>
  <p>A loss costs the stake. A tie is a push, so you get it back. Two blackjacks push. Balances show your net gain or loss.</p>`,Te=`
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
  <p>Check both counts after each round. When the cut card comes out, finish the round and check your counts before shuffling. The trainer may shuffle early if a round could run out of cards. Each new shoe resets the count and keeps your bankroll.</p>`,qt=`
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
  <details><summary>How 3 to 2 pays</summary>${Me}</details>
  <details><summary>Keeping a Hi-Lo count</summary>${Te}</details>
  <h3>Shortcuts</h3>
  <p>H to hit, S to stand, D to double, P to split. C toggles the chart. Space reveals the next dealer card or advances a completed hand.</p>`;var ga="07f66a55967ad215";function ma(e){return new Promise((t,n)=>{let a=new MessageChannel,o=window.setTimeout(()=>r(),2e4);function r(c){clearTimeout(o),e.removeEventListener("statechange",s),a.port1.close(),c?t(c):n(new Error("Update did not finish"))}function s(){e.state==="redundant"&&r(),e.state==="activated"&&(e.removeEventListener("statechange",s),a.port1.onmessage=c=>r(c.data),e.postMessage("21trainer:version",[a.port2]))}e.addEventListener("statechange",s),s()})}function Nt(e,t){let n=navigator.serviceWorker,a,o,r=!1,s=0;async function c(l){await ma(l)!==ga&&(r=!0,t("ready"))}async function d(){s=Date.now();try{a||(a=await n.register("./sw.js",{updateViaCache:"none"}),a.active&&e("Offline ready")),navigator.onLine&&!a.installing&&await a.update();let l=a.installing??a.waiting??a.active;if(!l)throw new Error("Missing worker");return await c(l),e("Offline ready"),navigator.onLine?"latest":"offline"}catch{return!n.controller&&!a?.active&&e("Online only"),navigator.onLine?"failed":"offline"}}async function u(l=!1){if(r)return;l&&t("checking"),o??=d().finally(()=>{o=void 0});let p=await o;l&&!r&&t(p)}return n.addEventListener("controllerchange",()=>{let l=n.controller;l&&(e("Offline ready"),c(l).catch(()=>{}))}),window.addEventListener("online",()=>{u()}),document.addEventListener("visibilitychange",()=>{!document.hidden&&Date.now()-s>=6e4&&u()}),window.setInterval(()=>{document.hidden||u()},30*6e4),u(),()=>u(!0)}var g=e=>document.querySelector(e),i=$t(),ba=St(),f=g("#modal"),Xe=g("#app");document.body.insertAdjacentHTML("afterbegin",Ct);var ce=matchMedia("(orientation: landscape) and (min-width: 800px) and (min-height: 500px)"),Ft=matchMedia("(max-width: 1050px), (pointer: coarse)"),Ae=ce.matches&&Ft.matches,S=!1,R=new Set,et=0,tt,ya=matchMedia("(prefers-reduced-motion: reduce)"),nt=location.protocol==="file:"?"Offline file":"Caching\u2026",Le,ot="idle",K;function st(e){if(!i.settings.sound||!window.AudioContext)return;K??=new AudioContext,K.state==="suspended"&&K.resume();let t=K.createOscillator(),n=K.createGain();t.connect(n).connect(K.destination);let a=K.currentTime;t.frequency.setValueAtTime(e?620:255,a),t.frequency.setValueAtTime(e?820:190,a+.075),n.gain.setValueAtTime(.055,a),n.gain.exponentialRampToValueAtTime(.001,a+.24),t.start(a),t.stop(a+.25)}function Ut(){clearTimeout(et),tt?.cancel(),tt=void 0}function rt(){if(Ut(),f.open||S||document.hidden||i.correction||i.countFeedback)return;let e=v(i),t=i.settings.dealerSeconds*1e3;e.dealerTurn?(et=window.setTimeout(Ee,t),ya.matches||(tt=document.getElementById("dealer-progress")?.animate([{strokeDashoffset:"0"},{strokeDashoffset:"100"}],{duration:t,fill:"forwards"}))):i.mode==="practice"&&i.settings.auto&&e.finished&&!e.mistakes&&(et=window.setTimeout(He,i.settings.pacedDealer?Math.max(1600,t):1600))}function ve(){let e=v(i);if(e.dealerTurn)return`Dealer\u2019s turn. Showing ${(e.dealerTurn==="flip"?e.dealer.slice(0,1):e.dealer).map(r=>r.rank).join(", ")}.`;let t=V(e),n=t.cards.map(o=>o.rank).join(", "),a=i.settings.alwaysShowTotals?` (${he(M(t))})`:"";return`Your cards are ${n}${a} against ${t.up.rank}.`}function _(e=!1){ba(),(e||S)&&R.clear();let t=ce.matches&&Ae;g("#header").innerHTML=jt(i,S,t,nt),Xe.innerHTML=S?Yt(i):Bt(i,t,e,R),xe(g("#header"),i),xe(Xe,i),S&&(g("#live").textContent=""),e&&(g("#live").textContent=ve()),rt()}function E(e=!1){re(i),_(e)}function A(){f.close(),f.innerHTML="",f.removeAttribute("data-kind"),rt()}function P(e,t,n="info",a=!1){Ut(),f.dataset.kind=n,f.innerHTML=e?`<div class="dialog-head"><h2 id="dialog-title">${e}</h2>
    ${a?"":`<button data-do="close" class="icon-button" aria-label="Close">${h("cross")}</button>`}</div>${t}`:t,xe(f,i),f.open||f.showModal(),f.scrollTop=0,a&&f.querySelector("button")?.focus({preventScroll:!0})}function z(e,t,n="info"){P(e,t+'<button class="primary fill" data-do="close">Got it</button>',n)}function Gt(){let{deal:e,choice:t,best:n}=i.correction,a=v(i),o=a.hands.length>1?`Hand ${a.index+1} \xB7 `:"",r=n==="P"?"Play the split":n==="S"?"Stand instead":n==="D"?"Double instead":"Hit instead",c={H:"Draw one card. Below 21, you\u2019ll choose again.",S:a.index+1<a.hands.length?"Keep this total and move to the next hand.":"Keep this total and let the dealer play.",D:"Double your stake and take one last card.",P:e.cards[0].rank==="A"?"Take one card per ace.":"Play each new hand in turn."};P("Review this play",`
    <p class="eyebrow">${o}${he(M(e))} against ${e.up.rank} \xB7 ${e.decks} ${e.decks===1?"deck":"decks"}</p>
    <div class="tiles two">
      <div><span>Your play</span><b class="bad">${h("close")}${$[t]}</b></div>
      <div><span>Best play</span><b class="good">${h("checkCircle")}${$[n]}</b></div>
    </div>
    <p class="explanation">${oe(e).reason}</p>
    <p class="fine">${h("refresh")} First answer saved for review.</p>
    <button data-do="ack" class="primary fill" autofocus>${r} ${h("next")}</button>
    <small class="consequence">${c[n]}</small>
    <button data-do="original" class="plain fill">Keep my ${$[t].toLowerCase()}</button>`,"correction",!0)}function be(){S=!1,window.scrollTo(0,0)}function it(e,t=!1){De(i.practice),i.mode="practice",i.practice=ne(e,t,e.hole,i.settings.pacedDealer),i.practice.finished&&le(),f.open&&A(),be(),E(!0)}function ye(){I(i.stats).length||(i.reviewOnly=!1);let{deal:e,review:t}=bt(i.stats,i.filters,i.reviewOnly,V(i.practice));it(e,t)}function le(e=v(i)){let t=se(e).reduce((n,a)=>n+a,0);e===i.practice?i.net+=t:i.shoe.net+=t}var ct=()=>i.shoe.remaining.shift();function De(e){e.dealerTurn&&(Ye(e,e===i.practice?void 0:ct),le(e))}function Ee(){let e=v(i);if(!e.dealerTurn||f.open||S||document.hidden)return;let t=e.dealerTurn,n=document.activeElement?.matches('[data-do="dealer-card"]:focus-visible');Oe(e,i.mode==="count"?ct:void 0),R.delete("dealer"),e.finished&&le(),E(),g(".house .slot:last-child .card").classList.add("dealer-"+t);let a=i.settings.alwaysShowTotals?` Total ${x(e.dealer).total}.`:"";g("#live").textContent=`Dealer reveals ${e.dealer.at(-1).rank}.${a}${e.finished?" Round over.":""}`,n&&g(".end .primary").focus({preventScroll:!0})}function Kt(e,t){i.shoe&&De(i.shoe.round);let n=xt(e,t,i.settings.pacedDealer);i.previousShoesNet+=i.shoe?.net??0,i.mode="count",i.shoe=n,le(),f.open&&A(),be(),E(!0)}function He(){if(f.open||S)return;if(i.mode==="practice")return ye();let e=i.shoe;if(e.round.finished){if(!e.check)return _t();if(Q(e))return Kt(e.decks,e.cutCards);e.round=Ve(e.remaining,e.decks,i.settings.pacedDealer),e.check=null,le(),E(!0)}}function zt(e){let t=v(i);if(f.open||S||!pe(t,e))return;let n=mt(i.stats,V(t),e);e===n.best?(at(e,e),g("#live").textContent=`Correct. ${$[e]}. ${t.finished?"Round over.":ve()}`):(i.correction=n,re(i),Gt()),st(!i.correction)}function at(e,t){let n=v(i);ft(n,e,i.mode==="count"?ct:void 0,t,i.settings.pacedDealer),R.clear(),n.finished&&le(),i.correction&&(i.correction=null,A(),g("#live").textContent=n.finished?"Round over.":ve()),E()}function Wt(){let e=i.shoe?.decks??6;P("Counting practice",`
    <form id="shoe-form"><fieldset><legend>Decks in the shoe</legend>
      <div class="deck-choices">${[1,2,3,4,5,6].map(s=>`<label><input type="radio" name="decks" value="${s}" ${s===e?"checked":""}><span>${s}</span></label>`).join("")}</div>
    </fieldset>
    <label class="cut-choice">Cut off <select name="cutCards" aria-label="Cards behind the cut"></select></label>
    <div class="shoe-picture preview" id="cut-preview"></div>
    <p class="fine">${i.shoe?"A new shoe resets the count. Your bankroll carries over.":"Start at zero. Check your running and true counts after each round."}</p>
    <button type="submit" class="primary fill">${h("shuffle")} Start new shoe</button></form>
    ${lt()}
    <details><summary>Learn Hi-Lo counting</summary>${Te}</details>
    <details><summary>How blackjack pays 3 to 2</summary>${Me}</details>`);let t=g("#shoe-form"),n=g("#shoe-form select"),a=new Map;i.shoe?.cutCards&&a.set(e,i.shoe.cutCards);function o(){let s=Number(n.value),c=e*52;a.set(e,s),g("#cut-preview").innerHTML=`${Fe(e,c,c-s)}
      <output aria-live="polite"><b>${c-s}</b> cards before the cut \xB7 ${Math.round((c-s)/c*100)}%</output>`}function r(){e=Number(new FormData(t).get("decks"));let s=a.get(e)??ge(e);n.replaceChildren(...Ne(e).map(c=>{let d=Math.floor(c/52),u=["","\xBC","\xBD","\xBE"][c%52/13],l=c%13?"":`${d||""}${u} ${c>52?"decks":"deck"} \xB7 `;return new Option(`${l}${c} cards`,String(c),!1,c===s)})),o()}t.onchange=s=>s.target===n?o():r(),r()}function _t(){let e=i.shoe,t=`${e.remaining.length} cards left \xB7 ${F(e).left.toFixed(3)} decks`,n=(a,o)=>`<div class="stepper"><label for="${a}">${o}</label>
    <button type="button" data-step="-1" aria-label="Decrease ${o}">${h("minus")}</button>
    <input type="text" inputmode="numeric" id="${a}" name="${a}" value="0" pattern="(\\+|-)?[0-9]+" required aria-label="${o}" autocomplete="off">
    <button type="button" data-step="1" aria-label="Increase ${o}">${h("plus")}</button></div>`;P("Check your counts",`
    <div class="shoe-picture compact">${ie(e)}</div>
    ${i.settings.showDecksLeft?`<p>${t}</p>`:`<details><summary>Check decks left</summary><p>${t}</p></details>`}
    <form id="count-form">${n("running","Running count")}${n("trueCount","True count")}
    <p class="fine">Round to the nearest whole number, away from zero on ties. Use \u2212 to go below zero.</p>
    <button class="primary fill" type="submit">Check answers</button></form>`,"quiz")}function Jt(){let e=i.shoe,t=F(e),n=e.check.running===t.running&&e.check.trueCount===t.trueCount;P(n?"Both counts correct":"Review your counts",_e(e)+`<button data-do="ack-count" class="primary fill">${Q(e)?"Finish shoe":"Continue"} ${h("next")}</button>`,"count-result",!0)}function W(e,t,n){return`<button class="setting" data-setting="${e}" role="switch" aria-checked="${i.settings[e]}"><span>${t}<small>${n}</small></span><span class="switch"></span></button>`}function lt(){return W("showDecksLeft","Show exact decks left","Turn off to estimate by sight in Counting and during count checks.")}var va={idle:"",checking:"Checking for updates\u2026",latest:"You\u2019re up to date.",ready:"Update ready. Your hand and progress will carry over.",offline:"You\u2019re offline. Reconnect to check for updates.",failed:"Couldn\u2019t check for updates. Try again in a moment."};function Xt(e){ot=e;let t=e==="ready";g("#header").toggleAttribute("data-update-ready",t);let n=f.querySelector('[data-do="check-update"]');n&&(n.disabled=e==="checking",n.querySelector("span").textContent=t?"Reload to update":"Check for updates",g("#update-message").textContent=va[e])}function Vt(){re(i),!(!g("#warning").hidden&&!confirm("Storage is unavailable. Reload and lose unsaved progress?"))&&location.reload()}function wa(){P("Settings",`
    ${W("alwaysShowTotals","Show totals","When off, tap any hand to check its total, or tap the deck for your active hand.")}
    ${W("pacedDealer","Reveal dealer cards one at a time","After your last hand, tap the table to reveal the next card early and restart the timer.")}
    <div class="dealer-delay">
      <div class="line"><label for="dealer-seconds">Time per card</label><output id="dealer-time" for="dealer-seconds"></output></div>
      <input id="dealer-seconds" type="range" min="0.5" max="10" step="0.5" value="${i.settings.dealerSeconds}">
      <div class="line" aria-hidden="true"><small>Faster \xB7 0.5s</small><small>10s \xB7 Slower</small></div>
    </div>
    ${W("showBustChance","Dealer bust chance","Show a fresh-shoe estimate with the dealer\u2019s upcard value until the hole card turns over.")}
    ${W("highlightPlay","Highlight recommended play","Mark every play automatically. When off, revealing a hand marks just that play on the chart.")}
    ${lt()}
    ${W("sound","Sound effects","Play a tone after each decision.")}
    ${W("auto","Auto replay","Deal again after a perfect Practice round.")}
    <button class="setting" data-do="guide">How to play ${h("book")}</button>
    <button class="setting" data-do="payout">Blackjack pays 3 to 2 ${h("help")}</button>
    ${Le?`<button class="setting" data-do="check-update"><span>Check for updates</span>${h("refresh")}</button>
    <small id="update-message" role="status"></small>`:""}
    <button class="setting" data-do="offline">Offline and installation ${h("cloud")}</button>
    <p class="fine">Press and hold a table control to see what it does.</p>
    <p class="fine">American rules \xB7 Dealer hits soft 17 \xB7 10 practice chips per hand</p>`,"settings");let e=g("#dealer-seconds");function t(){let n=e.value+(e.valueAsNumber===1?" second":" seconds");g("#dealer-time").textContent=n,e.setAttribute("aria-valuetext",n)}t(),e.oninput=()=>{i.settings.dealerSeconds=e.valueAsNumber,t(),re(i)},Xt(ot)}function ka(){P("Practice hands",`<form id="filters">
    <p>Mix hand types or focus on one.</p>
    ${Object.entries(te).map(([e,t])=>`<label class="setting">${t}<input type="checkbox" name="filter" value="${e}" ${i.filters.includes(e)?"checked":""}></label>`).join("")}
    <p class="error" role="alert"></p><button type="submit" class="primary fill">Apply and deal</button></form>`)}function It(e=!0){if(!e&&i.reviewOnly)return i.reviewOnly=!1,ye();if(!I(i.stats).length)return z("Review mistakes","<p>No missed hands yet. Once you miss a play, it will return in Practice. You can also use this button to focus on missed hands until you get each one right three times.</p>");i.reviewOnly=!0,ye()}function Je(e){if(e==="count"&&!i.shoe)return Wt();be(),R.clear(),i.mode=e,E(),g("#live").textContent=ve()}function ea(e=!1){ce.matches?(S&&be(),Ae=!Ae,_()):(S&&(be(),_()),P("",We(i,R,e?"tap":"keyboard"),"chart"))}function $a(e){let t=e.target.closest("button"),n=t.dataset.hand;R.has(n)?R.delete(n):R.add(n),_();let a=g(`.peek[data-hand="${n}"]`),o=n==="dealer"?"Dealer":"Hand "+n,r=a.querySelector(".bust-chance")?.textContent;g("#live").textContent=`${o} total ${a.querySelector("b")?.textContent||"hidden"}.`+(r?` Fresh-shoe estimate, ${r}.`:""),e.detail||(t.classList.contains("deck")?g("button.deck"):a).focus({preventScroll:!0})}var xa={home:()=>Je(i.mode),practice:()=>Je("practice"),count:()=>Je("count"),shoe:Wt,"shoe-info":()=>{let e=i.shoe;P(`${e.decks}-deck shoe`,Ot(e)+lt()+'<button class="primary fill" data-do="close">Back to table</button>')},stats:()=>{S=!0,_(),window.scrollTo(0,0)},chart:e=>ea(e.detail>0),peek:$a,"dealer-card":Ee,"check-update":()=>ot==="ready"?Vt():void Le?.(),reload:Vt,settings:wa,filter:ka,review:()=>It(!1),"review-all":()=>It(),sound:()=>{i.settings.sound=!i.settings.sound,E(),st(!0)},auto:()=>{i.settings.auto=!i.settings.auto,E()},skip:ye,custom:()=>P("Custom hand",`
    <form id="custom"><p>Separate card ranks with commas. Use A, 2\u201310, J, Q or K.</p>
    <label>Your cards<input name="player" placeholder="A, 7" required autocapitalize="characters" maxlength="40" autocomplete="off"></label>
    <label>Dealer upcard<input name="dealer" placeholder="9" required autocapitalize="characters" maxlength="6" autocomplete="off"></label><small>Optionally add a second dealer card to set the hidden card.</small>
    <p role="alert" class="error"></p><button class="primary fill" type="submit">Deal hand</button></form>`),ack:()=>at(i.correction.best,i.correction.choice),original:()=>at(i.correction.choice,i.correction.choice),"ack-count":()=>{i.countFeedback=!1,A(),re(i),He()},next:He,quiz:_t,close:A,guide:()=>z("How to play",qt,"guide"),"count-help":()=>z("Hi-Lo counting",Te,"guide"),bet:()=>z("Bet and bankroll",Zt(i)),payout:()=>z("Blackjack pays 3 to 2",Me,"guide"),"show-count":()=>z("Current count",_e(i.shoe)),offline:()=>z(nt,`<p>Open this page in Safari. Tap Share, choose Add to Home Screen and enable Open as Web App.</p>
    <p>Launch from your Home Screen once while connected and wait for \u201COffline ready\u201D. Then you can play in airplane mode.</p>
    ${Le?"<p>Updates download automatically. Tap \u201CUpdate ready\u201D to reload when it suits you, or use Check for updates in Settings.</p>":""}
    <p>Stats and cards stay in this browser\u2019s local storage. Removing website data clears them. Home Screen apps can have separate storage from Safari.</p>`),reset:()=>P("Reset stats?",'<p>Clear decisions, count scores and review hands, and return your bankroll to 1,000 chips? Your settings will stay the same.</p><button class="primary fill" data-do="clear">Reset stats</button>'),clear:()=>{i.stats=$e(),i.countStats={checks:0,running:0,trueCount:0},i.net=0,i.previousShoesNet=0,i.shoe&&(i.shoe.net=0),i.reviewOnly=!1,A(),E()}};Xe.addEventListener("click",e=>{let t=e.target;t.closest(".felt.dealer-turn")&&!t.closest("button")&&Ee()});document.addEventListener("click",e=>{let t=e.target.closest("button");if(!t||t.disabled)return;let{do:n,move:a,practice:o,step:r,setting:s}=t.dataset;if(n&&xa[n](e),a&&zt(a),o&&(i.reviewOnly=!1,it(I(i.stats)[Number(o)].deal,!0)),r){let c=t.parentElement.querySelector("input");c.value=String((Number(c.value)||0)+Number(r))}if(s){let c=s;i.settings[c]=!i.settings[c],t.setAttribute("aria-checked",String(i.settings[c])),c==="alwaysShowTotals"&&(R.clear(),g("#live").textContent=ve()),c==="pacedDealer"&&!i.settings.pacedDealer&&(v(i).dealerTurn&&R.delete("dealer"),De(i.practice),i.shoe&&De(i.shoe.round)),E()}});f.addEventListener("submit",e=>{e.preventDefault();let t=e.target,n=new FormData(t);if(t.id==="filters"){let a=n.getAll("filter");if(!a.length){g(".error").textContent="Select at least one hand type.";return}i.filters=a,i.reviewOnly=!1,ye()}if(t.id==="custom")try{let a=pt(String(n.get("player")),String(n.get("dealer")));i.reviewOnly=!1,it(a)}catch(a){g(".error").textContent=a.message}if(t.id==="shoe-form"&&Kt(Number(n.get("decks")),Number(n.get("cutCards"))),t.id==="count-form"){let a=i.shoe,o=F(a);a.check={running:Number(n.get("running")),trueCount:Number(n.get("trueCount"))};let r=a.check.running===o.running,s=a.check.trueCount===o.trueCount;i.countStats.checks++,r&&i.countStats.running++,s&&i.countStats.trueCount++,i.countFeedback=!0,E(),Jt(),st(r&&s)}});var ta=()=>!!(i.correction||i.countFeedback),dt=()=>f.open&&(f.dataset.kind==="chart"||f.dataset.kind==="guide");f.addEventListener("cancel",e=>{e.preventDefault(),ta()||A()});f.addEventListener("click",e=>{if(ta())return;let t=e.target;if(dt()&&!t.closest("button, summary, a")&&!window.getSelection()?.toString()){A();return}if(t!==f)return;let n=f.getBoundingClientRect();(e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom)&&A()});var Re;f.addEventListener("touchstart",e=>{let t=e.touches[0];Re=dt()&&e.touches.length===1?{x:t.clientX,y:t.clientY,top:f.scrollTop<=0,fits:f.scrollHeight<=f.clientHeight}:void 0},{passive:!0});f.addEventListener("touchcancel",()=>{Re=void 0});f.addEventListener("touchend",e=>{let t=Re;if(Re=void 0,!t||!dt()||e.touches.length)return;let n=e.changedTouches[0],a=Math.abs(n.clientX-t.x),o=n.clientY-t.y,r=a>=56&&a>Math.abs(o)*1.2,s=Math.abs(o)>=64&&Math.abs(o)>a*1.2&&(o>0?t.top:t.fits);(r||s)&&(e.cancelable&&e.preventDefault(),A())},{passive:!1});document.addEventListener("keydown",e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;let t=e.key.toUpperCase();if(f.open){f.dataset.kind==="chart"&&t==="C"&&A();return}if(S)return;Object.hasOwn($,t)&&zt(t),t==="C"&&ea();let n=v(i);t===" "&&(n.dealerTurn||n.finished)&&!(e.target instanceof HTMLButtonElement)&&(e.preventDefault(),n.dealerTurn?Ee():He())});ce.addEventListener("change",()=>{f.dataset.kind==="chart"&&ce.matches&&A(),Ae=ce.matches&&Ft.matches,_()});document.addEventListener("visibilitychange",rt);_(!0);i.correction?Gt():i.countFeedback&&Jt();function Qt(e){nt=e,g("#offline-status").textContent=e}location.protocol!=="file:"&&("serviceWorker"in navigator?Le=Nt(Qt,Xt):Qt("Online only"));})();
