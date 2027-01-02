import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ci as t,Li as n}from"./index-nsBYQs_F.js";import{a as r,n as i,p as a,s as o}from"./read-BakrzJOf.js";import{b as s,f as c,g as l,i as u,l as d,m,p,t as f,u as h,y}from"./cues-BevJZxXI.js";var _=e(n(),1);function v(e,t,n=h){let[i,a]=t.score,o=t.side===`home`?i:a,s=t.side===`home`?a:i,{minute:c}=r(e,t.t),l=e.events.filter(e=>e.type===`goal`&&e.t<t.t),u=t.own?0:l.filter(e=>!e.own&&e.player===t.player).length+1,d=[];if(c>=87&&o-s===1&&d.push(`latewinner`),c>=87&&o===s&&d.push(`lateequaliser`),u===3&&d.push(`hattrick`),n.derby&&o-s>=0&&o-s<=2&&d.push(`derby`),o-s===1){let e=l.some(e=>t.side===`home`?e.score[0]<e.score[1]:e.score[1]<e.score[0]);d.push(o+s===1?`first`:e?`comeback`:`lead`),o+s>1&&e&&d.push(`lead`)}else o===s?d.push(`equaliser`):o-s===2?d.push(`extend`):o-s>2?(o===4&&d.push(`fourth`),d.push(`rout`)):o-s===-1?d.push(`back`):d.push(`consolation`);return u===2&&d.splice(1,0,`brace`),d}var g=2.44,b=3.66,x=new WeakMap;function S(e){let t=x.get(e);return t||(t=[...i(e).filter(e=>e.kind!==`press`&&(e.ok||e.kind!==`tackle`)),...e.events.flatMap(e=>e.type===`shot`?[{t:e.t,side:e.side,x:e.x,y:e.y,x2:e.x2,y2:e.y2,kind:`shot`,ok:!0}]:e.type===`save`?[{t:e.t,side:e.side,x:e.x,y:e.y,x2:e.x,y2:e.y,kind:`save`,ok:!0}]:[])].sort((e,t)=>e.t-t.t),x.set(e,t),t)}var C=e=>e.events.filter(e=>e.type===`shot`),w=(e,t,n)=>{let[r,i]=p(e,n);return t===`home`?r-i:i-r},T=(e,t,n,r)=>e.decisions?.find(e=>Math.abs(e.t-t)<n&&r(e)),E=(e,t,n)=>e.events.findLast(e=>e.type===`tactic`&&e.side===t&&e.t<n)?.tactic??e.teams[t].tactic;function D(e,t,n,r){let i=e.pitch.length/2,s=Math.abs(n.y2),c=Math.hypot(i-(n.side===`home`?n.x:-n.x),n.y),l=function(e,t,n){let r=n.keeper?a(e,o(n.side),n.t).indexOf(n.keeper):-1,i=e=>t.men(e)?.[n.side===`home`?r+11:r],s=e.pitch.length/2,c=r<0?void 0:i(n.t),l=c&&i(n.tEnd);if(!c)return null;let u=Math.min(1,(s-Math.abs(c.x))/Math.max(1,s-Math.abs(n.x)));return{aside:Math.abs(c.y-(n.y2+(n.y-n.y2)*u)),moved:l?Math.hypot(l.x-c.x,l.y-c.y):9}}(e,t,n);r(s>b,`wide`),r(n.z2>g,`over_bar`),r(Math.max(s-b,n.z2-g)<.5,`inches`),r(n.z2<2.28||s>3.52,`upright`),r(s>2.45,`corners`),r(s<2.7,`central`),r(c>=20.5,`afar`),r(c<11,`pointblank`),r(n.xg>.3,`sitter`),r(n.outcome===`off`,`missed`),r(!!l&&l.aside<1.4,`straight`),r(!!l&&l.aside<.5&&l.moved<.5,`rooted`),r(S(e).find(e=>e.t>n.tEnd+.15)?.side!==n.side&&!e.events.some(e=>e.type===`corner`&&e.t>n.t&&e.t<n.tEnd+4),`held`)}function O(e,t,n,i){let s=e.events.find(e=>e.type===`shot`&&e.id===n.shot),{minute:c}=r(e,n.t),l=w(e,n.side,n.t);if(i(c>=90,`death`),i(c>=80||l<=-3,`beyond`),i(p(e,n.t)[n.side===`home`?0:1]===1,`onlygoal`),i(e.teams[o(n.side)].players.find(e=>e.id===n.player)?.role!==`GK`,`outfield`),!s)return;D(e,t,s,i);let u=C(e).filter(e=>e.side===s.side&&e.t<s.t);i(!u.length,`firstshot`),i(u.filter(e=>e.t>s.t-890).length>=2,`building`),i(function(e,t,n,r,i){let s=t.men(i),c=a(e,n,i).indexOf(r);if(!s||c<0)return 0;let l=s[n===`home`?c:c+11];return Math.min(...a(e,o(n),i).flatMap((e,t)=>e?[s[n===`home`?t+11:t]]:[]).map(e=>Math.hypot(e.x-l.x,e.y-l.y)))}(e,t,s.side,s.player,s.t)>=2.6,`unmarked`);let d=S(e),m=e.decisions?.findLast(e=>e.call===`restart_taken`&&e.t<=s.t+.05)?.t??0,f=[];for(let e=d.findLastIndex(e=>e.t<s.t);e>=0;e--){let t=d[e];if(t.side!==s.side||t.kind===`shot`||t.kind===`save`||t.t<m-.05)break;f.unshift(t)}i(f.length>=6,`move`),i(Math.abs(f.findLast(e=>e.kind===`pass`)?.y??0)>12.5,`fromside`)}function k(e,t,n){let i=[],s=(e,t)=>e&&i.push(t),c=e.pitch.length/2;if(`side`in n){let t=w(e,n.side,n.t);s(t>=0,`notbehind`),s(t<=0,`notahead`)}switch(n.type){case`shot`:D(e,t,n,s);break;case`goal`:O(e,t,n,s);break;case`foul`:{let t=T(e,n.t,.3,e=>e.call===`foul`||e.call===`advantage`),r=t?.why??``;s(r===`hold`,`holding`),s(r===`push`,`push`),s(t?.hit===`back`,`behind`),s([`tackle`,`trip`,`kick`].includes(r),`leg`),s(r===`tackle`,`tackle`),s(!!t&&r!==`handball`,`contact`),s(Math.hypot(c-Math.abs(n.x),n.y)<30&&n.x>0==(n.side===`away`),`box`);break}case`card`:{let t=T(e,n.t,.3,e=>e.call===`card`)?.why??``;s(t===`stopping_promising_attack`,`forteam`),s(t===`persistent_offences`||t===`dissent`,`enough`),s(r(e,n.t).minute<65,`longway`),s(e.decisions?.findLast(e=>e.t<=n.t+.1&&e.t>n.t-60&&(e.call===`foul`||e.call===`advantage`)&&e.player===n.player)?.call===`foul`,`forfoul`);break}case`offside`:{let t=T(e,n.t,.3,e=>e.call===`offside`);s(!!t&&(t.facts?.margin??0)<1,`narrow`),s(E(e,o(n.side),n.t).formation.startsWith(`4`),`backfour`);break}case`corner`:{s(e.events.some(e=>e.type===`corner`&&e.side===n.side&&e.t<n.t),`more`);let r=e.decisions?.find(e=>e.call===`restart_taken`&&e.kind===`corner`&&e.t>n.t),i=r&&t.men(r.t),o=i?a(e,n.side,r.t).filter((e,t)=>{let r=i[n.side===`home`?t:t+11];return e&&(n.side===`home`?r.x:-r.x)>c-16.5&&Math.abs(r.y)<20.2}).length:0;s(o>=4,`loaded`),s(o>=7,`everybody`);break}case`injury`:s(!!T(e,n.t,4,e=>e.call===`treatment`),`physio`),s(!!T(e,n.t,4,e=>[`treatment`,`foul`,`out_of_play`,`dropped_ball`].includes(e.call)),`stopped`),s(e.events.some(e=>e.type===`substitution`&&e.out===n.player&&e.t>=n.t-1&&e.t<n.t+300),`goesoff`);break;case`tactic`:s(E(e,n.side,n.t).formation!==n.tactic.formation,`reshaped`)}return i}function A(e){return e.call===`dropped_ball`?/injury/.test(e.why??``)?[`hurt`]:[]:e.call===`retake`?/encroach|keeper/.test(e.why??``)?[`moved`]:[]:e.call===`restart_lost`&&e.kind===`throw_in`?[`foulthrow`]:[]}function j(e,t,n){let r=[],i=(e,t)=>e&&r.push(t),a=C(e).filter(e=>e.t<=n&&e.t>n-660),o=e.events.filter(e=>e.type===`goal`&&e.t<=n),s=a.filter(e=>e.side===t).length,c=a.length-s,[l,u]=p(e,n),d=e.periods[1];i(!a.some(e=>e.t>n-125),`calm`),i(s>c,`ontop`),i(s>0&&!c,`oneway`),i(l>0&&u>0,`bothscored`),i(!o.some(e=>e.t>n-185),`nogoalnow`),i(!o.some(e=>e.t>n-610),`longsettled`),i(!!d&&n-d.start-d.regular<85,`board`);let m=w(e,t,n);return i(m>=0,`notbehind`),i(m<=0,`notahead`),r}var M=[`player`,`other`,`keeper`,`team`,`opponent`,`home`,`away`,`score`],N={stakes:`A derby, a cup tie or a final`,late:`Minute 75 or later`,close:`Level or one goal in it`,over:`Three goals or more in it`,level:`Scores level`,goalless:`No goals yet`,goals:`Four goals or more`,assist:`Somebody set it up`,box:`Close to the goal`,derby:`Neighbours`,leading:`{team} are ahead`,trailing:`{team} are behind`,hot:`{player} has had very good weeks`,cold:`{player} has gone weeks without a goal`,again:`{player} has had two shots or more today and no goal`,scorer:`{player} has scored today, before this`,run:`{team} have been winning lately`,slump:`{team} have been losing lately`,rain:`It is raining`,dry:`It is not raining`,full:`The ground is full, as far as anybody told us`,early:`Before the hour`,waited:`Half an hour or more without a goal`,settled:`Ten minutes or more played`,goalkick:`A goal kick, now`,throwin:`A throw-in, now`,nearside:`The ball is by the near touchline`,farside:`The ball has just been played across to the far side`,flag:`The ball is by a corner flag of the attack`,midfield:`The ball is in the middle third`,across:`Just played across the middle`,back:`Just played back`,out:`Just played out wide`,passed:`A pass has just arrived`,channel:`Just played forward, between the middle and the line`,long:`A long pass after two short ones`,area:`{player} has it in the penalty area`,cross:`Just crossed from the side into the area`,triangle:`Three short passes in a row`,foot:`{player} has the ball at the feet`,free:`No opponent near the ball`,pressed:`An opponent is right at the ball`,drive:`{player} is running at the goal with it`,range:`{player} could shoot from there`,middle:`Two or more wait in the area`,sides:`Somebody to play to on the left and on the right, and two in the area`,crowded:`Four or more are in the area`,numbers:`Six or more have come forward`,thin:`Few defenders between ball and goal, and theirs stand far apart`,lastpass:`Few defenders left, and the goal is near`,his:`The ball is with {player}, or nearly`,keeps:`{team} have had it for five seconds or more`,gained:`{player} has just won or received it`,runner:`Somebody runs ahead of the ball`,wide:`It went past the post`,over_bar:`It went over`,inches:`It missed by half a metre or less`,upright:`It hit the post, not the bar`,corners:`It went near the post`,central:`It did not go near the post`,afar:`From 20 metres or more`,pointblank:`From 11 metres or less`,sitter:`A chance that goes in once in three times or more`,missed:`Off target`,straight:`The keeper stood in its way`,rooted:`The keeper did not move`,held:`The keeper kept it`,death:`Minute 90 or later`,beyond:`Minute 80 or later, or three or more behind`,onlygoal:`Their first goal`,outfield:`Not the goalkeeper`,firstshot:`Their first shot`,building:`Two or more shots in the quarter of an hour before`,unmarked:`Nobody near the scorer`,move:`Six touches or more before it`,fromside:`The pass came from the side`,holding:`For holding`,push:`For a push`,behind:`Hit in the back`,leg:`For a tackle, a trip or a kick`,tackle:`For a tackle`,contact:`Not for handball`,forteam:`For stopping a promising attack`,enough:`For one foul too many, or for talking`,longway:`Before minute 65`,forfoul:`The card is for a foul`,narrow:`Offside by less than a metre`,backfour:`The defence plays with four`,more:`Not their first corner`,loaded:`Four or more go into the area`,everybody:`Seven or more go into the area`,physio:`Somebody comes on to treat him`,stopped:`The game has stopped`,goesoff:`He is taken off`,reshaped:`Another formation`,hurt:`Stopped for an injury`,moved:`Somebody was too early`,foulthrow:`A throw-in taken wrongly`,calm:`No shot for two minutes`,ontop:`{team} have had more shots in the last ten minutes`,oneway:`Only {team} have had a shot in the last ten minutes`,bothscored:`Both have scored`,nogoalnow:`No goal for three minutes`,longsettled:`No goal for ten minutes`,board:`Added time has just begun`,notbehind:`{team} are not behind`,notahead:`{team} are not ahead`,win:`Somebody won`,draw:`Nobody won`,big:`Won by three or more`},P=[`nil`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`,`ten`],F=([e,t])=>e===t?e?`${P[e]??e}-all`:`nil-nil`:`${P[e]??e}-${P[t]??t}`,I=class{o;feed;tracks;rnd;side=new Map;queue=[];t=-1;next=0;busyUntil=0;speaking=0;lastEnd=0;quietFor;lastFill=``;saidLate=0;lastNamed=``;used=new Map;spoken=0;lastSpeaker=`lead`;constructor(e,t){this.feed=e,this.o={occasion:h,rain:!1,full:!1,recorded:()=>!0,quiet:3.2,always:!1,...Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))},this.tracks=f(e),this.rnd=s(y(e.matchId)^e.seed^23505),this.quietFor=this.o.quiet,this.next=e.events.filter(e=>e.t<0).length;for(let t of[`home`,`away`])for(let n of e.teams[t].players)this.side.set(n.id,{side:t,name:n.short.en});let n=[...e.teams.home.players,...e.teams.away.players],r=new Map;for(let e of n)r.set(e.short.en,(r.get(e.short.en)??0)+1);for(let e of n)r.get(e.short.en)>1&&(this.side.get(e.id).name=e.name.en)}replaceFeed(e){this.feed=e,this.tracks=f(e),this.next=e.events.filter(e=>e.t<=this.t).length}frame(e,t){(e<this.t-.01||e-this.t>240)&&this.skip(e);let{events:n}=this.feed,r=this.o.always||this.tracks.ball(e)!==null;for(;this.next<n.length&&n[this.next].t<=e;){let e=n[this.next++];(r||l(this.feed,e,this.o.occasion)>.6)&&this.react(e,t)}if(r)for(let n of this.feed.decisions??[])n.t>this.t&&n.t<=e&&e-this.t<5&&z[n.call]&&this.note(z[n.call],t,n.call===`no_goal`?.8:.35,.4,A(n));return this.t=e,this.speak(e,t,r)}replay(e,t){return t&&this.note(`replay`,e,.5,.7),this.speak(this.t,e,!1)}note(e,t,n=.3,r=0,i=[]){let a=this.noted.get(e)??0;if(a>=2)return;this.noted.set(e,a+1);let[o,s]=p(this.feed,this.t);this.queue.push({keys:[e],speaker:this.rnd()<.5?`second`:`lead`,t:this.t,weight:n,tags:new Set([...this.tags(this.t),...i]),pause:r,patience:6,added:t,names:{home:this.team(`home`),away:this.team(`away`),score:F([o,s])}})}know(e,t,n){this.side.has(e)||this.side.set(e,{side:t,name:n})}noted=new Map;speak(e,t,n){this.queue=this.queue.filter(n=>t-n.added<n.patience+n.pause&&(e-n.t<30||n.weight>=.9));let r=t<this.busyUntil;this.queue.sort((e,t)=>t.weight-e.weight||e.added-t.added);let i=this.queue.find(e=>t>=e.added+e.pause);if(i&&(!r||i.weight>this.speaking+.25))return this.queue.splice(this.queue.indexOf(i),1),this.say(i,t,r);if(!r&&!this.queue.length&&n&&t-this.lastEnd>this.quietFor){let n=this.fill(e,t);return n&&this.say(n,t,!1)}return null}skip(e){let t=this.feed.events.findIndex(t=>t.t>=e);this.next=t<0?this.feed.events.length:t,this.queue=[],this.busyUntil=0}tags(e,t,n){let[i,a]=p(this.feed,e),o=Math.abs(i-a),s=new Set,c=d(this.feed,e,this.o.occasion,t,n),l=(e,t)=>e&&s.add(t);l(m(this.o.occasion)>=.7,`stakes`),l(r(this.feed,e).minute>=75,`late`),l(o<=1,`close`),l(o>=3,`over`),l(o===0,`level`),l(i+a===0,`goalless`),l(i+a>=4,`goals`),l(i+a===0&&r(this.feed,e).minute>30,`waited`),l(r(this.feed,e).minute<60,`early`),l(r(this.feed,e).minute>10,`settled`),l(this.o.rain,`rain`),l(!this.o.rain,`dry`),l(this.o.full,`full`),l(c.derby,`derby`),l(c.lead>0,`leading`),l(c.lead<0,`trailing`),l(c.form>=.5,`hot`),l(c.form<=-.5,`cold`),l(c.today.shots>=2&&!c.today.goals,`again`),l(c.today.goals>0,`scorer`);let u=t&&this.o.occasion.form?.[t]||0;return l(u>=.5,`run`),l(u<=-.5,`slump`),s}react(e,t){let{feed:n}=this,r=l(n,e,this.o.occasion),i=this.tags(e.t,`side`in e?e.side:void 0,`player`in e?e.player:void 0);for(let t of k(n,this.tracks,e))i.add(t);if(B.has(e.type)&&r<.5){if(t<(this.rest.get(e.type)??-1))return;this.rest.set(e.type,t+V)}let a={home:this.team(`home`),away:this.team(`away`),score:F(p(n,e.t))};`side`in e&&(a.team=this.team(e.side),a.opponent=this.team(o(e.side))),`player`in e&&(a.player=this.name(e.player));let s=(n,o,s=r,c=0,l=1.6)=>this.queue.push({keys:n,speaker:o,t:e.t,weight:s,names:a,tags:i,pause:c,patience:l,added:t}),u=(e,t,n=r*.6)=>this.rnd()<t&&s(e,`second`,n,.6,6);switch(e.type){case`kickoff`:a.team=this.team(n.decisions?.find(e=>e.call===`restart_taken`&&e.kind===`kick_off`)?.to??`home`),s([`kickoff`],`lead`),u([`kickoff`],1);break;case`shot`:{if(a.keeper=e.keeper&&this.name(e.keeper),e.outcome===`goal`)break;let t=Math.max(0,e.tEnd-e.t)/1.4,o=e.xg>.18||e.outcome===`saved`&&e.xg>.1;if(e.kind===`penalty`){let n=e.outcome===`saved`?`penalty.saved`:`penalty.missed`;s([n],`lead`,Math.max(r,.7),t),u([n],1);break}n.decisions?.some(t=>t.kind===`goal_kick`&&t.call===`out_of_play`&&t.t>=e.t&&t.t<e.tEnd+1.5)&&i.add(`goalkick`);let c=`shot.${e.outcome}${o&&(e.outcome===`saved`||e.outcome===`off`)?`Big`:``}`;s([c],`lead`,r,t),u([c],o||e.outcome===`post`?.85:.3);break}case`goal`:{let t=n.events.find(t=>t.id===e.shot);e.assist&&(i.add(`assist`),a.other=this.name(e.assist));let r=e.own?`goal.own`:`goal.${t?.type===`shot`?t.kind:`open`}`,o=v(n,e,this.o.occasion).map(e=>`goal.${e}`);this.queue=[],s([r],`lead`,1,0,4),o[0]&&s(o,`lead`,.95,.5,14),s([this.rnd()<.5&&o[0]?o[0]:r,r],`second`,.9,o[0]?3.4:2,16);break}case`foul`:if(e.on&&(a.other=this.name(e.on)),n.events.some(t=>t.type===`card`&&Math.abs(t.t-e.t)<.5))break;{let t=n.decisions?.find(t=>(t.call===`foul`||t.call===`advantage`)&&Math.abs(t.t-e.t)<.3),r=t?.call===`advantage`?`advantage`:L[t?.why??``],i=r&&(r===`advantage`||this.rnd()<.6)?[`foul.${r}`]:[`foul`];s(i,`lead`),u(i,.25)}break;case`card`:{let t={yellow:`card.yellow`,"second-yellow":`card.second`,red:`card.red`}[e.card],i=e.card===`yellow`&&R[n.decisions?.find(t=>t.call===`card`&&Math.abs(t.t-e.t)<.3)?.why??``];if(i&&this.rnd()<.7){s([i],`lead`,r,.6,4),u([i],.5);break}s([t],`lead`,r,.6,4),u([t],e.card===`yellow`?.4:1);break}case`offside`:case`corner`:s([e.type],`lead`),u([e.type],.2);break;case`injury`:s([`injury`],`lead`,r,.8,4),u([`injury`],.7);break;case`substitution`:a.player=this.name(e.in),a.other=this.name(e.out),s([`sub`],`lead`),u([`sub`],.3);break;case`tactic`:{let t=e.tactic.mentality-E(n,e.side,e.t).mentality;s([t>0?`tactic.push`:t<0?`tactic.hold`:`tactic`,`tactic`],this.rnd()<.6?`lead`:`second`,.2,0,4);break}case`halftime`:s([`halftime`],`lead`,.55,.4,5),s([`halftime`],`second`,.4,.8,8);break;case`fulltime`:{let[t,r]=p(n,e.t),c=t>r?`home`:`away`;a.team=this.team(c),a.opponent=this.team(o(c)),i.add(t===r?`draw`:`win`),Math.abs(t-r)>=3&&i.add(`big`),s([`fulltime`],`lead`,.9,.5,8),s([`fulltime`],`second`,.5,1.2,12)}}if(e.type===`foul`){let r=n.commentary.find(t=>t.code===`penalty`&&Math.abs(t.t-e.t)<1.5);if(r){let s=r.facts.side;this.queue=[],this.queue.push({keys:[`penalty`],speaker:`lead`,t:e.t,weight:c(n,.78,e.t,this.o.occasion),tags:i,pause:.3,patience:5,added:t,names:{...a,team:this.team(s),opponent:this.team(o(s)),player:e.on&&this.name(e.on)}}),this.queue.push({keys:[`penalty`],speaker:`second`,t:e.t,weight:.5,tags:i,pause:1,patience:8,added:t,names:a})}}}rest=new Map;fill(e,t){let{feed:n}=this,i=this.tags(e),a=u(n,this.tracks,e),{minute:s,added:c}=r(n,e);if(n.events.some(t=>t.type===`fulltime`&&t.t<=e))return null;let l=n.events.findLast(t=>t.type===`goal`&&t.t<=e),d=l&&n.passages.find(t=>e>=t.t0&&e<=t.t0+t.ticks/n.tickRate);if(d&&l.t>=d.t0||n.events.some(t=>t.type===`shot`&&e>=t.t-.6&&e<t.tEnd+1.2))return null;let[m,f]=p(n,e),h={home:this.team(`home`),away:this.team(`away`),score:F([m,f])},y=a.side,_,v=`lead`,g=.1,b=this.carrier(e),x,S=this.tracks.ball(e);if(a.value>.3&&(!S||(y===`home`?S.x:-S.x)>10))_=[`attack`],g=.25;else if(c>0&&s>=90&&this.saidLate<2)_=[`added`,`late`],this.saidLate=2;else if(s>=80&&s<90&&this.saidLate<1)_=[`late`],this.saidLate=1;else if(n.periods[1]&&s>=46&&this.saidLate===0&&e-n.periods[1].start<60&&this.lastFill!==`secondhalf`)_=[`secondhalf`];else{let t=n.commentary.findLast(t=>t.code.startsWith(`spell.`)&&t.t<=e&&e-t.t<90),r=this.rnd(),i=t?.code===`spell.even`&&n.events.some(t=>t.type===`goal`&&t.t<=e&&t.t>e-185);t&&!i&&this.lastFill!==t.code&&r<.5?(_=[t.code,`filler`],t.facts.side&&(y=t.facts.side)):_=r<.62&&b?[`buildup`]:[`filler`]}_[0]!==`buildup`&&_[0]!==`attack`&&this.lastSpeaker===`lead`&&this.rnd()<.6&&(v=`second`),b&&(_[0]===`buildup`&&(y=b.side),b.side===y&&(h.player=this.name(b.id),x=b.id));for(let t of this.tags(e,y,x))i.add(t);for(let t of j(n,y,e))i.add(t);return this.scene(e,i,b),h.team=this.team(y),h.opponent=this.team(o(y)),this.lastFill=_[0],{keys:_,speaker:v,t:e,weight:g,names:h,tags:i,patience:1,pause:0,added:t,fills:!0}}scene(e,t,n){let{feed:r}=this,i=(e,n)=>e&&t.add(n),a=this.tracks.ball(e),o=r.pitch.length/2,s=r.decisions?.findLast(t=>(t.call===`out_of_play`||t.call===`restart_taken`)&&t.t<=e);if(s&&e-s.t<(s.call===`out_of_play`?5:1.5)&&(i(s.kind===`goal_kick`,`goalkick`),i(s.kind===`throw_in`,`throwin`)),!a)return;i(a.y<-18,`nearside`),i(Math.abs(a.x)<o/3,`midfield`),n&&this.around(e,t,a,n);let c=S(r),l=c.findLastIndex(t=>t.t<=e+.05),u=c[l];if(!u||e-u.t>5)return;let d=u.side===`home`?1:-1;if(i(d*a.x>o-16&&Math.abs(a.y)>22,`flag`),u.kind!==`pass`||!u.ok||Math.hypot(a.x-u.x2,a.y-u.y2)>4)return;let m=d*(u.x2-u.x),p=Math.abs(u.y2),f=e=>Math.hypot(e.x2-e.x,e.y2-e.y),h=c.slice(Math.max(0,l-2),l);i(!0,`passed`),i(u.y2>12&&u.y2-u.y>26,`farside`),i(Math.abs(u.x2)<o/2&&Math.abs(u.y2-u.y)>12,`across`),i(m<-4,`back`),i(h.length===2&&[...h,u].every(e=>e.kind===`pass`&&e.ok&&e.side===u.side&&f(e)<16),`triangle`),i(p>18&&p>Math.abs(u.y)+5,`out`),i(m>10&&p>9&&p<28,`channel`),i(f(u)>28&&h.length===2&&h.every(e=>e.kind===`pass`&&e.ok&&e.side===u.side&&f(e)<16),`long`),i(Math.abs(u.y)>20&&d*u.x>o-28&&d*u.x2>o-16.5&&p<15&&e-u.t<3,`cross`)}around(e,t,n,{id:r,side:i}){let{feed:s,tracks:c}=this,l=c.men(e),u=c.men(e-.4),d=s.pitch.length/2,m=i===`home`?1:-1;if(!l)return;let p=(e,n)=>e&&t.add(n),f=t=>a(s,t,e).flatMap((e,n)=>e?[{who:e,...l[t===`home`?n:n+11],was:u?.[t===`home`?n:n+11]}]:[]),h=f(i),y=f(o(i)),_=e=>Math.hypot(e.x-n.x,e.y-n.y),v=h.find(e=>e.who===r),g=h.filter(e=>e!==v),b=Math.min(...y.map(_)),x=e=>m*e.x,C=e=>e.was?(x(e)-x(e.was))/.4:0,w=e=>x(e)>d-16&&Math.abs(e.y)<20,T=!!v&&n.z<.35&&_(v)<1.6&&h.concat(y).every(e=>e===v||_(e)>=_(v));p(T,`foot`),p(!!v&&_(v)<4,`his`);let E=S(s),D=E.findLastIndex(t=>t.t<=e+.05),O=E[D];p(O?.side===i&&E.slice(Math.max(0,D-8),D+1).every(t=>t.side===i||t.t<e-5.1),`keeps`),p(!!O&&[`pass`,`tackle`,`interception`].includes(O.kind),`gained`);let k=h.find(e=>_(e)<1.8);p(!!k&&!!v&&[k,v].every(e=>y.every(t=>Math.hypot(t.x-e.x,t.y-e.y)>5)),`free`),p(b<2.2,`pressed`),p(T&&C(v)>3,`drive`),p(T&&Math.hypot(d-x(v),v.y)<27,`range`),p(T&&w(v),`area`);let A=h.filter(w).length,j=Math.hypot(d-x(n),n.y),M=y.map(x).sort((e,t)=>t-e).slice(1),N=M[0]-M[M.length-1],P=y.filter(e=>x(e)>x(n));p(g.filter(e=>w(e)&&_(e)>4).length>=2,`middle`),p(A>=2&&g.some(e=>e.y>n.y+7&&_(e)<30)&&g.some(e=>e.y<n.y-7&&_(e)<30),`sides`),p(A>=4,`crowded`),p(h.filter(e=>x(e)>d-35).length>=6,`numbers`),p(P.length<=6&&N>32,`thin`),p(P.length<=6&&j<35,`lastpass`),p(g.some(e=>x(e)>x(n)+2&&C(e)>4.5),`runner`)}carrier(e){let t=i(this.feed).findLast(t=>t.t<=e&&t.t>e-5);if(!t)return null;let n=t.kind===`pass`&&t.ok&&e-t.t>.6?t.to:t.slot,r=a(this.feed,t.side,e)[n];return r?{id:r,side:t.side}:null}name(e){let t=this.side.get(e)?.name;return t&&this.o.recorded(t)?t:void 0}team(e){let t=this.feed.teams[e].name.en;return this.o.recorded(t)?t:e===`home`?`the home side`:`the visitors`}say(e,t,n){let r=e.weight>.62?3:e.weight>.3?2:1;this.t-e.t>5&&e.tags.delete(`goalkick`);let i=this.choose(e,r);if(!i)return null;let a=i.pieces.map(t=>`say`in t?t.say:e.names[t.slot]).join(` `).replace(/\s+([,.!?])/g,`$1`).replace(/(^|[.!?]\s+)([a-z])/g,(e,t,n)=>t+n.toUpperCase());e.names.player&&i.text.includes(`{player}`)&&(this.lastNamed=e.names.player),this.used.set(i.id,++this.spoken);let o=function(e,t){let n=e.split(/\s+/).length,r=(e.match(/[.!?](\s|$)/g)??[]).length;return Math.max(.6,n/(2.4+.3*t)+r*.18)}(a,r);return this.busyUntil=this.lastEnd=t+o+.12,this.speaking=e.weight,this.lastSpeaker=i.speaker,this.quietFor=this.o.quiet*(.6+this.rnd()*1.1),{t:e.t,at:t,seconds:o,line:i,text:a,speaker:i.speaker,heat:r,interrupts:n}}choose(e,t){let n=t=>t.speaker===e.speaker&&t.when.every(t=>e.tags.has(t))&&t.pieces.every(t=>`say`in t||e.names[t.slot]);for(let r of e.keys){let i=this.o.lines.filter(e=>e.event===r&&n(e));if(!i.length)continue;let a=e=>Math.max(0,e.heat[0]-t,t-e.heat[1]),o=Math.min(...i.map(a)),s=i.filter(e=>a(e)===o),c=s.filter(e=>!this.used.has(e.id));if(!c.length){let t=s.reduce((e,t)=>(this.used.get(t.id)??0)<(this.used.get(e.id)??0)?t:e);return(e.fills||e.speaker===`second`&&e.weight<.5)&&this.spoken-this.used.get(t.id)<H?null:t}let l=t=>(1+2*t.when.length)*(t.text.includes(`{player}`)&&e.names.player===this.lastNamed&&r===`buildup`?.15:1),u=this.rnd()*c.reduce((e,t)=>e+l(t),0);return c.find(e=>(u-=l(e))<=0)??c[c.length-1]}return null}},L={handball:`handball`,dangerous_play:`danger`,hold:`hold`,push:`push`,tackle:`tackle`,trip:`tackle`},R={dissent:`card.dissent`,delaying_restart:`card.delay`,stopping_promising_attack:`card.promising`},z={dropped_ball:`restart.dropped`,retake:`restart.again`,restart_lost:`restart.lost`,treatment:`treatment`,no_goal:`nogoal`},B=new Set([`foul`,`offside`,`corner`,`substitution`]),V=14,H=60,U=t(),W=function(e){let t=[],n=null;return e.split(`
`).forEach((e,r)=>{let i=e.trim(),a=e=>Error(`script.txt line ${r+1}: ${e}`);if(!i||/^#(?!#)/.test(i))return;if(i.startsWith(`## `)){let[e,t,r=``]=i.slice(3).split(`|`).map(e=>e.trim()),o=/^([1-3])-([1-3])$/.exec(t??``);if(!o)throw a(`heat should look like 1-2, not "${t}"`);let s=r.split(/\s+/).filter(Boolean);for(let e of s)if(!(e in N))throw a(`unknown condition "${e}"`);n={event:e,heat:[+o[1],+o[2]],when:s};return}let o=/^([LS]): (.+)$/.exec(i);if(!o||!n)throw a(`cannot read "${i}"`);let s=o[2].split(/(\{\w+\})/).filter(e=>e.trim()).map(e=>{let t=/^\{(\w+)\}$/.exec(e)?.[1];if(t&&!M.includes(t))throw a(`unknown name slot {${t}}`);return t?{slot:t}:{say:e.trim()}});t.push({...n,id:`${n.event}.${function(e){let t=5381;for(let n=0;n<e.length;n++)t=(Math.imul(t,33)^e.charCodeAt(n))>>>0;return t.toString(36).padStart(7,`0`)}(o[1]+o[2])}`,speaker:o[1]===`L`?`lead`:`second`,text:o[2],pieces:s})}),t}(`# Commentary script, English. One line of speech per line.
#
#   ## event | heat low-high | conditions      starts a section. Heat: 1 calm, 2 lifted, 3 full voice.
#   L: words      the main commentator
#   S: words      the summariser, the second voice, who follows a big line or fills a quiet spell
#
# Names go in braces: {player} {other} {keeper} {team} {opponent} {score}. A name always sits next to a pause
# (start or end of a phrase), so the join is never heard. No he or she: the same bank serves every league.
# Conditions are in format.ts. Every event has lines without names, for names nobody has recorded.

## kickoff | 2-2
L: And we are under way.
L: The whistle goes, and off we go.
L: {team}, get us started.
L: Here we go, then. Ninety minutes to settle it.
L: The talking stops. The football starts.
L: {home}, against {away}. We're off.
L: Kick-off taken, and straight into it.
L: The ball is rolling.
L: Everyone settled? Good. We've begun.
L: First touch, and we're away.
S: You can feel it in here. People have been waiting for this one.
S: First ten minutes matter. Don't give anything cheap away.
S: Let's see who wants the ball.

## kickoff | 2-3 | stakes
L: This is the one they have all been talking about. And it starts now.
L: Listen to that noise. We are under way.
L: No more waiting. The big one begins.
L: Nerves, noise, and now a football match.

## secondhalf | 2-2
L: Back under way for the second half.
L: Forty-five more to play. Here we go again.
L: The second half begins.
L: They're back out, and we're off again.
L: Round two.
S: I'd love to have heard what was said in those dressing rooms.
S: See who comes out quicker. That usually tells you.

## secondhalf | 2-2 | level
L: All square, all to play for. The second half is on.
L: Nothing between them so far. Second half, under way.

## buildup | 1-1
L: No way through yet.

## buildup | 1-1 | keeps
L: {team}, patient here.
L: {team}, keeping it moving.
L: They'll take their time over this.

## buildup | 1-1 | triangle
L: Little triangle there, neatly done.

## buildup | 1-1 | free
L: Nobody pressing. Time to pick a pass.

## buildup | 1-1 | foot pressed
L: Good strength there from {player}.

## buildup | 1-1 | foot free
L: {player}, with time.

## buildup | 1-1 | foot
L: {player}.
L: Now {player}.
L: {player}, looking up.
L: {player}, on the turn.
L: Neat footwork from {player}.

## buildup | 1-1 | foot gained
L: Picked up by {player}.

## buildup | 1-1 | farside
L: Switched to the far side.

## buildup | 1-1 | across
L: Worked nicely across the middle.

## buildup | 1-1 | across keeps
L: Side to side, waiting for the gap.

## buildup | 1-1 | back
L: Back they go, and start again.

## buildup | 1-1 | back his
L: Back to {player}.

## buildup | 1-1 | out his
L: Out to {player}.

## buildup | 1-1 | passed
L: Simple ball. Good ball.

## buildup | 1-1 | passed his
L: And on it goes, to {player}.

## buildup | 1-1 | midfield
L: Tidy in midfield.

## buildup | 1-1 | channel
L: Into the channel.

## buildup | 1-1 | long
L: Short, short again, and now long.

## attack | 2-2
L: Here come {team}.
L: This looks promising.
L: Dangerous, this.
L: Quickly now, from {team}.
L: The crowd can sense something.

## attack | 2-2 | hot foot
L: The form player has it. {player}.
L: {player}, and look who's nervous now.

## attack | 2-2 | range
L: Go on, have a look at goal.

## attack | 2-2 | runner
L: Heads up, look up, there's a run.

## attack | 2-2 | thin
L: The defence is stretched.
L: It's opened up.

## attack | 2-2 | lastpass
L: One more pass and they're in.

## attack | 2-2 | numbers
L: Numbers forward for {team}.

## attack | 2-2 | crowded
L: They're queuing up in the box.

## attack | 2-2 | sides
L: Options left and right.

## attack | 2-2 | middle
L: Runners in the middle.
L: Can they pick someone out?

## attack | 2-2 | drive free
L: {opponent}, backing off.

## attack | 2-2 | foot free
L: Space here for {player}.

## attack | 2-2 | drive
L: {player}, driving forward now.

## attack | 2-2 | area
L: {player}, into the area.

## attack | 2-2 | cross
L: Whipped in.

## corner | 1-2
L: Corner to {team}.
L: Behind for a corner.
L: It'll be a corner.
L: Over to the flag they go.
L: That's a corner kick, {team}.
S: Attack the ball. That's all it is. Want it more.
S: Somebody has to pick up the runner at the back post.

## corner | 1-2 | loaded
L: Up come the big ones from the back.
L: Corner. A chance to load the box.

## corner | 1-2 | more
L: Another set piece to defend for {opponent}.

## corner | 2-2 | late close
L: Corner, and the clock is ticking.
L: Late corner. Hold your breath.

## corner | 2-2 | late close everybody
L: Everybody forward for this corner.

## shot.saved | 1-2
L: Saved by {keeper}.
L: Shot. Saved.
L: Good height for the keeper, that.
L: On target, no real power.
L: That one's never beating {keeper}.
S: Decent effort. Makes the goalkeeper work, at least.
S: The keeper read that one early.

## shot.saved | 1-2 | central
L: Hit well enough. Placed poorly.
S: Has to hit the corners from there.

## shot.saved | 1-2 | straight
L: Straight at the goalkeeper.

## shot.saved | 1-2 | held
L: Comfortable for {keeper}.
L: Down goes {keeper}, and holds it.
L: {player}, has a go. Held.
L: {player}, tries one. The keeper has it covered.

## shot.savedBig | 2-3
L: Oh, what a save!
L: What a save from {keeper}!
L: Brilliant goalkeeping!
L: How did that stay out?
L: Denied! By {keeper}!
L: A huge hand from {keeper}!
L: Tipped away! Somehow!
L: The goalkeeper gets there! Remarkable!
L: That was going in. It was going in!
L: {keeper}! Oh, that is special!
L: They were up celebrating. Then the glove came out.
S: That's as good as a goal. It really is.
S: Strong wrist. Strong wrist, and a big heart.
S: The striker does nothing wrong there. Nothing at all.
S: That's why you pay for a proper goalkeeper.

## shot.savedBig | 2-3 | sitter
L: {player}, must score. Saved!

## shot.savedBig | 2-3 | pointblank
L: Point blank, and it's kept out!

## shot.savedBig | 3-3 | late close
L: Saved! At a time like this! What a save!
L: This late, and the goalkeeper stands tall!
S: That save is worth points. Actual points.

## shot.savedBig | 3-3 | late close notahead
L: {keeper}! Has that just won them something?

## shot.off | 1-2
L: Off target.
L: Never troubled the goalkeeper.
L: Snatched at it a little.
L: Sliced away from goal.
L: Good idea. Poor finish.
S: Better options there. Should've squared it.
S: You don't mind that. Somebody has to take one on.
S: Rushed. There was another second there.

## shot.off | 1-2 | afar
L: {player}, from distance. No.
L: Ambitious, from {player}.

## shot.off | 1-2 | over_bar
L: Over the bar from {player}.
L: Always rising, that one.
L: Leaning back, and up it goes.
L: That's one for the crowd to catch.
S: Get your body over the ball. First thing they teach you.

## shot.off | 1-2 | wide
L: Wide.
L: Dragged wide by {player}.

## shot.off | 1-2 | goalkick
L: Goal kick.

## shot.offBig | 2-3
L: Oh, that's a big chance gone!
L: Missed! How has that been missed?
L: What a chance! What a chance for {player}!
L: It was all there, and it's gone begging!
L: Heads in hands, all around the ground.
S: That'll be on the mind tonight.
S: Too much time. That's the worst thing for a striker, time.
S: Everything right, until the finish.
S: Those come back to haunt you.

## shot.offBig | 2-3 | inches
L: Inches! Just inches from {player}!

## shot.offBig | 2-3 | sitter
L: You will not see many better chances than that!
S: That has to go in. No other way to say it.

## shot.offBig | 2-3 | wide
L: Past the post! {player}, cannot believe it!

## shot.offBig | 2-3 | wide sitter
L: {player}, has to score! Wide!

## shot.offBig | 3-3 | late close
L: That was the moment! That was the moment, and it's gone!
S: You wait all game for that one. All game.

## shot.offBig | 3-3 | late close wide
L: Late, late chance! Wide!

## shot.blocked | 1-2
L: Blocked!
L: Good block.
L: Body in the way.
L: {player}, shoots. Blocked.
L: Charged down.
L: Brave defending from {opponent}.
L: It hits a defender.
L: Thrown themselves in front of it.
L: Crowded out in there.
L: No way through for {player}.
S: That'll sting in the morning.
S: Managers love that. Absolutely love it.
S: Proper defending. Not pretty. Proper.

## shot.post | 3-3
L: {player}! Against the woodwork!
L: The frame of the goal saves them!
L: The goal is still shaking!
L: So close! So very close, from {player}!
S: Another inch and we're talking about goal of the season.
S: You can't get closer. You simply can't.
S: The keeper's just turning round to see where it went.

## shot.post | 3-3 | upright
L: Off the post!
L: It's hit the post!
L: Oh, it's come back off the post!
L: Hit it beautifully, and it's struck the post!
L: Beaten the keeper, not the upright!

## goal.open | 3-3
L: Goal!
L: {player}! Goal!
L: It's in! {player}!
L: And that's in the net!
L: {player}, scores!
L: Buried! Absolutely buried!
L: Beautifully finished by {player}!
L: Oh yes! What a goal!
L: Tucked away! {player}!
L: There it is! There's the goal!
L: {team}, have scored!
L: That is clinical! {player}!
L: Coolest head in the ground! {player}!
L: Swept in! Lovely goal!
L: They've done it! {team}!
L: {player}, makes no mistake!
S: Look at the composure. No panic at all.
S: That's a striker's finish. Head down, through the ball.

## goal.open | 3-3 | building
S: They've been building to that. You could see it coming.

## goal.open | 3-3 | unmarked
S: Where's the marking? Somebody has to be tighter than that.
S: You give a player that much room, that's what happens.

## goal.open | 3-3 | move
S: Lovely move. Everybody touched it, and nobody rushed it.

## goal.open | 3-3 | firstshot
L: One chance, one goal!

## goal.open | 3-3 | corners
L: Into the corner! No chance for the goalkeeper!

## goal.open | 3-3 | assist
S: Great work from {other}. Half that goal belongs there.
S: What a pass that is, from {other}.
S: The pass makes that goal. What a pass.

## goal.open | 3-3 | assist fromside
S: Watch the ball in, from {other}. That's the hard part.

## goal.header | 3-3
L: Headed in!
L: {player}! With the head!
L: Up went {player}! What a header!
L: Bullet header! In!
L: Nobody was beating {player}, to that!
L: Climbed highest, and buried it!
L: It's in! A towering header!
L: Met it perfectly! {player}!
S: Timing. It's all in the timing of the run.
S: Up early, hung there, and picked a spot.

## goal.header | 3-3 | unmarked
S: Free header. In that position. You can't do it.

## goal.freekick | 3-3
L: Straight in from the free kick!
L: {player}! Up and over the wall!
L: Oh, that is magnificent! From the free kick!
L: Round the wall and in! {player}!
L: You could watch that all night! What a free kick!
L: Bent it, dipped it, scored it!
S: You can put ten in that wall. Doesn't matter.
S: Hours and hours on the training ground, that is.

## goal.freekick | 3-3 | rooted
L: The keeper never moved! What a strike!

## goal.penalty | 3-3
L: Scores! From the spot!
L: Penalty scored! {player}!
L: No nerves at all! In it goes!
L: Ice cold! {player}!
S: Best kind of penalty. The one that goes in.
S: Pick your side, don't change your mind. Perfect.

## goal.penalty | 3-3 | corners
L: Into the corner! That's how you take one!

## goal.own | 2-3
L: Oh no! It's an own goal!
L: Turned into the wrong net!
L: They've scored it for them!
S: You have to feel for the defender. Has to try and clear it.
S: Wrong foot, wrong place, wrong end.

## goal.own | 2-3 | outfield
L: Off a defender, and in! That is cruel!

## goal.first | 2-3
L: The deadlock is broken! {score}.
L: And {team}, have the lead!
L: We have a goal! {score}!
L: First blood, to {team}!
S: That changes everything about this game now.
S: Now we'll see what the other lot are made of.

## goal.equaliser | 3-3
L: They're level! {score}!
L: The equaliser! {team}, are back in it!
L: All square again! {score}!
L: We start again! {score}!
L: Back they come! {team}!
L: You could not keep them down! {score}!
S: Fair play. Heads could have dropped, and they didn't.
S: Level again. And you'd have to ask who wants it more now.
S: Back to square one. It's a new game from here.

## goal.lead | 3-3
L: {team}, are in front!
L: In front! {score}!
L: Now they lead! {score}!
L: And it's {team}, who have the advantage!
L: They have the lead now! And how they wanted it!
S: They've earned that lead. Now they have to look after it.
S: Being in front is one thing. Staying there is another.

## goal.comeback | 3-3
L: They were behind! Now they lead!
L: Turned around! Completely turned around! {score}!
L: From losing it, to leading it! {team}!
S: You talk about character. There it is.
S: What a swing that is. You can feel it in the ground.
S: From behind, to in front. That takes some doing.

## goal.extend | 2-3
L: They have daylight now. {score}.
L: Another! {score}!
L: That gives {team}, breathing space.
L: Two in it! {score}!
S: That's the one that settles the nerves.
S: They'll take some catching now.

## goal.rout | 2-2
L: And another one. {score}.
L: This is getting out of hand. {score}.
L: They're enjoying themselves now, {team}.
L: Too easy, that. {score}.
S: The legs have gone, and so have the heads.
S: You just want the whistle when it's like this.

## goal.back | 3-3
L: They've got one back! {score}!
L: Hang on a minute! {score}!
L: Is this over? It is not over!
L: Lifeline! {team}, have a lifeline!
S: Now watch the nerves. Now you'll see them.
S: One goal. That's all it is now. One goal.
S: Everyone in here believes it again.

## goal.consolation | 1-2
L: A goal to take home, at least, for {team}.
S: A bit of pride. That's all it is, but pride counts.

## goal.consolation | 1-2 | beyond
S: Too little, I think. But you still have to go and score it.

## goal.consolation | 1-2 | beyond onlygoal
L: One back. It's likely too late to matter.

## goal.latewinner | 3-3
L: Can you believe it? {score}! Can you believe it?
L: Bedlam! Absolute bedlam! {team}!
L: Late! So late! And so important!
L: Remember the name! {player}!
L: This place has come apart! {score}!
S: I've got goosebumps. I have actually got goosebumps.
S: This is why nobody leaves early. Nobody should ever leave early.

## goal.latewinner | 3-3 | death
L: They've won it! They have surely won it!
L: At the very end! At the very, very end! {player}!
L: Right at the death! They've scored right at the death!
S: There's no answer to that. There's no time for an answer.

## goal.lateequaliser | 3-3
L: Out of nothing! Out of nowhere! {score}!
L: From the jaws of defeat! {player}!
S: That feels like a win. For the others, it feels like a defeat.

## goal.lateequaliser | 3-3 | death
L: They've rescued it! {score}! Right at the end!
L: Would you believe it! Level, at the last!
S: Seconds away. They were seconds away.

## goal.hattrick | 3-3
L: That's three! {player}, has three!
L: A hat-trick! {player}, takes the match ball home!
L: One, two, and now three!
S: Some days it just falls for you. Take it. Enjoy it.
S: Three goals. Whatever happens now, somebody's keeping that ball.

## goal.brace | 3-3
L: And again! It's {player}, again!
L: Two for {player}!
S: Can't leave that one alone for a second. They've done it twice.
S: Two now. And you can see who wants a third.

## foul | 1-1
L: Free kick.
L: Foul by {player}.
L: Up goes the arm. Free kick, {opponent}.
L: That's a foul on {other}.
L: The referee's seen it.
L: Bit clumsy from {player}.
L: No complaints there.
L: Whistle goes.
S: Doesn't need to do that. There was cover.
S: Clever foul, if you're on their side.
S: That's a tired leg, that.

## foul | 1-1 | holding
L: Little pull on the shirt.

## foul | 1-1 | leg
L: {player}, caught that one late.
L: Brought down, {other}.

## foul | 1-1 | leg behind
L: Clipped from behind.

## foul | 2-2 | box
L: Free kick, and that's in a dangerous place.
L: That's shooting distance.
L: They'll fancy this one, {opponent}.
S: Why give one away there? Why?

## card.yellow | 2-2
L: Yellow card.
L: Booked. {player}.
L: Into the book goes {player}.
L: The card is out. It's yellow.
L: That's a booking, for {player}.
L: Yellow, and no arguments.
L: Name taken.
S: Fair enough. That's a booking all day long.

## card.yellow | 2-2 | longway
S: Has to be careful now. Long way to go on a yellow.

## card.yellow | 2-2 | forteam
S: Takes one for the team there.

## card.yellow | 2-2 | enough
L: The referee has had enough of that.

## card.second | 3-3
L: Second yellow! Off you go!
L: That's two! {player}, is off!
L: Yellow, and then red! The match is over for {player}!
L: Oh, that's foolish! {player}, has to walk!

## card.second | 3-3 | forfoul
S: On a booking. You cannot make that tackle on a booking.

## card.red | 3-3
L: Red card!
L: It's red! {player}, is off!
L: Sent off! {team}, are a player short!
L: Straight red! No hesitation from the referee!
L: The long walk, for {player}!
L: Off! And that changes the whole match!
S: Now it's about shape. Two lines, stay narrow, and suffer.
S: You leave your friends a player short. That's what hurts.

## penalty | 3-3
L: Penalty!
L: It's a penalty! To {team}!
L: The referee points to the spot!
L: Down goes {player}! Penalty!
L: No doubt in the referee's mind! Penalty kick!
L: Spot kick, {team}!
S: You could see it from up here, clear as day.
S: Now then. Who fancies this?

## penalty | 3-3 | contact
S: Silly challenge. Going nowhere. Silly.

## penalty.saved | 3-3
L: Saved! {keeper}, has saved the penalty!
L: No! It's kept out! The penalty is saved!
L: The goalkeeper wins it! What a save from the spot!
L: {player}, from the spot. Saved!
S: Never looked sure. You can tell, on the walk up.
S: Big hands, big moment. Brilliant.

## penalty.missed | 3-3
L: Missed! The penalty is missed!
L: No! It's not gone in!
L: {player}, has missed from the spot!

## penalty.missed | 3-3 | missed
S: Pick a side. Any side. Just hit the target.
S: You have to make the keeper work. At the very least.

## offside | 1-1
L: Flag's up.
L: Offside, {player}.
L: Caught by the line.
L: Offside. Well held at the back.
L: The flag spoils it.
L: Good line from {opponent}.
S: Hold the run. Just hold it. The ball was coming.

## offside | 1-1 | backfour
S: That's a back four that talks to each other.

## offside | 1-1 | narrow
L: Just gone too soon.
L: Half a yard too keen, {player}.

## sub | 1-1
L: There's a change here.
L: On comes {player}.
L: {player}, on for {other}.
L: A change for {team}.
L: Off goes {other}.
L: Fresh legs for {team}.
L: Good hand from the crowd as the board goes up.
L: Substitution being made.
L: Here comes {player}.
S: Makes sense. The legs were going there.
S: Big chance for a player coming off the bench.
S: Something had to change. That's the change.

## sub | 1-2 | late
L: Late throw of the dice, this.
L: {player}, has a few minutes to make a name.

## sub | 1-2 | late notbehind
L: A change to eat up the clock, or a change to win it?

## injury | 1-1
L: There's a player down.
L: {player}, is down, and it doesn't look good.
S: You never like to see that. Whoever you support.
S: You can tell straight away. That hand goes up, you know.

## injury | 1-1 | goesoff
L: That's the end of the day for {player}.
L: Can't carry on. That's a real shame.

## injury | 1-1 | stopped
L: Play's stopped. We hope it's nothing serious.

## injury | 1-1 | physio
L: The physio's on.

## tactic.push | 1-2
L: {team}, are pushing more bodies forward.
L: A signal from the touchline. Forward, everyone.
L: They're going for it now, {team}.
S: Brave. Leaves the back door open, mind.

## tactic.hold | 1-1
L: {team}, are dropping deeper.
L: Happy to sit in now, {team}.
S: Protect what you've got. Nothing wrong with that.
S: Careful. Sit too deep, and you invite trouble.

## tactic | 1-1
L: Instructions coming from the touchline.
L: They've moved a few things around, {team}.
S: Little tweak. Could make a big difference.

## tactic | 1-1 | reshaped
L: A change of shape there from {team}.

## spell.control | 1-1 | ontop
L: {team}, are running this at the moment.
S: They need a foot on the ball. Slow it all down.
S: Pressure's one thing. You have to turn it into goals.
S: They look a yard quicker everywhere.

## spell.control | 1-1 | oneway
L: It's one-way traffic just now.
L: All {team}, this spell.
L: They can't get out, {opponent}.

## spell.even | 1-1
L: Even stuff, this.
S: Somebody has to take a risk soon.

## spell.even | 1-1 | close
L: Not much in it.
L: Neither side giving an inch.
L: Cagey. Very cagey.
S: It's a bit of a chess match at the moment.
S: One moment decides this. One moment, one mistake.

## filler | 1-1
S: These are the minutes that don't make the highlights. They win you matches, though.
S: Watch the full-backs. Everything starts there.
S: I like the look of the wide areas today. There's room.
S: Talk to each other. That's what I want to hear down there.
S: Do the simple things. The rest comes.
S: The best players always look like they've got more time.
S: It's the second ball. Whoever wins the second ball wins this.
S: Look at the distances between the lines. That's good coaching.
S: Funny old game. You can boss it for an hour, and lose it in ten seconds.

## filler | 1-1 | settled
L: You wonder which bench will blink first.

## filler | 1-1 | settled calm
L: A bit of a lull.
L: The game's found its rhythm.
L: Quiet spell. Those don't usually last.

## filler | 1-1 | throwin
L: Throw-in.

## filler | 1-1 | goalkick
L: Goal kick. A moment to breathe.

## filler | 1-1 | nearside
L: Down by the near side now.

## filler | 1-1 | midfield
L: Midfield battle, this.

## filler | 1-1 | early
L: Plenty of time left.

## filler | 1-1 | early notbehind
L: No rush from {team}.

## filler | 1-1 | full
L: Lovely sound, a full ground on a match day.

## filler | 1-1 | dry
S: Good pitch, good crowd, no excuses.

## filler | 1-1 | waited
S: One goal and this opens right up.
S: I don't mind a nil-nil. I mind a dull one, and this isn't that.
L: Still no goals.
L: Still waiting for that first goal.

## filler | 1-1 | rain
L: The rain keeps coming.
L: Greasy surface out there now.
S: Shoot on a day like this. Always shoot. It skips off the turf.

## filler | 1-1 | goals
L: We've not been short of goals.
L: You wouldn't bet against another one.

## filler | 1-1 | goals bothscored
S: Neither defence will want to watch this back.

## late | 2-2 | close
L: Into the last ten, and it's still in the balance.
L: Time is becoming the enemy.
L: {score}, and the minutes are running out.
L: Tense now. Listen to them.
L: Every clearance gets a cheer now.
L: Nails being bitten, all around me.
S: Legs are heavy, minds are heavy. This is when mistakes come.
S: Keep it in the corner. Keep it anywhere but here.
S: One chance. They'll get one more chance. They always do.

## late | 1-1 | over
L: The seats are starting to empty.
L: Playing out time now.
S: Get the fit ones off, that's what I'd be thinking now.

## late | 1-1 | over longsettled
L: It's been settled for a while, this.

## added | 2-2 | close
L: Into added time.
L: Added time. Last chance for somebody.
L: They're whistling for the end, and it's not coming.
S: Longest few minutes of your life, these.

## added | 2-2 | close board
L: The board goes up. A few more minutes to find.

## halftime | 1-2
L: And there's the whistle. Half-time.
L: Half-time. {score}.
L: That's the break. {score}.
L: Time for a breather.
L: {score}, at the interval.
L: Off they go, down the tunnel.
S: Plenty to think about for both managers.
S: Be honest at half-time. That's all you can ask. Be honest.

## halftime | 1-2 | goalless
L: Goalless at the break.
L: No goals yet. Still nil-nil at half-time.
S: It needs somebody to grab it by the collar.

## fulltime | 2-3 | win
L: It's all over!
L: That's the final whistle! {score}!
L: Full-time. {score}.
L: And {team}, have won it.
L: There it is. The points go to {team}.
L: The whistle goes, and the arms go up!
L: Job done, {team}.
S: Deserved it. Over the ninety, they deserved it.
S: That's a good day's work.
S: Enjoy that one tonight. Then forget it, and go again.

## fulltime | 3-3 | win close
L: It's over! They have hung on! {score}!
L: The whistle! The relief! {team}, have done it!
S: Ugly, brave, and worth every bit as much.

## fulltime | 2-2 | draw
L: Full-time, and they share it. {score}.
L: Nothing to separate them. {score}.
L: Honours even.
L: A point each, and I think both would have taken it.
S: Fair result, that. Neither one will be too upset.
S: Somebody will look at that as two points dropped.

## fulltime | 2-3 | big
L: Emphatic! {score}!
L: A thumping! There's no other word for it! {score}!
S: That's a statement. People will notice that score.
S: Long week ahead for the other lot.

## goal.derby | 3-3
L: In the derby! Of all the games to score in!
L: They'll talk about that one all year round here!
L: A derby goal! There's nothing quite like it!
L: Listen to that! That's what this one means!
S: You score in this game and you never buy your own dinner again.
S: Forget the table. Today, that's the only goal in the world.
S: That's the one you dream about as a kid. This game. That end.

## goal.fourth | 2-3
L: And that's four!
L: Four! {score}!
L: Number four, for {team}!
L: They're enjoying themselves now. That's four.
S: That's four. The rest is about enjoying it.
S: No need to run to the corner flag for that one. It's over.
S: Four goals. You can play with a smile after that.

## replay | 1-2
L: Let's have another look at that.
L: Here it is again.
L: Watch it once more.
L: One more time.
L: And from another angle.
S: Watch this. Watch it again.
S: Look at it here. Just look at it.
S: You see it better from here.
S: There. That's the moment, right there.

## crowd.singing | 1-2
L: The drums have started.
L: Listen to that. They're bouncing in that stand.
L: Plenty of noise from the home fans.
S: You hear that as a player. Your legs feel lighter.
S: That's a happy ground, that is.

## crowd.awaysinging | 1-2
L: You can hear the away end from here.
L: Drums going, over in the away corner.
S: Fair play to the away fans. They haven't stopped.
S: It's a long way to come. They're enjoying it, though.

## crowd.quiet | 1-2
L: It's gone very quiet in here.
L: The only noise is from the far corner.
S: You could hear a pin drop. Apart from up there in the corner.
S: That's knocked the wind out of the place.

# ---- Rivalry, scoreline and form. Form comes from the game (occasion.form); without it these lines never come up.

## kickoff | 2-3 | derby
L: Neighbours, and nobody here needs reminding.
L: Derby day. We're off.
S: Forget the table today. This one stands on its own.
S: Whoever loses this hears about it at work tomorrow.

## buildup | 1-1 | derby
L: No room in midfield. There never is in this one.
L: Every touch gets a reaction today.

## foul | 1-2 | derby
L: That one had some history in it.
L: Nobody pulls out of those today.
S: There'll be more of those before the end. It's that kind of day.

## card.yellow | 2-3 | derby
L: In the book. It was always going to boil over.
S: Everybody has to calm down now. They won't.

## shot.off | 1-2 | derby wide
L: Wide. And don't the other lot enjoy that.

## buildup | 1-1 | leading late keeps
L: {team}, happy to let the clock run.
L: No hurry at all now from {team}.

## buildup | 1-1 | leading late flag
L: Into the corner. You know why.

## buildup | 1-1 | trailing late
L: {team} need to find something.
L: Time is short for {team}.
L: Quicker, they have to be quicker.

## attack | 2-2 | trailing close
L: Here's a chance to get back into it, for {team}.
L: They need this. Here they come.

## attack | 2-2 | leading late
L: This could settle it.
L: Another one here would feel like plenty.

## shot.saved | 1-2 | trailing
L: Saved. Still behind, {team}.

## shot.savedBig | 2-3 | trailing late
L: Kept out! How many more chances will they get?
S: That was the moment. That was the one.

## shot.offBig | 2-3 | trailing close
L: Oh, that would have changed everything!

## shot.offBig | 2-3 | leading late close
L: That would have finished it!
S: Leave the door open like that, and somebody walks through it.

## shot.off | 1-2 | again
L: {player}, again. And again, no.
L: Another one off target, from {player}.
S: Keep shooting. One of them goes in.

## shot.saved | 1-2 | again
L: {player} again, and saved again.
S: That's becoming a private battle, those two.

## shot.savedBig | 2-3 | again
L: Denied once more, {player}!

## shot.off | 1-2 | hot
S: Weeks like these, you shoot from anywhere.
L: Off target. That's rare lately, from {player}.

## shot.offBig | 2-3 | cold
L: Another one gets away, from {player}!
S: When it isn't going for you, that's what happens.
S: You can see it in the shoulders. Confidence, that's all it is.

## shot.off | 1-2 | cold
L: It's still not falling for {player}.

## buildup | 1-1 | scorer his
L: {player}, with a goal already today.

## goal.open | 3-3 | hot
L: {player}! Who else? Goal!
L: In! There's no stopping {player}!
S: Everything turns to gold at the moment.

## goal.header | 3-3 | hot
L: Headed in! Of course it's {player}!

## goal.open | 3-3 | cold
L: {player}! At last! At last!
L: Goal! The wait is over for {player}!
S: Look what that means. Weeks of waiting, all gone in one second.

## goal.header | 3-3 | cold
L: Headed in! The wait is over for {player}!

## goal.penalty | 3-3 | cold
L: Scored! What a relief for {player}!

## goal.open | 3-3 | again
L: {player}! It goes in at last!
S: Told you. Keep shooting.

## filler | 1-1 | run
S: You can see where the results have come from, with {team}.
S: Winning becomes a habit. They've got the habit.

## filler | 1-1 | slump
S: Not much belief there, with {team}. Not after the last few weeks.
S: They need a result. Any result.

## halftime | 1-2 | derby
S: Heated. And there's another half of it.

## fulltime | 2-3 | win derby
L: That's it! And the bragging rights belong to {team}!
S: They'll be singing about that one until the next one.

## crowd.chant | 1-2
L: And now they're singing.
L: Up goes the song, all round the ground.
S: That's what winning does. Everybody knows the tune.
S: Lovely sound, that, if it's yours.

## crowd.awaychant | 1-2
L: Singing now, from the far corner.
L: The away fans have found their voice.
S: They'll sing all the way home, that lot.
S: You'd think they were the home side.
S: A few hundred, and you hear every one of them.
S: Never stop, that lot. Win or lose.

# What the referee decides, as the match file tells it.

## foul.advantage | 1-2
L: Foul, but play goes on.
L: The referee waves it on.
L: Advantage. Good refereeing, that.
L: Arms out, play on.
S: Good spot. Let them play.
S: That's what you want from a referee.

## foul.handball | 1-2
L: Handball.
L: Off the arm. Free kick.
L: It's struck a hand, and the whistle goes.
L: Handball, says the referee. {player}.
S: Where are your arms supposed to go?
S: Can't have many complaints. The arm was up.

## foul.danger | 1-2
L: High boot. That's dangerous.
L: The foot was up, and the referee didn't like it.
L: Dangerous play. Free kick.
S: Nobody got hurt. Lucky, that.

## foul.hold | 1-1
L: A handful of shirt there.
L: Holding. Seen by the referee.
L: Pulled back. Free kick.
L: Tugging away at the shirt, {player}.
S: Do that in the box and you're in real trouble.

## foul.push | 1-1
L: A push, and that's a free kick.
L: Little shove from {player}.
S: Didn't need to do it. The ball was going nowhere.

## foul.push | 1-1 | behind
L: Hands in the back.

## foul.tackle | 1-2
L: Got the player, not the ball.
L: Took everything there. {player}.

## foul.tackle | 1-2 | tackle
L: Late tackle, and the referee's straight there.
S: Goes to ground too early. That's always a risk.

## card.dissent | 2-2
L: Booked for talking.
L: And that's a yellow card for something that was said.
L: {player}, had a word too many.
S: Of all the ways to get booked. Silly.
S: No referee has ever changed a decision because somebody shouted.

## card.delay | 2-2
L: Yellow card, for wasting time.
L: The referee's had enough of the waiting.
S: Get on with it. That's the message.

## card.promising | 2-2
L: Stops the attack, takes the card.
L: They were away there. Yellow card.
S: A clever foul, if there is such a thing.

## restart.dropped | 1-1
L: Dropped ball.
L: The referee stopped it there. We'll go again with a dropped ball.

## restart.dropped | 1-1 | hurt
S: Fair enough. Safety first.

## restart.again | 1-2
L: That has to be taken again.
L: Not happy with that one, the referee. Once more.

## restart.again | 1-2 | moved
S: Somebody moved too early.

## restart.lost | 1-1
L: Taken wrongly, and it goes to the other side.

## restart.lost | 1-1 | foulthrow
L: Foul throw. You don't see many of those.
S: First thing they teach you. Both feet down.

## treatment | 1-1
L: Somebody's down, and needs some treatment.
L: A pause while the physio has a look.
S: Let's hope it's only a knock.

## nogoal | 2-3
L: No goal! It doesn't count!
L: It's in, but the referee says no!
S: Wait. Look at the referee.
S: You celebrate, you turn round, and it's gone. Cruel game.
`),G=2.2;function K({feed:e,view:t,occasion:n}){let[r,i]=_.useState(null);return _.useEffect(()=>{let r=(e.conditions?.rain??0)>.1,a=new I(e,{lines:W,occasion:n.current,rain:r}),o=0,s=setInterval(()=>{let e=t.current?.state();if(!e?.playing)return;let n=performance.now()/1e3,r=a.frame(e.t,n);r?(o=n+Math.max(G,r.seconds),i({text:r.text,heat:r.heat})):n>o&&i(null)},250);return()=>clearInterval(s)},[e,t,n]),r&&U.jsx(`p`,{className:`app-caption`,"data-heat":r.heat,children:r.text})}export{K as default};