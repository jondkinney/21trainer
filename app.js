"use strict";(()=>{var R=["2","3","4","5","6","7","8","9","10","J","Q","K","A"],_=["spades","hearts","diamonds","clubs"],J={hard:"Hard hands",soft:"Soft hands",pairs:"Pairs"},w={H:"Hit",S:"Stand",D:"Double",P:"Split"};function m({rank:t}){return t==="A"?11:Number(t)||10}function ae(t,e){let o=t.rank==="A"?1:m(t),n=Array.from({length:11},(r,s)=>e*(s===10?16:4));n[o]--;function a(r,s,i=!1){if(r>21)return 1;if(s&&r<=11?r+10>17:r>=17)return 0;let u=0,l=0;for(let p=1;p<=10;p++){if(!n[p]||i&&(o===1&&p===10||o===10&&p===1))continue;let b=n[p]--;u+=b,l+=b*a(r+p,s||p===1),n[p]++}return l/u}return a(o,o===1,!0)}function $(t,e=!0){let o=t.reduce((s,i)=>s+m(i),0),n=t.filter(s=>s.rank==="A").length;for(;o>21&&n;)o-=10,n--;let a=e&&t.length===2&&m(t[0])===m(t[1]),r=a?"pairs":n?"soft":"hard";return{total:o,soft:n>0,category:r,value:a?m(t[0]):o}}function ct({category:t,value:e}){return t==="pairs"?"Pair of "+(e===11?"aces":e+"s"):(t==="hard"?"Hard ":"Soft ")+e}function vt(t,e,o=!0,n=6){let a=t.value,r=u=>({action:"H",reason:u}),s=u=>({action:"S",reason:u}),i=u=>({action:"P",reason:u});function d(u){return o?{action:"D",reason:u}:t.category==="soft"&&a>=18?s("Doubling is unavailable. Keep your strong soft total."):r("Doubling is unavailable. Draw another card to improve your hand.")}if(t.category==="pairs"){if(n===1){if(a===7&&e===10)return s("Two of the four sevens are already in your hand, so there are fewer ways to draw to 21. In single deck, keep this 14 against a ten.");if(a===9&&e===11)return i("The dealer has ruled out blackjack. With one deck and doubling after a split, playing two nines has a slight edge over keeping 18 here.");if(a===4&&e===4||a===3&&e===8)return i("Splitting gives you two chances to start a hand you can double. That tips this close single-deck decision toward splitting.")}if(a===11)return i("Each ace can start a strong hand with just one more card.");if(a===10)return s("Keep 20 together. Very few hands can beat it.");if(a===9)return e===7?s("Keep 18 against a 7. You already beat a likely dealer total of 17."):e>=10?s("Keep 18 against this strong upcard. A split puts both hands at risk."):i("Split nines against 2 through 6, 8 or 9. Two chances to make 19 are worth more here than keeping 18.");if(a===8)return i("Break up a hard 16 into two hands starting at 8. Each can become 18 with a ten-value card.");if(a===5)return e<10?d("Together your fives make 10. A ten-value draw makes 20, so double the strong hand instead of starting two weak ones."):r("Your fives make a strong starting total of 10. Hit to improve it without putting a second stake up against a ten or ace.");let u=a===4?n===1?4:5:2,l=7;return a===4&&(l=6),a===6&&n>2&&(l=6),(a===7&&n<=2||a===3&&n===1)&&(l=8),e>=u&&e<=l?i(a<5?`Split ${a}s against ${u} through ${l}. You get two chances to build a hand you can double.`:`Splitting breaks up a weak ${a*2}. Against ${u} through ${l}, two hands starting at ${a} are worth more.`):r(a<5?`You can safely draw to ${a*2}. Splitting would put a second stake on another low card against this upcard.`:`The dealer has a strong upcard. Hit to improve your ${a*2} without risking another stake on a second hand.`)}if(t.category==="soft"){if(a>=19)return a===19&&e===6?d("A 6 puts the dealer at risk of busting. Your ace makes the draw safe, and a ten-value card would still leave you with 19."):s("A soft 19 or higher is strong enough to keep here.");if(a===18)return e>=9?r("Against 9, 10 or ace, soft 18 needs help. The ace protects you from busting."):n===1&&e===2?s("In single deck, keep soft 18 against a 2."):e<=6?d("The dealer is vulnerable and your ace gives you a safe draw."):s("A ten under that upcard would give the dealer 17 or 18. Keep your 18 rather than risk turning it into a weaker hard hand.");let u=a>=15||a===14&&n<=2||n===1,l=a===17?n===1?2:3:u?4:5;return e>=l&&e<=6?d(`The ace gives you flexibility. Double soft ${a} against ${l} through 6.`):r("The ace can drop to 1, so one more card cannot bust this soft hand.")}return a>=17?s("On hard 17 or higher, the risk of busting outweighs the chance of improving."):a>=12?e>=(a===12?4:2)&&e<=6?s(`A ten would bust your ${a}. The dealer has to draw on 16 or less, so let them take that risk with this weak upcard.`):r(`Standing on ${a} only wins if the dealer busts. That happens too rarely against this upcard, so take a chance to improve.`):n===1&&a===8&&(e===5||e===6)?d("With a single deck, double hard 8 against 5 and 6."):n<=2&&a===9&&e===2?d("With one or two decks, double hard 9 against 2 through 6."):a===11||a===10&&e<=9||a===9&&e>=3&&e<=6?d(`One card cannot bust your ${a}, and a ten would make ${a+10}. You have enough of an advantage to double here.`):r("You cannot bust on the next card. Improve your total without doubling.")}var Rt=4;function Y(t){return t.splitsLeft??(t.afterSplit?0:Rt)}function L(t){return t[Math.floor(Math.random()*t.length)]}function P(t=L(R)){return{rank:t,suit:L(_)}}function Pt(t){let e;if(t==="pairs"){let o=L(R);e=[P(o),P(o)]}else if(t==="soft")e=[P("A"),P(L(R.slice(0,8)))];else{let o=P(L(R.slice(0,-1))),n=R.filter(a=>a!=="A"&&m({...o,rank:a})!==m(o));e=[o,P(L(n))]}return e[0].suit===e[1].suit&&(e[1].suit=L(_.filter(o=>o!==e[0].suit))),{cards:e,up:P(),afterSplit:!1}}function se(t,e){let o=r=>{let s=r.trim().toUpperCase().split(/[,\s]+/);if(!s.every(i=>R.includes(i)))throw Error("Enter ranks from 2 to 10, J, Q, K or A.");return s},n=o(t).map(r=>P(r)),a=o(e);if(a.length>2)throw Error("Enter the dealer upcard and an optional hole card.");if(n.length<2||$(n).total>=21&&!V(n))throw Error("Choose at least two player cards with a total below 21, or a natural blackjack.");return{cards:n,up:P(a[0]),hole:a[1]?P(a[1]):void 0,afterSplit:!1}}function Et(t){let e=t.dealer.concat(...t.hands),o=[];for(let n of R)for(let a of _){let r=e.filter(s=>s.rank===n&&s.suit===a).length;for(let s=r;s<t.decks;s++)o.push({rank:n,suit:a})}return L(o)}function X(t,e=!1,o){let n={dealer:[t.up],decks:t.decks??6,bets:[10],hands:[t.cards.slice()],index:0,afterSplit:t.afterSplit,splitsLeft:Y(t),mistakes:0,decisions:0,last:null,finished:!1,review:e,lastCorrect:!1};if(o)return n.dealer.push(o),n.finished=V(n.dealer)||$(t.cards).total===21,n;let a=Et(n);for(;m(a)+m(t.up)===21;)a=Et(n);return n.dealer.push(a),V(t.cards)&&!t.afterSplit&&(n.finished=!0),n}function Q(t){return{cards:t.hands[t.index].slice(),up:t.dealer[0],decks:t.decks,afterSplit:t.afterSplit,splitsLeft:Y(t)}}function C(t){return $(t.cards,Y(t)>0)}function tt(t){return vt(C(t),m(t.up),t.cards.length===2,t.decks)}function lt(t,e){if(t.finished)return!1;let o=Q(t);return e==="P"?C(o).category==="pairs":o.afterSplit&&o.cards[0].rank==="A"?e==="S":e!=="D"||o.cards.length===2}function ze(t){let e=t.hands[t.index];return t.afterSplit&&e[0].rank==="A"?e[1].rank==="A"&&Y(t)>0:$(e).total<21}function re(t,e,o=Et,n=e){if(!lt(t,e))throw Error("Unavailable action");t.lastCorrect=tt(Q(t)).action===n,t.lastCorrect||t.mistakes++,t.decisions++,t.last=e;let a=t.hands[t.index];if(e==="P"){let r=t.index;t.splitsLeft=Y(t)-1,t.afterSplit=!0,t.bets.splice(r,0,t.bets[r]),t.hands.splice(r,1,[a[0]],[a[1]]),t.hands[r].push(o(t)),t.hands[r+1].push(o(t))}else e==="D"&&(t.bets[t.index]*=2),(e==="H"||e==="D")&&a.push(o(t)),e!=="H"&&t.index++;for(;t.index<t.hands.length&&!ze(t);)t.index++;if(!(t.index<t.hands.length)&&(t.finished=!0,t.index=t.hands.length-1,!t.hands.every(r=>$(r).total>21)))for(;;){let{total:r,soft:s}=$(t.dealer);if(r>17||r===17&&!s)break;t.dealer.push(o(t))}}function V(t){return t.length===2&&$(t).total===21}function et(t){if(!t.finished)return[];let e=$(t.dealer).total;return t.hands.map((o,n)=>{let a=t.bets[n],r=$(o).total,s=!t.afterSplit&&V(o);return V(t.dealer)?s?0:-a:s?a*1.5:r>21?-a:e>21||r>e?a:r===e?0:-a})}function kt(){return{right:0,wrong:0,streak:0,best:0,matchups:{},recent:[]}}function wt(t){let{category:e,value:o}=C(t);return[e,o,m(t.up),tt(t).action,t.cards.length===2?"opening":"draw"].join("-")}function ie(t,e,o){let n=tt(e).action,a=t.matchups[wt(e)]??={deal:e,right:0,wrong:0,run:0,due:null,last:0},r=t.right+t.wrong+1;a.last=r,n===o?(t.right++,t.best=Math.max(t.best,++t.streak),a.right++,a.due!==null&&(a.run++,a.due=a.run===3?null:r+(a.run===1?6:14))):(t.wrong++,t.streak=0,a.deal=e,a.wrong++,a.run=0,a.due=r+2);let s={deal:e,choice:o,best:n};return t.recent.unshift(s),t.recent.length=Math.min(t.recent.length,40),s}function I(t){return Object.values(t.matchups).filter(e=>e.due!==null).sort((e,o)=>e.due-o.due||e.last-o.last)}function ce(t,e,o,n){let a=I(t),r=o?a:a.filter(d=>d.due<=t.right+t.wrong&&e.includes(C(d.deal).category)),s=d=>!n||wt(d)!==wt(n),i=r.find(d=>s(d.deal))??(o?r[0]:void 0);if(i)return{deal:i.deal,review:!0};for(let d=0;d<40;d++){let u=Pt(L(e));if(s(u)&&t.matchups[wt(u)]?.due==null)return{deal:u,review:!1}}return{deal:Pt(L(e)),review:!1}}var le="21trainer:v1",jt=1e3,de={auto:!1,sound:!0,alwaysShowTotals:!1,showBustChance:!0,highlightPlay:!1,showDecksLeft:!0};function We(){return{settings:{...de},filters:["hard","soft","pairs"],reviewOnly:!1,mode:"practice",practice:X({cards:[{rank:"8",suit:"spades"},{rank:"8",suit:"hearts"}],up:{rank:"6",suit:"diamonds"},afterSplit:!1}),shoe:null,stats:kt(),countStats:{checks:0,running:0,trueCount:0},net:0,previousShoesNet:0,correction:null,countFeedback:!1}}function ue(t){return jt+t.net+t.previousShoesNet+(t.shoe?.net??0)}function k(t){return t.mode==="count"?t.shoe.round:t.practice}function he(){document.getElementById("warning").hidden=!1}function pe(){try{let t=localStorage.getItem(le);if(t){let e=JSON.parse(t);if(e.practice?.hands?.length&&e.stats?.matchups&&e.filters?.length&&(e.mode==="practice"||e.shoe?.round)){let{totals:o,...n}=e.settings??{};return{previousShoesNet:0,...e,settings:{...de,...n}}}}}catch{he()}return We()}function dt(t){try{localStorage.setItem(le,JSON.stringify(t))}catch{he()}}var ht=t=>Math.max(22,t*13);function Bt(t){let e=Array.from({length:t*4-1},(o,n)=>(n+1)*13);return t===1&&e.splice(1,0,ht(1)),e}function fe(t,e=ht(t)){if(!Number.isInteger(t)||t<1||t>6)throw Error("Choose 1 to 6 decks");if(!Bt(t).includes(e))throw Error("Choose a cut within the shoe");let o=[];for(let n=0;n<t;n++)for(let a of _)for(let r of R)o.push({rank:r,suit:a});for(let n=o.length-1;n>0;n--){let a=Math.floor(Math.random()*(n+1));[o[n],o[a]]=[o[a],o[n]]}return{decks:t,cutCards:e,remaining:o,round:Zt(o,t),check:null,net:0}}function Zt(t,e){let[o,n,a,r]=t.splice(0,4);return X({cards:[o,a],up:n,afterSplit:!1,decks:e},!1,r)}function pt(t){let e=t.remaining.length,o=t.cutCards??ht(t.decks),n=Math.max(0,e-o);return{left:e,beforeCut:n,behindCut:e-n}}function U(t){if(!pt(t).beforeCut)return!0;let e=t.remaining;if(e.length<6)return!0;let o=m(e[0]),n=o===m(e[2]),r=n&&(o===m(e[4])||o===m(e[5]))?Rt+1:n?2:1;return e.reduce((i,d)=>i+(d.rank==="A"?1:m(d)),0)<=r*30+26}function ut(t){let e=m(t);return e<=6?1:e<=9?0:-1}function F(t){let e=t.round.finished?0:ut(t.round.dealer[1]),o=-t.remaining.reduce((s,i)=>s+ut(i),0)-e||0,n=t.remaining.length/52,a=o/n,r=Math.sign(a)*Math.round(Math.abs(a))||0;return{running:o,trueCount:r,left:n,exact:a}}function $t(t,e){let o=k(e),n=Y(o),a=o.afterSplit&&o.hands[o.index][0].rank==="A",r={auto:e.settings.auto?"Turn off automatic deals and wait for Next hand after every round.":"Automatically deal the next hand after a perfect round. Mistakes always pause for review.",review:e.reviewOnly?"Return to your selected hand types. Your review progress is saved.":"Practice only the hands you missed. Get a matchup right three times in a row to clear it.","review-all":"Practice all missed matchups, including ones outside your current filters.",filter:"Choose hard hands, soft hands, pairs or a mix for your next deals.",custom:"Set your own cards and the dealer\u2019s upcard to practice a specific decision.",skip:"Deal a different hand. Choices already graded stay in your stats.",practice:"Train basic strategy with a mix of fresh hands and spaced reviews.",count:e.shoe?"Resume your saved shoe and keep counting.":"Practice running and true counts in a shuffled shoe of 1 to 6 decks.",chart:e.settings.highlightPlay?"Show or hide the strategy chart. The marked square shows the recommended play.":"Look up your hand on the chart. Reveal a player hand to highlight its recommended play.",peek:"Show or hide this hand\u2019s total and chart hint for this decision.",stats:"See right and wrong decisions, review hands, streaks and count accuracy.",sound:e.settings.sound?"Mute the feedback tones.":"Play a tone after each answer.",settings:"Change hand totals, chart hints, sounds and automatic dealing, or read the guide.",offline:"Check offline availability and learn how to install the app on your Home Screen.","check-update":"Check for a new version or reload a downloaded update. Your hand and progress are saved.",reload:"Reload 21 Trainer with the downloaded update. Your hand and progress are saved.",guide:"Learn the rules, how to read the chart and how coaching works. Tap or swipe the guide to dismiss it.",payout:"See how a 10-chip stake pays 15 chips in profit on a natural blackjack.",shoe:"Choose the decks and cut card. A new shoe resets the count and keeps your bankroll.",bet:"See each hand\u2019s bet and your practice bankroll. Splits and doubles increase the total bet.","shoe-info":"Inspect the shoe and see how many cards remain before and behind the yellow cut card.","count-help":"Learn Hi-Lo card values and how to calculate the true count.","show-count":"Reveal the current running count and true count without recording an answer.",quiz:"Test both counts before the next deal. Each answer is scored separately.",next:e.mode==="count"&&e.shoe&&U(e.shoe)?"Shuffle with the same deck count and cut card. Your bankroll carries over.":"Deal the next round.",ack:"Apply the recommended move to these cards. Your first answer stays in your stats.",original:"Play out your original move and keep receiving coaching on later decisions.",reset:"Review what will be erased before resetting your stats.",H:a?"A split ace gets one draw. You can stand or split the aces again.":"Take one more card. Going over 21 busts this hand.",S:"Keep your total and finish this hand. Any other hands still get their turns.",D:a?"You can\u2019t double on a split ace.":"Double the stake and take exactly one last card. Only available on two cards.",P:n===0?"No splits left this round. Play this hand by its total.":"Separate two equal-value cards into two hands. Each split adds a 10-chip stake. "+(n===1?"One split left.":n+" splits left.")};for(let s of t.querySelectorAll("button")){let i=s.dataset.practice?"Replay this missed matchup with the same cards and rules.":s.dataset.hand==="dealer"?e.settings.showBustChance&&!o.finished?"Show or hide the upcard value and dealer bust chance. The estimate uses a fresh shoe, independent of the count.":"Show or hide the value of the dealer\u2019s face-up cards. The hidden card stays hidden.":s.matches('button.deck[data-do="peek"]')?"Show or hide the active hand\u2019s total and chart hint without drawing a card.":r[s.dataset.move??s.dataset.do??""];i&&s.setAttribute("aria-description",i)}}function ge(){let t=document.createElement("div");t.id="control-tip",t.className="tooltip",t.setAttribute("role","tooltip");let e=null,o=null,n=0,a=null,r=null,s=!1,i=l=>l.target.closest?.("[aria-description]");function d(){clearTimeout(n),e?.removeAttribute("aria-describedby"),t.remove(),e=null,a=null}function u(l){if(!l.isConnected)return;e=l,t.textContent=l.getAttribute("aria-description");let p=l.closest("dialog")||document.body;p.append(t),l.setAttribute("aria-describedby",t.id);let b=(l.closest(".player,.house")??l).getBoundingClientRect(),D=p===document.body?{left:0,right:innerWidth}:p.getBoundingClientRect(),g=(b.left+b.right)/2,B=Math.max(D.left+10,Math.min(g-t.offsetWidth/2,D.right-t.offsetWidth-10)),x=b.top>t.offsetHeight+18;t.classList.toggle("above",x),t.style.left=B+"px",t.style.top=(x?b.top-t.offsetHeight-9:b.bottom+9)+"px",t.style.setProperty("--tip-x",g-B+"px")}return document.addEventListener("pointermove",l=>{if(l.pointerType!=="mouse"||l.buttons)return;let p=i(l);!p||p===o||(o=p,d(),n=window.setTimeout(()=>u(p),400))}),document.addEventListener("pointerout",l=>{if(l.pointerType!=="mouse")return;let p=i(l);p&&!p.contains(l.relatedTarget)&&(o=null,clearTimeout(n),n=window.setTimeout(d,150))}),t.onpointerenter=()=>clearTimeout(n),t.onpointerleave=d,document.addEventListener("pointerdown",l=>{s=!1,r=null,d();let p=i(l);!p||!l.isPrimary||l.pointerType==="mouse"||(a={id:l.pointerId,x:l.clientX,y:l.clientY},n=window.setTimeout(()=>{r=p,u(p)},460))}),document.addEventListener("pointermove",l=>{a?.id===l.pointerId&&Math.hypot(l.clientX-a.x,l.clientY-a.y)>10&&d()}),document.addEventListener("pointerup",()=>{a&&clearTimeout(n),a=null}),document.addEventListener("pointercancel",d),document.addEventListener("contextmenu",l=>{i(l)&&(a||r)&&l.preventDefault()}),document.addEventListener("click",l=>{r&&r===i(l)?(r=null,l.preventDefault(),l.stopImmediatePropagation()):d()},!0),document.addEventListener("keydown",l=>{s=l.key==="Tab",r=null,l.key==="Escape"&&e&&(l.preventDefault(),l.stopImmediatePropagation()),d()},!0),document.addEventListener("focusin",l=>{let p=i(l);s&&p&&l.target===p&&u(p)}),document.addEventListener("focusout",l=>{l.target===e&&s&&d()}),window.addEventListener("scroll",d,!0),window.addEventListener("resize",d),d}var Ot=(t,e)=>Array.from({length:t},(o,n)=>`<g transform="rotate(${n*360/t})">${e}</g>`).join(""),_e={spades:"M0 -10C-3 -5 -10 -2 -10 3A5.4 5.4 0 0 0 -1 6Q-1 9 -4 10H4Q1 9 1 6A5.4 5.4 0 0 0 10 3C10 -2 3 -5 0 -10Z",clubs:"M-3 -1A5.4 5.4 0 1 1 3 -1A5.2 5.2 0 1 1 1 6Q1 9 4 10H-4Q-1 9 -1 6A5.2 5.2 0 1 1 -3 -1Z",diamonds:"M0 -11Q4 -4 9 0Q4 4 0 11Q-4 4 -9 0Q-4 -4 0 -11Z",hearts:"M0 -5C-4 -13 -14 -7 -9 1Q-7 4 0 11Q7 4 9 1C14 -7 4 -13 0 -5Z"},me=`<svg width="0" height="0" style="position:absolute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${Object.entries(_e).map(([t,e])=>`<path id="${t}" d="${e}"/>`).join("")}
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
</svg>`;function nt(t){let{left:e,beforeCut:o}=pt(t);return qt(t.decks,e,o)}var Yt=5;function qt(t,e,o){let a=e*44/52,r=o*44/52,s=t*44+27,i=1.12,d="scale(1 .8)",u=`matrix(1 ${-i} 0 .8 120 0)`,l=`matrix(1 ${-i} 1 0 0 0)`,p=E=>`translate(${E} ${-E*i})`,b=Yt*Math.PI/180,D=Math.cos(b)+i*Math.sin(b),g=i*Math.cos(b)-Math.sin(b),B=156+(s+8)*D,x=-5-(s+8)*g,Z=157-x;return`<svg class="shoe-art" viewBox="-24 ${x} ${B} ${Z}" style="--shoe-ratio:${B/Z}" aria-hidden="true">
  <g transform="rotate(${Yt})">
    <g transform="${p(s)}">
      <rect transform="${d}" x="-3" y="-6" width="129" height="180" rx="6" fill="#0b1519" stroke="#729497" stroke-width="3"/>
    </g>
    <g transform="${u}">
      <rect x="-3" y="1" width="${s+8}" height="163" rx="5" fill="#122024" stroke="#334349" stroke-width="3"/>
      <rect x="0" y="0" width="${a}" height="168" fill="url(#card-edges)"/>
      <rect width="${a}" height="168" fill="url(#shoe-shade)"/>
      <path d="M${a} 0h19l7 158h-26Z" fill="url(#shoe-base)" stroke="#0b171e" stroke-width="2"/>
      <circle cx="${a+9}" cy="22" r="5" fill="#a9babe" stroke="#374447" stroke-width="3"/>
    </g>
    <g transform="${l}">
      <rect y="-6" width="${s+6}" height="126" rx="4" fill="#34444c" stroke="#819397" stroke-width="2.6"/>
      <rect width="${s}" height="120" rx="4" fill="#111c22"/>
      <path d="M1 11H${s}M1 109H${s}" stroke="#516067" stroke-width="4"/>
      <path d="M1 24H${s}M1 96H${s}" stroke="#081318" stroke-width="7"/>
      <rect width="${a}" height="120" fill="url(#card-edges)"/>
      <rect width="${a}" height="120" fill="url(#paper-light)"/>
      <rect x="${a}" y="1" width="20" height="118" rx="3" fill="#263237" stroke="#0b1619" stroke-width="2"/>
      <rect x="${a+3}" y="13" width="15" height="94" rx="6" fill="url(#roller)" stroke="#0e2229" stroke-width="1.4"/>
    </g>
    <g transform="${u}">
      <path d="M-3 6Q-3 0 3 0H${s}v165H-3Z" fill="url(#shoe-glass)" stroke="#d9ffff" stroke-opacity=".58" stroke-width="2"/>
      <path d="M1 9H${s-2}M${s-4} 6v146" fill="none" stroke="#e9ffff" stroke-width="3" stroke-opacity=".36"/>
    </g>
    <g transform="${p(r)}" stroke-linejoin="round">
      <path d="M-4 ${4*i}h120v136l8 ${-8*i}v-136H4Z" fill="#ffbd10" stroke="#a15c05" stroke-width="1.5"/>
      <path d="M-3 ${3*i}h120l6 ${-6*i}H3Z" fill="#ffdb43"/>
      <path d="M-1.5 ${1.5*i}h120v136" fill="none" stroke="#ffec89" stroke-width="2"/>
    </g>
    <g transform="${u}">
      <rect x="5" y="153" width="${s+2}" height="31" rx="3" fill="url(#shoe-base)" stroke="#050d10" stroke-width="2.5"/>
      <path d="M6 157H${s+3}M6 180H${s+3}" stroke="#aebdc2" opacity=".45" stroke-width="2"/>
      ${Array.from({length:t*2},(E,O)=>`<path d="M${(O+1)*44/2} 157v${O%2?20:9}" stroke="#ffedb4" stroke-width="${O%2?4.2:2.2}"/>`).join("")}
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
  </svg>`}function Je(t,e,o,n){let a=n===5?"#c82d41":n===25?"#118459":"#222932",r=-(o-1)*8;return`<g transform="translate(${t} ${e})" color="${a}">
    <ellipse rx="41" ry="31" cy="9" fill="#0005"/>
    ${Array.from({length:o},(s,i)=>`<use href="#chip" y="${-i*8}"/>`).join("")}
    <text transform="translate(0 ${r}) scale(1 .84)" text-anchor="middle" y="${n===5?11:8}"
      font-size="${n===5?32:n===25?23:17}" font-weight="900" letter-spacing="-1" fill="currentColor">${n}</text>
  </g>`}function be(t){let e=[100,25,5].map(o=>{let n=Math.floor(t/o);return t%=o,{value:o,count:n}}).filter(o=>o.count);if(e.length===1&&e[0].count>1){let o=Math.floor(e[0].count/2);e[0].count-=o,e.push({value:e[0].value,count:o})}return`<svg class="chips" aria-hidden="true" viewBox="0 -6 148 112">
    ${e.map(({value:o,count:n},a)=>Je(e.length===1?74:42+a*64,50+a*15,n,o)).join("")}
  </svg>`}var ye=`<svg class="print" viewBox="0 0 1000 118" aria-hidden="true">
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
</svg>`;function G(t,e,o,n=1){return`<use href="#${t}" transform="translate(${e} ${o}) rotate(${o>84?180:0}) scale(${n})"/>`}function Xe(t){let{rank:e,suit:o}=t;if(e==="A")return G(o,60,84,2.7);if(["J","Q","K"].includes(e))return tn(t);let n=Number(e);if(n<4)return[36,...n===3?[84]:[],132].map(s=>G(o,60,s,1.28)).join("");let a=n<6?[33,135]:n<9?[33,84,135]:[30,66,102,138],r=n===5||n===9?[84]:n===7?[58]:n===8||n===10?[57,111]:[];return a.map(s=>G(o,40,s,1.14)+G(o,80,s,1.14)).join("")+r.map(s=>G(o,60,s,1.1)).join("")}function tn({rank:t,suit:e}){let a=`<g stroke="#202330" stroke-width="1.8" stroke-linejoin="round">
    <path d="M25 80L54 55 78 67 95 88V95H25Z" fill="currentColor"/>
    <path d="M35 64Q36 45 44 32L75 34 80 70Q69 80 35 64" fill="${t==="Q"?"#e3b347":"#24364d"}"/>
    <path d="M53 34L52 46 47 53 52 54 54 64 64 65 64 71 76 63 69 54 69 36Z" fill="#ffeaca"/>
    <path d="M54 43L62 45M54 48H58M53 58H58" fill="none"/>
    ${t==="K"?'<path d="M51 55L63 59 69 48 68 66 54 74Z" fill="#253248"/>':""}
    ${t==="J"?'<path d="M37 36Q38 9 81 22L75 32Z" fill="currentColor"/><path d="M55 31Q63 12 81 13Q71 25 55 31" fill="#dfae44"/>':'<path d="M42 38L35 16 49 24 59 12 67 24 80 16 74 38Z" fill="#e3b347"/><path d="M39 30H76M59 19L62 25 59 29 56 25Z" fill="currentColor"/>'}
    <path d="M25 84L80 62 94 77 54 95Z" fill="#e4b04d"/>
    <path d="M31 88L81 67" stroke="#24364d" stroke-width="6" stroke-dasharray="4 3"/>
    <g stroke="none">${G(e,36,51,.82)}</g>
  </g>`;return`<rect x="25" y="11" width="70" height="146" rx="3" stroke="#1d2731" stroke-width="1.6" fill="#fff3d7"/>
    ${a}<g transform="rotate(180 60 84)">${a}</g>`}function Nt(t){if(!t)return'<svg class="card" viewBox="0 0 120 168" role="img" aria-label="Face down"><use href="#reverse"/></svg>';let e=["hearts","diamonds"].includes(t.suit),o=`<text transform="translate(15 27) scale(${t.rank==="10"?".72":".94"} 1)" text-anchor="middle"
      font-size="27" font-weight="720" letter-spacing="-1">${t.rank}</text>${G(t.suit,15,40,.72)}`;return`<svg class="card${e?" red":""}" viewBox="0 0 120 168" fill="currentColor" role="img" aria-label="${t.rank} of ${t.suit}">
    ${o}<g transform="rotate(180 60 84)">${o}</g>${Xe(t)}</svg>`}function Vt(t){return t===2?1.86:1+Math.min(.69*(t-1),2.2)}function Qt(t){let e=t.length,o=Vt(e),n=(o-1)/Math.max(e-1,1);return`<div class="fan" style="--span:${o}">
    ${t.map((a,r)=>{let s=r-(e-1)/2;return`<div class="slot" style="left:${r*n*100/o}%;transform:translateY(${e>2?Math.abs(s)*2:0}%) rotate(${s*2*Yt/Math.max(e-1,1)}deg)">${Nt(a)}</div>`}).join("")}
  </div>`}var en={play:'<rect x="8" y="4" width="12" height="16" rx="2" transform="rotate(12 14 12)"/><path d="M10 5L6 4a2 2 0 0 0-2 2L2 17q0 2 3 2l4 1M14 9l-2 3 2 3 2-3Z"/>',count:'<path d="M5 3v18M10 3v18M15 3v18M20 3v18M2 17L22 7"/>',grid:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 10v10M15 10v10"/>',stats:'<path d="M5 20v-7M12 20V4M19 20V9" stroke-width="3"/>',volume:'<path d="M11 4L5 9H2v6h3l6 5ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',mute:'<path d="M11 4L5 9H2v6h3l6 5ZM16 9l6 6m0-6-6 6"/>',settings:'<path d="M10 2h4l.7 2.6 2 1.2 2.6-.7 2 3.5-1.9 2v2.8l1.9 2-2 3.5-2.6-.7-2 1.2L14 22h-4l-.7-2.6-2-1.2-2.6.7-2-3.5 1.9-2v-2.8l-1.9-2 2-3.5 2.6.7 2-1.2Z"/><circle cx="12" cy="12" r="3.4"/>',cards:'<path d="M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',coins:'<ellipse cx="12" cy="6" rx="9" ry="3.5"/><path d="M3 6v12c0 4.7 18 4.7 18 0V6M3 10c0 4.7 18 4.7 18 0M3 14c0 4.7 18 4.7 18 0"/>',down:'<path d="M6 9l6 6 6-6"/>',refresh:'<path d="M3 11a9 9 0 1 1 3 8M3 5v6h6"/>',clock:'<path d="M3 11a9 9 0 1 1 3 8M3 5v6h6M12 7v6l3 2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',flame:'<path d="M12 22c-7 0-10-7-6-13 0 0 0 3 2 4-1-5 5-7 4-11 5 4 6 7 5 10 1 0 2-2 2-2 4 8-2 12-7 12Z"/><path d="M12 22q-5-1 0-8 6 7 0 8Z"/>',check:'<path d="M4 12l5 5L20 6"/>',cross:'<path d="M6 6l12 12M6 18L18 6"/>',close:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6m-6 0 6-6"/>',plus:'<path d="M12 4v16M4 12h16" stroke-width="2.6"/>',hit:'<path d="M7.5 13.5V3.8a1.8 1.8 0 0 1 3.6 0v7-2a1.7 1.7 0 0 1 3.4 0v2.8-1.3a1.7 1.7 0 0 1 3.4 0v2.3-1a1.6 1.6 0 0 1 3.2 0V15a7 7 0 0 1-7 7h-1.8a7 7 0 0 1-5.6-2.8l-3.6-4.8a1.85 1.85 0 0 1 2.7-2.5l1.7 1.6Z"/>',hand:'<g transform="translate(.8 3) scale(.84) rotate(-18 12 12)" stroke-width="2.1"><path d="M7 12V5a1.7 1.7 0 0 1 3.4 0v5-7a1.7 1.7 0 0 1 3.4 0v7-5a1.7 1.7 0 0 1 3.4 0v6-3a1.7 1.7 0 0 1 3.4 0v6a8 8 0 0 1-14 5L2 12q-.3-3.5 2.8-2L7 13Z"/></g><path d="M16.2 5.6q2 1 2.6 3.1M17.6 2.1q4 2 5 6.1M1.5 17.6q.8 2.3 3.2 3.3" stroke-width="1.55"/>',double:'<path d="M22 4h-2L14 2q-1.4-.4-3 0L6 3.5l-3.2 4a1.6 1.6 0 0 0 2.6 2l2.9-2.8 3.2-1M15 6.7 11 8a1.7 1.7 0 0 0 .5 3.4l5.3-.4c2.5 0 3-1.6 5.2-1.6"/><path d="M2.8 10.6q0-1.3 6.4-1.2m-6.4 1.2v2.7c0 2.4 11 2.4 11 0v-1.8M2.8 18.6v1.6c0 2.5 11 2.5 11 0v-1.6c0-2.2-11-2.2-11 0Z" stroke-width="1.7"/>',split:'<path d="M5.6 11.7 4.3 4.7a1.8 1.8 0 0 1 3.5-.8l2.3 7.5 2.1-8.1a1.8 1.8 0 0 1 3.5.8l-1.4 7.7v1.6-1.5a1.75 1.75 0 0 1 3.5 0v2.5-1.1a1.7 1.7 0 0 1 3.4 0V15a7 7 0 0 1-7 7h-1.9a7 7 0 0 1-5.8-3.1l-1.6-2.4c-1.1-1.6-.7-3.6.7-4.8Z"/>',skip:'<path d="M5 5v14l11-7ZM19 5v14"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',minus:'<path d="M4 12h16"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2l-2 2v.5M12 17v.1"/>',edit:'<path d="M4 16 16 4l4 4L8 20l-5 1ZM14 6l4 4"/>',book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',checkCircle:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',shuffle:'<path d="M3 6h3q3 0 5 4m2 4q2 4 5 4h3M18 3l3 3-3 3M3 18h3q3 0 6-6t6-6h3m-3 9 3 3-3 3"/>',eye:'<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',cloud:'<path d="M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9M9 16l2 2 4-5"/>'};function h(t){return`<svg class="icon i-${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${en[t]}</svg>`}var ve=`<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
  <rect x="4" y="6" width="21" height="29" rx="3.5" transform="rotate(-16 14 20)" fill="#cf9e57"/>
  <g transform="rotate(12 24 20)">
    <rect x="13" y="4" width="22" height="31" rx="4" stroke="#0d1111" stroke-width="2" fill="#ffdf99"/>
    <use href="#spades" transform="translate(24 19) scale(.7)" fill="#111914"/>
  </g>
</svg>`;var S=t=>t>0?"+"+t:String(t),It=(t,e)=>e?Math.round(t/e*100)+"%":"\u2014",$e=Object.keys(w),xe=Object.keys(J),Ce={H:"hit",S:"hand",D:"double",P:"split"},Ct=t=>t+(t===1?" deck":" decks"),xt=t=>ue(t).toLocaleString("en-US"),Se=t=>t.bets.reduce((e,o)=>e+o,0),we=t=>`${ct(C(t))} vs ${t.up.rank}`,ke=t=>[Ct(t.decks??6),t.afterSplit?"After split":"",t.cards.length>2?"After hit":""].filter(Boolean).join(" \xB7 ");function Me(t,e,o,n){let a=(r,s,i,d)=>`<button data-do="${r}" class="nav-button ${d?"selected":""}" aria-pressed="${d}">${h(i)}${s}</button>`;return`<div class="bar">
    <button class="brand" data-do="home">${ve}<span>21 Trainer</span></button>
    <nav aria-label="Main">
      ${a("practice","Practice","play",!e&&t.mode==="practice")}
      ${a("count","Counting","count",!e&&t.mode==="count")}
      ${a("chart","Chart","grid",o&&!e)}
      ${a("stats","Stats","stats",e)}
    </nav>
    <div class="utility">
      <button class="availability" data-do="offline"><span class="dot"></span><span id="offline-status">${n}</span></button>
      <button class="availability" data-do="reload" aria-label="Update ready, tap to reload">${h("refresh")}<span>Update ready</span></button>
      <button class="icon-button" data-do="sound" aria-label="${t.settings.sound?"Mute sounds":"Enable sounds"}">${h(t.settings.sound?"volume":"mute")}</button>
      <button class="icon-button" data-do="settings" aria-label="Settings">${h("settings")}</button>
    </div>
  </div>`}function nn(t){let{stats:e,filters:o,reviewOnly:n,shoe:a}=t,r=`<span><button class="bank" data-do="bet" aria-label="Bankroll, ${xt(t)} chips">${h("coins")}<span class="long">Bankroll</span><b>${xt(t)}</b></button></span>`;if(t.mode==="count"&&a){let d=t.settings.showDecksLeft?`<b>${F(a).left.toFixed(2)}</b> left`:"View shoe";return`<button class="pill" data-do="shoe">${h("cards")}${Ct(a.decks)}${h("down")}</button>
      <button class="plain" data-do="count-help">${h("help")} Hi-Lo</button>
      <div class="metrics"><span><button class="shoe-level" data-do="shoe-info">${nt(a)}${d}${h("down")}</button></span>
        ${r}</div>`}let s=I(e).length,i=o.length===3?"All hands":o.length===1?J[o[0]]:"2 types";return`<button class="pill" data-do="filter">${h("cards")}${i}${h("down")}</button>
    <button class="plain review ${n?"on":""}" data-do="review" aria-label="${n?"End review":"Review mistakes"}" aria-pressed="${n}">
      ${h(n?"cross":"refresh")}<span>${n?"End review":"Review"}<span class="long">${n?"":" mistakes"}</span></span>${s?`<small>${s}</small>`:""}
    </button>
    <div class="metrics">
      <span aria-description="Accuracy is the percentage of strategy decisions you got right on your first try.">${h("target")}<span class="long">Accuracy</span><b>${It(e.right,e.right+e.wrong)}</b></span>
      <span aria-description="Your streak counts consecutive correct decisions. A mistake starts it over.">${h("flame")}<span class="long">Streak</span><b>${e.streak}</b></span>
      <span class="long" aria-description="Correct strategy decisions out of all attempts. Count checks are scored separately.">${h("checkCircle")}Correct <b>${e.right}<i> / </i>${e.right+e.wrong}</b></span>
      ${r}
    </div>`}function on(t){let e=t.length<=4?t.length:Math.ceil(t.length/2);return`<div class="mini-fan ${t.length>4?"two-rows":""}" style="--items:${e}">${t.map(o=>`<span class="mini-card ${["hearts","diamonds"].includes(o.suit)?"red":""}" role="img" aria-label="${o.rank} of ${o.suit}">${o.rank}<svg viewBox="-11 -11 22 22" aria-hidden="true"><use href="#${o.suit}" fill="currentColor"/></svg></span>`).join("")}</div>`}function an(t,e,o){let n=k(t),a=t.settings.alwaysShowTotals,r=t.mode==="count"?t.shoe:null,s=n.finished,i=s?n.dealer:[n.dealer[0],void 0],d=n.hands.length,u=d>1,l=d>2;function p(v,T=!1){let N=v==="dealer"?"dealer":u?"hand "+v:"hand";return`data-do="peek" data-hand="${v}" aria-label="${e.has(v)?"Hide":"Show"} ${N} total${T?" using deck":""}"`}function b(v,T,N){let rt=a||e.has(v),it=v==="dealer"&&!s&&t.settings.showBustChance,Ge=it&&rt?`<span class="bust-chance">\u2248${Math.round(100*ae(n.dealer[0],n.decks))}% bust</span>`:"",oe=rt?`<b>${N}</b>${Ge}`:`<span class="peek-icon">${h("eye")}</span>`,Ke=a?oe:`<button class="peek" ${p(v)}>${oe}</button>`;return`<div class="hand-label${it?" with-chance":""}">${T}${Ke}</div>`}let D=r?nt(r):Nt(),g=r?"deck shoe-stack":"deck",B=!a&&!s?`<button class="${g}" ${p(String(n.index+1),!0)}>${D}</button>`:r?`<button class="${g}" data-do="shoe-info" aria-label="Inspect shoe">${D}</button>`:`<div class="deck" aria-hidden="true">${D}</div>`,x=Y(n),Z=s?$(n.dealer).total:m(n.dealer[0])===11?"A":m(n.dealer[0]),E=et(n),O=Se(n),bt=n.hands.map((v,T)=>{let N=$(v,x>0),rt=!n.finished&&n.index===T,it=l?`<span class="hand-number">${T+1}</span>`:u?`Hand ${T+1}`:"Your hand";return s&&(it=!n.afterSplit&&V(v)?"Blackjack":N.total>21?"Bust":E[T]>0?"Win":E[T]<0?"Loss":"Push"),`<div class="player ${rt?"turn":""}" role="group" aria-label="Hand ${T+1} of ${d}${rt?", your turn":""}">
      ${Qt(v)}${l?on(v):""}${b(String(T+1),it,(N.soft&&N.total<21&&!s?"Soft ":"")+N.total)}
    </div>`}).join(""),st=n.review&&!n.decisions?"Review":!n.finished&&n.last?n.lastCorrect?"Correct":w[n.last]:"",yt=x===0?"Split limit":`${x} split${x===1?"":"s"} left`;return`<section class="felt ${o?"dealing":""} ${l?"crowded":""}" style="--dealer-span:${Vt(i.length)}" data-hands="${d}" aria-label="Blackjack table">
    <div class="rail"></div><div class="rail inner"></div>
    ${ye}${B}
    <button class="wager" data-do="bet" aria-label="Total bet, ${O} chips">${be(O)}<span>Bet <b>${O}</b></span></button>
    ${!s&&n.afterSplit?`<div class="tag">${h("split")}${yt}</div>`:st?`<div class="tag">${h(st==="Review"?"refresh":n.lastCorrect?"check":Ce[n.last])}${st}${n.review&&n.decks!==6?" \xB7 "+Ct(n.decks):""}</div>`:""}
    <div class="house">
      ${b("dealer","Dealer",Z)}
      ${Qt(i)}
    </div>
    <button class="pays" data-do="payout" aria-label="How blackjack pays 3 to 2">Pays 3 to 2 ${h("help")}</button>
    <div class="players ${u?"multiple":""}" style="--hands:${d}">${bt}</div>
  </section>`}function sn(t,e){if(!t.finished)return`<div class="actions">${$e.map(i=>`<button data-move="${i}" class="move ${i}" ${lt(t,i)?"":"disabled"} aria-label="${w[i]}">${h(Ce[i])}${w[i]}<kbd>${i}</kbd></button>`).join("")}</div>`;let o=t.mistakes===0,n=et(t).reduce((i,d)=>i+d,0),a=e&&!e.check,r=t.decisions?o?"Perfect play":t.mistakes===1?"1 mistake":t.mistakes+" mistakes":V(t.dealer)?"Dealer blackjack":"Blackjack!",s=n===15?"10 stake + 15 profit = 25":n===0?"Even":S(n)+" chips";return`<div class="end">
    <div class="result ${o?"good":"bad"}">${h(o?"checkCircle":"close")}<div><b>${r}</b><small>${s}</small></div></div>
    <button class="primary" data-do="${a?"quiz":"next"}">${a?"Check counts":e&&U(e)?"New shoe":"Next hand"} ${h("next")}</button>
  </div>`}function Ae(t,e,o,n){let a=k(t),r=t.mode==="count"?t.shoe:null;return`<div class="layout ${e?"side":""}">
    ${e?`<aside class="reference" aria-label="Strategy chart">${Ut(t,n,"side")}</aside>`:""}
    <div class="game">
      <div class="toolbar">${nn(t)}</div>
      ${an(t,n,o)}
      ${sn(a,r)}
      <div class="below">
      ${r?`<button data-do="show-count">${h("eye")} See count</button><button data-do="shoe">${h("shuffle")} New shoe</button>`:`<button role="switch" aria-checked="${t.settings.auto}" data-do="auto"><span class="switch"></span>Auto replay</button>
         <button data-do="custom">${h("edit")} Custom hand</button>
         <button data-do="skip">${h("skip")} Skip<span class="long"> hand</span></button>`}
      </div>
    </div>
  </div>`}function Te(t){let e=k(t),o=et(e);return`<div class="tiles two">
    <div><span>Total bet</span><b>${Se(e)}</b></div>
    <div><span>Bankroll</span><b>${xt(t)}</b></div>
    </div>
    <div class="pay-example">${e.bets.map((n,a)=>`
      <div>Hand ${a+1} \xB7 ${n} chips<b>${e.finished?S(o[a]):n===20?"Doubled":"In play"}</b></div>`).join("")}
    </div>
    <p>Each hand starts at 10 practice chips. A split adds another 10. Doubling adds 10 to that hand.</p>
    <p>Your bankroll starts at ${jt.toLocaleString("en-US")} chips. It changes when a round finishes and carries across Practice and Counting, including new shoes.</p>`}function Le(t){let{left:e,beforeCut:o,behindCut:n}=pt(t),a=t.round.finished&&U(t),r=o?a?"The shoe will shuffle early to leave enough cards for a full round.":"The yellow card marks the cut. Each long notch measures one deck.":"The yellow cut card has reached the front. This is the last round.";return`<div class="shoe-picture">${nt(t)}</div>
    <p>${r}</p>
    <div class="pay-example">
      <div>Before the cut <b>${o} ${o===1?"card":"cards"}</b></div>
      <div>Behind the cut <b>${n} cards</b></div>
      <div>Undealt <b>${e} cards \xB7 ${F(t).left.toFixed(2)} decks</b></div>
    </div>
    <p>Use all ${e} undealt cards for the true count, including the cards behind the cut. The running count resets at the shuffle.</p>`}function Ut(t,e,o){let n=k(t),a=[...e].filter(g=>g!=="dealer").at(-1),r=a?Number(a)-1:n.index,s=Q({...n,index:r}),i=C(s),d=i.total<21&&(a!==void 0||t.settings.highlightPlay&&!n.finished),u=s.cards.length>2&&(!n.finished||d),l=[2,3,4,5,6,7,8,9,10,11],p={hard:[["4\u20137",4,7],["8",8],["9",9],["10",10],["11",11],["12",12],["13\u201316",13,16],["17+",17,21]],soft:[["A,2",13],["A,3",14],["A,4",15],["A,5",16],["A,6",17],["A,7",18],["A,8",19],["A,9+",20,21]],pairs:l.map(g=>[g===11?"A,A":g+","+g,g])},b=g=>{let B=`<tr><th>${g==="pairs"?"Pairs":g==="hard"?"Hard":"Soft"}</th>${l.map(Z=>`<th>${Z===11?"A":Z}</th>`).join("")}</tr>`,x=p[g].map(([Z,E,O])=>{let bt=d&&i.category===g&&i.value>=E&&i.value<=(O??E),st=!u||(d?!bt:g==="pairs");return`<tr><th scope="row">${Z}</th>${l.map(yt=>{let v=vt({category:g,value:E},yt,st,n.decks).action;return`<td class="${v}${bt&&yt===m(s.up)?" cell":""}" title="${w[v]}">${v}</td>`}).join("")}</tr>`}).join("");return B+x},D=d&&n.hands.length>1?`Hand ${r+1} \xB7 `:"";return`<div class="reference-head"><h2 id="${o==="side"?"ref-title":"dialog-title"}" ${o==="tap"?'tabindex="-1" autofocus':""}>Strategy chart</h2>
    <button class="plain" data-do="guide">${h("book")} Guide</button>
    <button class="icon-button" data-do="${o==="side"?"chart":"close"}" aria-label="Close chart">${h("cross")}</button></div>
    <div class="legend">${$e.map(g=>`<span><b class="${g}">${g}</b> ${w[g]}</span>`).join("")}</div>
    <table class="chart" aria-label="Basic strategy by dealer upcard">${xe.map(b).join("")}</table>
    <p class="chart-foot">${D}${Ct(n.decks)} \xB7 ${u?`<span class="chart-note">${d?"Current row adjusted after a hit":"Hard and soft rows adjusted after a hit"}</span>`:"Dealer hits soft 17 \xB7 Double after split"}</p>`}function He(t){let e=t.stats,o=t.countStats,n=I(e),a=(s,i,d="")=>`<div><span>${s}</span><b class="${d}">${i}</b></div>`,r=(s,i,d)=>`<div class="stat-row"><b>${s}</b><span class="good">${i} right</span><span class="bad">${d} wrong</span><strong>${It(i,i+d)}</strong></div>`;return`<div class="stats">
    <div class="line"><h1>Practice stats</h1><button data-do="home" class="plain">Back to table ${h("next")}</button></div>
    <div class="tiles">${a("Accuracy",It(e.right,e.right+e.wrong))}${a("Right",e.right,"good")}${a("Wrong",e.wrong,"bad")}${a("Best streak",e.best)}</div>
    <div class="line"><h2>Review mistakes</h2>${n.length?'<button class="accent" data-do="review-all">Review all</button>':""}</div>
    <p>${n.length?"Get each matchup right three times to clear it. Tap any hand to practice it.":"No hands waiting for review. Missed decisions come back automatically."}</p>
    ${n.length?`<div class="panel">${n.map(({deal:s,run:i,right:d,wrong:u},l)=>`
      <button class="review-row" data-practice="${l}"><span>${we(s)}<small>${ke(s)} \xB7 ${d} right \xB7 ${u} wrong</small></span><span>${i}/3 ${h("next")}</span></button>`).join("")}</div>`:""}
    <h2>By hand type</h2><div class="panel">${xe.map(s=>{let i=Object.values(e.matchups).filter(d=>s===C(d.deal).category);return r(J[s],i.reduce((d,u)=>d+u.right,0),i.reduce((d,u)=>d+u.wrong,0))}).join("")}</div>
    <h2>Count checks</h2><div class="panel">${r("Running",o.running,o.checks-o.running)}${r("True",o.trueCount,o.checks-o.trueCount)}</div>
    <h2>Bankroll \xB7 ${xt(t)} chips</h2>
    <p>Practice ${S(t.net)} \xB7 Counting ${S(t.previousShoesNet+(t.shoe?.net??0))} \xB7 Current shoe ${S(t.shoe?.net??0)}</p>
    <h2>Recent decisions</h2>
    ${e.recent.length?`<div class="panel">${e.recent.map(({deal:s,choice:i,best:d})=>`<div class="history"><span>${we(s)}<small>${ke(s)}</small></span><span class="${i===d?"good":"bad"}">${w[i]}${h(i===d?"checkCircle":"close")}</span><span>Best <b>${w[d]}</b></span></div>`).join("")}</div>`:"<p>Your last 40 decisions will appear here.</p>"}
    <button class="plain reset" data-do="reset">Reset stats</button>
  </div>`}function Ft(t){let{running:e,trueCount:o,left:n,exact:a}=F(t),{round:r,check:s}=t,i=[...r.hands.flat(),...r.dealer.slice(0,r.finished?void 0:1)],d=i.reduce((l,p)=>l+ut(p),0),u=(l,p,b)=>`<div><span>${l}</span>
    <b class="${b===void 0?"":b===p?"good":"bad"}">${S(p)}</b>
    ${b===void 0?"":`<small>You entered ${S(b)}</small>`}</div>`;return`<div class="tiles two">${u("Running count",e,s?.running)}${u("True count",o,s?.trueCount)}</div>
    <p>You started this round at <b>${S(e-d)}</b>. The visible cards add <b>${S(d)}</b>.</p>
    <div class="values">${i.map(l=>`<span>${l.rank} <b>${S(ut(l))}</b></span>`).join("")}</div>
    <p>${S(e)} \xF7 ${n.toFixed(3)} decks \u2248 ${a.toFixed(2)}. Rounded to the nearest whole count, that\u2019s <b>${S(o)}</b>.</p>`}var St=`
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
  <p>Check both counts after each round. When the cut card comes out, finish the round and check your counts before shuffling. The trainer may shuffle early if a round could run out of cards. Each new shoe resets the count and keeps your bankroll.</p>`,De=`
  <h3>Checking your total</h3>
  <p>Add the cards yourself, then tap any hand to check its total. Tap again to hide it. The deck checks your active hand. Tapping the dealer counts only face-up cards. Each new decision starts hidden, even after a hit or split. Tap a finished hand to check its final total.</p>
  <p>Revealing a player hand marks its play on the chart. After a split, the chart follows the last hand you revealed. Checking the dealer never gives away your play.</p>
  <p>In Settings, enable <b>Show totals</b> for automatic values or <b>Highlight recommended play</b> for automatic chart hints. You can use either one or both.</p>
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
  <details><summary>How 3 to 2 pays</summary>${St}</details>
  <details><summary>Keeping a Hi-Lo count</summary>${Mt}</details>
  <h3>Shortcuts</h3>
  <p>H to hit, S to stand, D to double, P to split. C toggles the chart. Space advances a completed hand.</p>`;var rn="570956f369c2846d";function cn(t){return new Promise((e,o)=>{let n=new MessageChannel,a=window.setTimeout(()=>r(),2e4);function r(i){clearTimeout(a),t.removeEventListener("statechange",s),n.port1.close(),i?e(i):o(new Error("Update did not finish"))}function s(){t.state==="redundant"&&r(),t.state==="activated"&&(t.removeEventListener("statechange",s),n.port1.onmessage=i=>r(i.data),t.postMessage("21trainer:version",[n.port2]))}t.addEventListener("statechange",s),s()})}function Ee(t,e){let o=navigator.serviceWorker,n,a,r=!1,s=0;async function i(l){await cn(l)!==rn&&(r=!0,e("ready"))}async function d(){s=Date.now();try{n||(n=await o.register("./sw.js",{updateViaCache:"none"}),n.active&&t("Offline ready")),navigator.onLine&&!n.installing&&await n.update();let l=n.installing??n.waiting??n.active;if(!l)throw new Error("Missing worker");return await i(l),t("Offline ready"),navigator.onLine?"latest":"offline"}catch{return!o.controller&&!n?.active&&t("Online only"),navigator.onLine?"failed":"offline"}}async function u(l=!1){if(r)return;l&&e("checking"),a??=d().finally(()=>{a=void 0});let p=await a;l&&!r&&e(p)}return o.addEventListener("controllerchange",()=>{let l=o.controller;l&&(t("Offline ready"),i(l).catch(()=>{}))}),window.addEventListener("online",()=>{u()}),document.addEventListener("visibilitychange",()=>{!document.hidden&&Date.now()-s>=6e4&&u()}),window.setInterval(()=>{document.hidden||u()},30*6e4),u(),()=>u(!0)}var y=t=>document.querySelector(t),c=pe(),ln=ge(),f=y("#modal"),Re=y("#app");document.body.insertAdjacentHTML("afterbegin",me);var at=matchMedia("(orientation: landscape) and (min-width: 800px) and (min-height: 500px)"),Ze=matchMedia("(max-width: 1050px), (pointer: coarse)"),At=at.matches&&Ze.matches,M=!1,q=new Set,Kt=0,Wt=location.protocol==="file:"?"Offline file":"Caching\u2026",Tt,_t="idle",K;function Jt(t){if(!c.settings.sound||!window.AudioContext)return;K??=new AudioContext,K.state==="suspended"&&K.resume();let e=K.createOscillator(),o=K.createGain();e.connect(o).connect(K.destination);let n=K.currentTime;e.frequency.setValueAtTime(t?620:255,n),e.frequency.setValueAtTime(t?820:190,n+.075),o.gain.setValueAtTime(.055,n),o.gain.exponentialRampToValueAtTime(.001,n+.24),e.start(n),e.stop(n+.25)}function Xt(){clearTimeout(Kt),!(f.open||M||document.hidden||c.mode==="count"||!c.settings.auto||!c.practice.finished||c.practice.mistakes||c.correction)&&(Kt=window.setTimeout(Lt,1600))}function mt(){let t=k(c),e=Q(t),o=e.cards.map(a=>a.rank).join(", "),n=c.settings.alwaysShowTotals?` (${ct(C(e))})`:"";return`Your cards are ${o}${n} against ${e.up.rank}.`}function W(t=!1){ln(),(t||M)&&q.clear();let e=at.matches&&At;y("#header").innerHTML=Me(c,M,e,Wt),Re.innerHTML=M?He(c):Ae(c,e,t,q),$t(y("#header"),c),$t(Re,c),M&&(y("#live").textContent=""),t&&(y("#live").textContent=mt()),Xt()}function j(t=!1){dt(c),W(t)}function A(){f.close(),f.innerHTML="",f.removeAttribute("data-kind"),Xt()}function H(t,e,o="info",n=!1){clearTimeout(Kt),f.dataset.kind=o,f.innerHTML=t?`<div class="dialog-head"><h2 id="dialog-title">${t}</h2>
    ${n?"":`<button data-do="close" class="icon-button" aria-label="Close">${h("cross")}</button>`}</div>${e}`:e,$t(f,c),f.open||f.showModal(),f.scrollTop=0,n&&f.querySelector("button")?.focus({preventScroll:!0})}function z(t,e,o="info"){H(t,e+'<button class="primary fill" data-do="close">Got it</button>',o)}function Oe(){let{deal:t,choice:e,best:o}=c.correction,n=k(c),a=n.hands.length>1?`Hand ${n.index+1} \xB7 `:"",r=o==="P"?"Play the split":o==="S"?"Stand instead":o==="D"?"Double instead":"Hit instead",i={H:"Draw one card. Below 21, you\u2019ll choose again.",S:n.index+1<n.hands.length?"Keep this total and move to the next hand.":"Keep this total and let the dealer play.",D:"Double your stake and take one last card.",P:t.cards[0].rank==="A"?"Take one card per ace.":"Play each new hand in turn."};H("Review this play",`
    <p class="eyebrow">${a}${ct(C(t))} against ${t.up.rank} \xB7 ${t.decks} ${t.decks===1?"deck":"decks"}</p>
    <div class="tiles two">
      <div><span>Your play</span><b class="bad">${h("close")}${w[e]}</b></div>
      <div><span>Best play</span><b class="good">${h("checkCircle")}${w[o]}</b></div>
    </div>
    <p class="explanation">${tt(t).reason}</p>
    <p class="fine">${h("refresh")} First answer saved for review.</p>
    <button data-do="ack" class="primary fill" autofocus>${r} ${h("next")}</button>
    <small class="consequence">${i[o]}</small>
    <button data-do="original" class="plain fill">Keep my ${w[e].toLowerCase()}</button>`,"correction",!0)}function ft(){M=!1,window.scrollTo(0,0)}function te(t,e=!1){c.mode="practice",c.practice=X(t,e,t.hole),c.practice.finished&&Dt(),f.open&&A(),ft(),j(!0)}function gt(){I(c.stats).length||(c.reviewOnly=!1);let{deal:t,review:e}=ce(c.stats,c.filters,c.reviewOnly,Q(c.practice));te(t,e)}function Dt(){let t=et(k(c)).reduce((e,o)=>e+o,0);c.mode==="count"?c.shoe.net+=t:c.net+=t}function Ye(t,e){let o=fe(t,e);c.previousShoesNet+=c.shoe?.net??0,c.mode="count",c.shoe=o,Dt(),f.open&&A(),ft(),j(!0)}function Lt(){if(f.open||M)return;if(c.mode==="practice")return gt();let t=c.shoe;if(t.round.finished){if(!t.check)return Ve();if(U(t))return Ye(t.decks,t.cutCards);t.round=Zt(t.remaining,t.decks),t.check=null,Dt(),j(!0)}}function qe(t){let e=k(c);if(f.open||M||!lt(e,t))return;let o=ie(c.stats,Q(e),t);t===o.best?(zt(t,t),y("#live").textContent=`Correct. ${w[t]}. ${e.finished?"Round over.":mt()}`):(c.correction=o,dt(c),Oe()),Jt(!c.correction)}function zt(t,e){let o=k(c);re(o,t,c.mode==="count"?()=>c.shoe.remaining.shift():void 0,e),q.clear(),o.finished&&Dt(),c.correction&&(c.correction=null,A(),y("#live").textContent=o.finished?"Round over.":mt()),j()}function Ne(){let t=c.shoe?.decks??6;H("Counting practice",`
    <form id="shoe-form"><fieldset><legend>Decks in the shoe</legend>
      <div class="deck-choices">${[1,2,3,4,5,6].map(s=>`<label><input type="radio" name="decks" value="${s}" ${s===t?"checked":""}><span>${s}</span></label>`).join("")}</div>
    </fieldset>
    <label class="cut-choice">Cut off <select name="cutCards" aria-label="Cards behind the cut"></select></label>
    <div class="shoe-picture preview" id="cut-preview"></div>
    <p class="fine">${c.shoe?"A new shoe resets the count. Your bankroll carries over.":"Start at zero. Check your running and true counts after each round."}</p>
    <button type="submit" class="primary fill">${h("shuffle")} Start new shoe</button></form>
    ${ee()}
    <details><summary>Learn Hi-Lo counting</summary>${Mt}</details>
    <details><summary>How blackjack pays 3 to 2</summary>${St}</details>`);let e=y("#shoe-form"),o=y("#shoe-form select"),n=new Map;c.shoe?.cutCards&&n.set(t,c.shoe.cutCards);function a(){let s=Number(o.value),i=t*52;n.set(t,s),y("#cut-preview").innerHTML=`${qt(t,i,i-s)}
      <output aria-live="polite"><b>${i-s}</b> cards before the cut \xB7 ${Math.round((i-s)/i*100)}%</output>`}function r(){t=Number(new FormData(e).get("decks"));let s=n.get(t)??ht(t);o.replaceChildren(...Bt(t).map(i=>{let d=Math.floor(i/52),u=["","\xBC","\xBD","\xBE"][i%52/13],l=i%13?"":`${d||""}${u} ${i>52?"decks":"deck"} \xB7 `;return new Option(`${l}${i} cards`,String(i),!1,i===s)})),a()}e.onchange=s=>s.target===o?a():r(),r()}function Ve(){let t=c.shoe,e=`${t.remaining.length} cards left \xB7 ${F(t).left.toFixed(3)} decks`,o=(n,a)=>`<div class="stepper"><label for="${n}">${a}</label>
    <button type="button" data-step="-1" aria-label="Decrease ${a}">${h("minus")}</button>
    <input type="text" inputmode="numeric" id="${n}" name="${n}" value="0" pattern="(\\+|-)?[0-9]+" required aria-label="${a}" autocomplete="off">
    <button type="button" data-step="1" aria-label="Increase ${a}">${h("plus")}</button></div>`;H("Check your counts",`
    <div class="shoe-picture compact">${nt(t)}</div>
    ${c.settings.showDecksLeft?`<p>${e}</p>`:`<details><summary>Check decks left</summary><p>${e}</p></details>`}
    <form id="count-form">${o("running","Running count")}${o("trueCount","True count")}
    <p class="fine">Round to the nearest whole number, away from zero on ties. Use \u2212 to go below zero.</p>
    <button class="primary fill" type="submit">Check answers</button></form>`,"quiz")}function Qe(){let t=c.shoe,e=F(t),o=t.check.running===e.running&&t.check.trueCount===e.trueCount;H(o?"Both counts correct":"Review your counts",Ft(t)+`<button data-do="ack-count" class="primary fill">${U(t)?"Finish shoe":"Continue"} ${h("next")}</button>`,"count-result",!0)}function ot(t,e,o){return`<button class="setting" data-setting="${t}" role="switch" aria-checked="${c.settings[t]}"><span>${e}<small>${o}</small></span><span class="switch"></span></button>`}function ee(){return ot("showDecksLeft","Show exact decks left","Turn off to estimate by sight in Counting and during count checks.")}var dn={idle:"",checking:"Checking for updates\u2026",latest:"You\u2019re up to date.",ready:"Update ready. Your hand and progress will carry over.",offline:"You\u2019re offline. Reconnect to check for updates.",failed:"Couldn\u2019t check for updates. Try again in a moment."};function Ie(t){_t=t;let e=t==="ready";y("#header").toggleAttribute("data-update-ready",e);let o=f.querySelector('[data-do="check-update"]');o&&(o.disabled=t==="checking",o.querySelector("span").textContent=e?"Reload to update":"Check for updates",y("#update-message").textContent=dn[t])}function Pe(){dt(c),!(!y("#warning").hidden&&!confirm("Storage is unavailable. Reload and lose unsaved progress?"))&&location.reload()}function un(){H("Settings",`
    ${ot("alwaysShowTotals","Show totals","When off, tap any hand to check its total, or tap the deck for your active hand.")}
    ${ot("showBustChance","Dealer bust chance","Show a fresh-shoe estimate with the dealer\u2019s upcard value until the hole card turns over.")}
    ${ot("highlightPlay","Highlight recommended play","Mark every play automatically. When off, revealing a hand marks just that play on the chart.")}
    ${ee()}
    ${ot("sound","Sound effects","Play a tone after each decision.")}
    ${ot("auto","Auto replay","Deal again after a perfect Practice round.")}
    <button class="setting" data-do="guide">How to play ${h("book")}</button>
    <button class="setting" data-do="payout">Blackjack pays 3 to 2 ${h("help")}</button>
    ${Tt?`<button class="setting" data-do="check-update"><span>Check for updates</span>${h("refresh")}</button>
    <small id="update-message" role="status"></small>`:""}
    <button class="setting" data-do="offline">Offline and installation ${h("cloud")}</button>
    <p class="fine">Press and hold a table control to see what it does.</p>
    <p class="fine">American rules \xB7 Dealer hits soft 17 \xB7 10 practice chips per hand</p>`,"settings"),Ie(_t)}function hn(){H("Practice hands",`<form id="filters">
    <p>Mix hand types or focus on one.</p>
    ${Object.entries(J).map(([t,e])=>`<label class="setting">${e}<input type="checkbox" name="filter" value="${t}" ${c.filters.includes(t)?"checked":""}></label>`).join("")}
    <p class="error" role="alert"></p><button type="submit" class="primary fill">Apply and deal</button></form>`)}function je(t=!0){if(!t&&c.reviewOnly)return c.reviewOnly=!1,gt();if(!I(c.stats).length)return z("Review mistakes","<p>No missed hands yet. Once you miss a play, it will return in Practice. You can also use this button to focus on missed hands until you get each one right three times.</p>");c.reviewOnly=!0,gt()}function Gt(t){if(t==="count"&&!c.shoe)return Ne();ft(),q.clear(),c.mode=t,j(),y("#live").textContent=mt()}function Ue(t=!1){at.matches?(M&&ft(),At=!At,W()):(M&&(ft(),W()),H("",Ut(c,q,t?"tap":"keyboard"),"chart"))}function pn(t){let e=t.target.closest("button"),o=e.dataset.hand;q.has(o)?q.delete(o):q.add(o),W();let n=y(`.peek[data-hand="${o}"]`),a=o==="dealer"?"Dealer":"Hand "+o,r=n.querySelector(".bust-chance")?.textContent;y("#live").textContent=`${a} total ${n.querySelector("b")?.textContent||"hidden"}.`+(r?` Fresh-shoe estimate, ${r}.`:""),t.detail||(e.classList.contains("deck")?y("button.deck"):n).focus({preventScroll:!0})}var fn={home:()=>Gt(c.mode),practice:()=>Gt("practice"),count:()=>Gt("count"),shoe:Ne,"shoe-info":()=>{let t=c.shoe;H(`${t.decks}-deck shoe`,Le(t)+ee()+'<button class="primary fill" data-do="close">Back to table</button>')},stats:()=>{M=!0,W(),window.scrollTo(0,0)},chart:t=>Ue(t.detail>0),peek:pn,"check-update":()=>_t==="ready"?Pe():void Tt?.(),reload:Pe,settings:un,filter:hn,review:()=>je(!1),"review-all":()=>je(),sound:()=>{c.settings.sound=!c.settings.sound,j(),Jt(!0)},auto:()=>{c.settings.auto=!c.settings.auto,j()},skip:gt,custom:()=>H("Custom hand",`
    <form id="custom"><p>Separate card ranks with commas. Use A, 2\u201310, J, Q or K.</p>
    <label>Your cards<input name="player" placeholder="A, 7" required autocapitalize="characters" maxlength="40" autocomplete="off"></label>
    <label>Dealer upcard<input name="dealer" placeholder="9" required autocapitalize="characters" maxlength="6" autocomplete="off"></label><small>Optionally add a second dealer card to set the hidden card.</small>
    <p role="alert" class="error"></p><button class="primary fill" type="submit">Deal hand</button></form>`),ack:()=>zt(c.correction.best,c.correction.choice),original:()=>zt(c.correction.choice,c.correction.choice),"ack-count":()=>{c.countFeedback=!1,A(),dt(c),Lt()},next:Lt,quiz:Ve,close:A,guide:()=>z("How to play",De,"guide"),"count-help":()=>z("Hi-Lo counting",Mt,"guide"),bet:()=>z("Bet and bankroll",Te(c)),payout:()=>z("Blackjack pays 3 to 2",St,"guide"),"show-count":()=>z("Current count",Ft(c.shoe)),offline:()=>z(Wt,`<p>Open this page in Safari. Tap Share, choose Add to Home Screen and enable Open as Web App.</p>
    <p>Launch from your Home Screen once while connected and wait for \u201COffline ready\u201D. Then you can play in airplane mode.</p>
    ${Tt?"<p>Updates download automatically. Tap \u201CUpdate ready\u201D to reload when it suits you, or use Check for updates in Settings.</p>":""}
    <p>Stats and cards stay in this browser\u2019s local storage. Removing website data clears them. Home Screen apps can have separate storage from Safari.</p>`),reset:()=>H("Reset stats?",'<p>Clear decisions, count scores and review hands, and return your bankroll to 1,000 chips? Your settings will stay the same.</p><button class="primary fill" data-do="clear">Reset stats</button>'),clear:()=>{c.stats=kt(),c.countStats={checks:0,running:0,trueCount:0},c.net=0,c.previousShoesNet=0,c.shoe&&(c.shoe.net=0),c.reviewOnly=!1,A(),j()}};document.addEventListener("click",t=>{let e=t.target.closest("button");if(!e||e.disabled)return;let{do:o,move:n,practice:a,step:r,setting:s}=e.dataset;if(o&&fn[o](t),n&&qe(n),a&&(c.reviewOnly=!1,te(I(c.stats)[Number(a)].deal,!0)),r){let i=e.parentElement.querySelector("input");i.value=String((Number(i.value)||0)+Number(r))}if(s){let i=s;c.settings[i]=!c.settings[i],e.setAttribute("aria-checked",String(c.settings[i])),i==="alwaysShowTotals"&&(q.clear(),y("#live").textContent=mt()),j()}});f.addEventListener("submit",t=>{t.preventDefault();let e=t.target,o=new FormData(e);if(e.id==="filters"){let n=o.getAll("filter");if(!n.length){y(".error").textContent="Select at least one hand type.";return}c.filters=n,c.reviewOnly=!1,gt()}if(e.id==="custom")try{let n=se(String(o.get("player")),String(o.get("dealer")));c.reviewOnly=!1,te(n)}catch(n){y(".error").textContent=n.message}if(e.id==="shoe-form"&&Ye(Number(o.get("decks")),Number(o.get("cutCards"))),e.id==="count-form"){let n=c.shoe,a=F(n);n.check={running:Number(o.get("running")),trueCount:Number(o.get("trueCount"))};let r=n.check.running===a.running,s=n.check.trueCount===a.trueCount;c.countStats.checks++,r&&c.countStats.running++,s&&c.countStats.trueCount++,c.countFeedback=!0,j(),Qe(),Jt(r&&s)}});var Fe=()=>!!(c.correction||c.countFeedback),ne=()=>f.open&&(f.dataset.kind==="chart"||f.dataset.kind==="guide");f.addEventListener("cancel",t=>{t.preventDefault(),Fe()||A()});f.addEventListener("click",t=>{if(Fe())return;let e=t.target;if(ne()&&!e.closest("button, summary, a")&&!window.getSelection()?.toString()){A();return}if(e!==f)return;let o=f.getBoundingClientRect();(t.clientX<o.left||t.clientX>o.right||t.clientY<o.top||t.clientY>o.bottom)&&A()});var Ht;f.addEventListener("touchstart",t=>{let e=t.touches[0];Ht=ne()&&t.touches.length===1?{x:e.clientX,y:e.clientY,top:f.scrollTop<=0,fits:f.scrollHeight<=f.clientHeight}:void 0},{passive:!0});f.addEventListener("touchcancel",()=>{Ht=void 0});f.addEventListener("touchend",t=>{let e=Ht;if(Ht=void 0,!e||!ne()||t.touches.length)return;let o=t.changedTouches[0],n=Math.abs(o.clientX-e.x),a=o.clientY-e.y,r=n>=56&&n>Math.abs(a)*1.2,s=Math.abs(a)>=64&&Math.abs(a)>n*1.2&&(a>0?e.top:e.fits);(r||s)&&(t.cancelable&&t.preventDefault(),A())},{passive:!1});document.addEventListener("keydown",t=>{if(t.ctrlKey||t.altKey||t.metaKey||t.repeat)return;let e=t.key.toUpperCase();if(f.open){f.dataset.kind==="chart"&&e==="C"&&A();return}M||(Object.hasOwn(w,e)&&qe(e),e==="C"&&Ue(),e===" "&&k(c).finished&&!(t.target instanceof HTMLButtonElement)&&(t.preventDefault(),Lt()))});at.addEventListener("change",()=>{f.dataset.kind==="chart"&&at.matches&&A(),At=at.matches&&Ze.matches,W()});document.addEventListener("visibilitychange",Xt);W(!0);c.correction?Oe():c.countFeedback&&Qe();function Be(t){Wt=t,y("#offline-status").textContent=t}location.protocol!=="file:"&&("serviceWorker"in navigator?Tt=Ee(Be,Ie):Be("Online only"));})();
