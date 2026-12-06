/* Quinn's Comeback: daily workout plan + affirmations.
   The plan is chosen by weeks since surgery (phase) and day of the week (focus).
   General conditioning only: anything that loads the repaired knee follows her PT's protocol first. */
(function(){
const P=[ // phase windows in days since surgery
 {upTo:42,  name:'Protect & activate', when:'Weeks 3–6',
  note:'Train like the D1 athlete you are everywhere the knee is safe: upper body, core, hips and stick skills. Left-knee work is only what your PT recommends. Wear the brace if you were told to, and stop anything that causes left-knee pain or swelling.'},
 {upTo:84,  name:'Rebuild', when:'Weeks 7–12',
  note:'More leg work, per PT recommendation. Slow, smooth, pain-free reps. Left knee stays in line with your second toe.'},
 {upTo:182, name:'Strength', when:'Months 3–6',
  note:'D1 strength block. Heavy, clean reps; no knee caving in, especially the left. Only add weight when the last reps still look clean.'},
 {upTo:273, name:'Power & running', when:'Months 6–9',
  note:'Running, jumping and cutting per PT recommendation, one step at a time. Land soft, knees over toes.'},
 {upTo:9999,name:'Return to sport', when:'Months 9–12',
  note:'Getting game-ready for D1 lacrosse: game-speed conditioning, cutting and injury prevention. Keep doing the warm-up before every session, all season.'}];

const WU=[ // warm-ups per phase
 [['Arm circles + band pull-aparts','2 min'],['PT activation: quad sets + ankle pumps','2 × 10']],
 [['Stationary bike per PT recommendation','5 min'],['Band pull-aparts + glute bridges','2 × 10']],
 [['Bike or brisk walk','5 min'],['Leg swings, band walks, glute bridges','1 round']],
 [['Dynamic warm-up: skips, lunges, leg swings','8 min'],['Band walks + single-leg balance','1 round']],
 [['Injury-prevention warm-up: jog, skips, lunges, planks, balance','10 min']]];
const CD=[['Cool-down: stretch + 2 min slow breathing','5 min']];

// W[phase][weekday] ; weekday 0 = Sunday
const W=[
 [ // ---- Protect & activate (weeks 3–6)
  {t:'Recovery day',m:30,b:[['Your PT home exercises','as prescribed'],['Ice + elevate if the knee is swollen','15 min'],['Upper-body + healthy-side stretches','10 min'],['Write down one win from this week','2 min']]},
  {t:'Upper body push + core',m:45,b:[['Seated dumbbell shoulder press','4 × 8'],['Dumbbell chest press (bench or floor)','4 × 8'],['Seated overhead triceps extension','3 × 12'],['Seated med-ball rotational throws (shooting power)','3 × 8/side'],['Dead bug (healthy-leg reach only if needed)','3 × 8/side'],['Wall plank or forearm plank if comfortable','3 × 20 s'],['Stationary bike per PT recommendation','10–15 min']]},
  {t:'Hips + PT program',m:35,b:[['PT program: quad sets, straight-leg raises, heel slides','as prescribed'],['Double-leg glute bridge (pain-free range)','3 × 10'],['Clamshells','3 × 12/side'],['Calf raises holding the counter','3 × 12'],['Seated band rows','3 × 12'],['Stationary bike per PT recommendation','10–20 min']]},
  {t:'Upper body pull + core',m:45,b:[['Single-arm dumbbell row (bench supported)','4 × 8/side'],['Seated band woodchops (high to low)','3 × 10/side'],['Grip: seated farmer holds or towel squeezes','3 × 30 s'],['Band face pulls','3 × 12'],['Seated biceps curls','3 × 12'],['Band pull-aparts','3 × 15'],['Seated Pallof press','3 × 10/side'],['Curl-ups','3 × 12']]},
  {t:'Upper-body conditioning + bike',m:40,b:[['Stationary bike per PT recommendation','10–20 min'],['Seated circuit: punches, band rows, overhead press, band pull-aparts','30 s on / 30 s off × 10'],['Healthy-leg calf raises','3 × 15'],['PT straight-leg raises','as prescribed'],['Side-lying hip abduction','3 × 12/side']]},
  {t:'Full-body circuit (seated & supported)',m:40,b:[['3 rounds: dumbbell press × 10, row × 10, dead bug × 8/side, side-lying hip lift × 12, band pull-apart × 15','3 rounds'],['PT program','as prescribed'],['Stationary bike per PT recommendation','10–15 min']]},
  {t:'Mobility + stick skills',m:40,b:[['Seated stick work: cradling, quick-stick passes against a wall, both hands (extra off-hand reps)','15 min'],['Upper-back and shoulder mobility','8 min'],['Heel slides (PT)','as prescribed'],['Watch 10 min of game film: pick one thing to learn','10 min']]}],
 [ // ---- Rebuild (weeks 7–12)
  {t:'Recovery day',m:30,b:[['Easy walk or bike','15 min'],['Foam roll: upper back, hips, calves','8 min'],['Write down one win from this week','2 min']]},
  {t:'Upper body push + core',m:40,b:[['Dumbbell bench press','3 × 10'],['Push-ups (incline if needed)','3 × 8–12'],['Standing dumbbell shoulder press','3 × 10'],['Bench dips','3 × 10'],['Front plank','3 × 30 s'],['Side plank','3 × 20 s/side']]},
  {t:'Legs (PT-cleared) + bike',m:40,b:[['Stationary bike per PT recommendation','15–20 min'],['Mini squats to a comfortable depth','3 × 12'],['Glute bridges','3 × 12'],['Banded standing hip abduction','3 × 12/side'],['Calf raises','3 × 15'],['Low step-ups (4–6 in), if cleared','3 × 8/side']]},
  {t:'Upper body pull + core',m:40,b:[['Lat pulldown or band pulldown','3 × 10'],['Dumbbell row','3 × 10/side'],['Face pulls','3 × 12'],['Biceps curls','3 × 12'],['Dead bug','3 × 10/side'],['Standing Pallof press','3 × 10/side'],['Band woodchops','3 × 10/side']]},
  {t:'Legs + conditioning',m:35,b:[['Stationary bike intervals per PT recommendation (e.g. 30 s faster / 60 s easy)','× 8'],['Wall sit to a comfortable depth','3 × 20–30 s'],['Hamstring curls (band or ball), if cleared','3 × 10'],['Single-leg balance, each leg','3 × 30 s']]},
  {t:'Full-body circuit',m:40,b:[['3 rounds: box squat to bench × 10, push-ups × 10, dumbbell row × 10/side, glute bridge × 12, plank 30 s, bird dog × 8/side','3 rounds']]},
  {t:'Mobility + wall ball',m:30,b:[['Wall ball standing still, no stepping, both hands (only if cleared to stand without the brace)','15 min'],['Hip and ankle mobility','10 min'],['Core: hollow hold','3 × 20 s']]}],
 [ // ---- Strength (months 3–6)
  {t:'Recovery day',m:30,b:[['Easy bike, swim or walk','20 min'],['Mobility flow','10 min']]},
  {t:'Upper body push + core',m:45,b:[['Dumbbell bench press','4 × 8'],['Push-ups','3 × 10–15'],['Standing overhead press','3 × 8'],['Triceps rope or band pushdowns','3 × 12'],['Plank shoulder taps','3 × 20'],['Side plank','3 × 30 s/side']]},
  {t:'Lower-body strength',m:45,b:[['Goblet or front squat','4 × 6–8'],['Dumbbell Romanian deadlift','4 × 8'],['Split squat (bodyweight, then dumbbells)','3 × 8/side'],['Single-leg glute bridge','3 × 10/side'],['Single-leg calf raises','3 × 12'],['Easy bike cool-down','5 min']]},
  {t:'Upper body pull + core',m:40,b:[['Assisted pull-ups or lat pulldown','4 × 8'],['Dumbbell row','3 × 10/side'],['Face pulls','3 × 15'],['Biceps curls','3 × 12'],['Med-ball scoop toss against a wall (shooting power)','3 × 8/side'],['Pallof press','3 × 10/side'],['Lying leg raises','3 × 10']]},
  {t:'Legs + conditioning',m:40,b:[['Step-ups','3 × 10/side'],['Hip thrusts','3 × 10'],['Lateral band walks','3 × 12 steps/side'],['Single-leg balance with reach','3 × 8/side'],['Bike or pool intervals (if cleared)','15 min']]},
  {t:'Full-body circuit',m:40,b:[['4 rounds: goblet squat × 10, push-ups × 10, row × 10/side, step-up × 8/side, dead bug × 8/side, farmer carry 30 m','4 rounds']]},
  {t:'Stick skills + mobility',m:35,b:[['Wall ball: 100 reps each hand, standing then walking','20 min'],['Mobility','10 min'],['Core finisher: side planks','3 × 30 s/side']]}],
 [ // ---- Power & running (months 6–9)
  {t:'Recovery day',m:30,b:[['Easy bike or swim','20 min'],['Foam roll + mobility','10 min']]},
  {t:'Upper body + core',m:45,b:[['Dumbbell bench press','4 × 6–8'],['Pull-ups or pulldown','4 × 6–8'],['Push press','3 × 6'],['Face pulls','3 × 15'],['Med-ball rotational throws','3 × 8/side'],['Plank variations','3 × 40 s']]},
  {t:'Strength + landing (if cleared)',m:45,b:[['Back or goblet squat','4 × 6'],['Romanian deadlift','4 × 8'],['Double-leg box jump, soft landing (PT-cleared)','3 × 5'],['Hamstring bridges or Nordic lowers','3 × 6'],['Single-leg balance on a pillow','3 × 30 s']]},
  {t:'Upper body pull + core',m:40,b:[['Dumbbell row','4 × 8/side'],['Chin-up holds','3 × 15 s'],['Band pull-aparts','3 × 15'],['Dead bug with weight','3 × 10/side'],['Side plank with reach','3 × 8/side']]},
  {t:'Run + agility (PT-cleared only)',m:40,b:[['Walk-jog intervals as your PT plan says','15–20 min'],['Agility ladder: in-outs, lateral steps','10 min'],['Deceleration drill: jog, slow to a stop over 3 steps','6 reps'],['Stick in hand: jog with cradle, catch and pass on the move','10 min'],['Cool-down walk','5 min']]},
  {t:'Full-body power',m:40,b:[['Med-ball chest pass','3 × 8'],['Trap-bar or dumbbell deadlift','3 × 6'],['Lateral bounds, stick the landing (if cleared)','3 × 5/side'],['Push-ups','3 × 12'],['Farmer carry','3 × 30 m']]},
  {t:'Lacrosse skills',m:40,b:[['Wall ball','20 min'],['Shooting on the move at jog pace, both hands (if cleared)','15 min'],['Dodging footwork at half speed (if cleared)','5 min'],['Mobility','5 min']]}],
 [ // ---- Return to sport (months 9–12)
  {t:'Recovery day',m:30,b:[['Easy spin or swim','20 min'],['Mobility + mindset: visualize a great game','10 min']]},
  {t:'Upper strength + core',m:45,b:[['Bench press','4 × 6'],['Pull-ups','4 × 6–8'],['Overhead press','3 × 8'],['Rows','3 × 10'],['Anti-rotation core circuit','3 rounds']]},
  {t:'Lower strength + plyometrics',m:45,b:[['Squat','4 × 5'],['Single-leg Romanian deadlift','3 × 8/side'],['Box jumps and single-leg hops (cleared)','4 × 4'],['Nordic hamstring lowers','3 × 5'],['Copenhagen side plank','3 × 15 s/side']]},
  {t:'Prevention warm-up + cutting',m:40,b:[['Full injury-prevention warm-up','10 min'],['Planned cuts at 50 → 75 → 90% speed (cleared)','6 × each'],['Reactive agility: partner points, you go','8 reps'],['Cool-down','5 min']]},
  {t:'D1 conditioning',m:45,b:[['Repeat sprints: 6 × 40 yd, 30 s rest','2 sets'],['300-yard shuttle (25 yd × 12), cleared athletes only','2 reps, 4 min rest'],['Shuttle runs (5–10–5)','6 reps'],['Core: plank series','5 min']]},
  {t:'Full-body power',m:40,b:[['Power clean or med-ball slam','4 × 4'],['Bulgarian split squat','3 × 8/side'],['Push-ups','3 × 15'],['Lateral bounds','3 × 6/side'],['Farmer carry','3 × 40 m']]},
  {t:'Lacrosse',m:45,b:[['Team practice, or skills: dodges, shooting on the run, ground balls, both hands (as cleared)','45 min'],['Prevention warm-up first, every time','10 min']]}]];

const START='2026-12-06',END='2027-12-01';
function d(s){return new Date(String(s).slice(0,10)+'T12:00:00')}
window.WORKOUT_RANGE={start:START,end:END};
const KNEE=/squat|lunge|step-up|wall sit|bridge|hamstring|nordic|jump|hop|bound|landing|run|sprint|jog|shuttle|cut|agility|ladder|decel|bike|balance|heel slide|quad set|straight-leg|PT program|PT activation|PT home|dodg|practice|deadlift|calf raise|hip thrust|walk|copenhagen|clean|shooting on the move|thrust/i;
const CLEAN=s=>s.replace(/\s*\((?:if cleared|PT-cleared|cleared|PT-cleared only|as cleared|only if cleared to stand without the brace|cleared athletes only)\)/gi,'')
  .replace(/,\s*(?:if cleared|cleared athletes only)/gi,'').replace(/\s+per PT recommendation/gi,'').replace(/\s+as your PT plan says/gi,'').replace(/\s*\(PT\)/g,'').replace(/,?\s*only if your PT cleared it/gi,'').trim();
window.kneeTag='Left knee: per PT recommendation';
window.kneePT='Left knee: refer to your PT’s instructions';
/* "Show me" demo videos (YouTube IDs), each found via web search and matched by title; non-knee exercises only. */
const VIDEOS=[
 [/chin-up hold|flexed-arm hang/i,'QXVQfPFmbSI'],[/healthy-leg calf raise/i,'qPd73snQfUs'],[/upper-back and shoulder mobility/i,'PFLtLM-2VjU'],
 [/towel squeeze|farmer holds/i,'lEdg2q-EVxw'],[/anti-rotation core/i,'TTSOBYgV1SE'],
 [/pull-apart/i,'smSSXITNpCI'],[/band rows?\b|seated band rows/i,'3DzjYvsAU8Y'],[/shoulder press|overhead press/i,'qEwKCR5JCog'],
 [/chest press|bench press/i,'VmB1G1K7v94'],[/triceps extension/i,'YbX7Wd8jQ-Q'],[/pushdown/i,'qjPN6ElNqpc'],
 [/rotational throw/i,'2IBj2r0wd0Y'],[/scoop toss/i,'mxf1D3NtxMo'],[/chest pass/i,'R7JHUIIS-s4'],
 [/dead bug/i,'xtTIb6dC-vI'],[/shoulder taps/i,'gKA5LBy7WAI'],[/side plank/i,'bZoR_VhMaUs'],[/plank/i,'wCBOqf-HrTI'],
 [/clamshell/i,'t0ASA5CxgKI'],[/side-lying hip|sidelying hip/i,'UmmBtOG2N_s'],[/dumbbell row|^rows$/i,'PgpQ4-jHiq4'],
 [/woodchop/i,'2AvO-FyLiEY'],[/face pull/i,'PYj77in44ms'],[/biceps curl/i,'DYZCkmHNyQk'],[/curl-up/i,'I_drRVYlHbc'],
 [/pallof|anti-rotation press/i,'TTSOBYgV1SE'],[/hollow/i,'0yPin8hSc8o'],[/push-ups?/i,'yAbg3_pJKvw'],[/bench dips/i,'0326dy_-CzM'],
 [/pulldown/i,'RTNmVfnRitA'],[/assisted pull-ups?/i,'4yE-XGDWJPg'],[/pull-ups?/i,'6zyx46Vpato'],[/wall ball|stick work/i,'qD-VTfZ-i8s']];
const OBVIOUS=/bike|swim|spin|brisk walk|easy walk|cool-down walk/i;
window.workoutFor=function(day,surgery){
  const n=Math.round((d(day)-d(surgery||'2026-11-13'))/864e5);
  const pi=P.findIndex(p=>n<=p.upTo),ph=P[pi<0?P.length-1:pi],wd=d(day).getDay(),w=W[pi<0?P.length-1:pi][wd];
  const tag=b=>{const name=CLEAN(b[0]),knee=(KNEE.test(b[0])||/carry|prevention|push press|standing still|standing hip abduction|lying leg raise|hip and ankle mobility|foam roll: upper back, hips, calves|easy spin/i.test(b[0]))&&!/woodchop|healthy-leg|stretch|breathing/i.test(b[0]);
    const v=knee?null:(VIDEOS.find(x=>x[0].test(name))||[])[1]||null;
    return [name,b[1],knee?(OBVIOUS.test(name)?'obvious':'pt'):false,v];};
  return {phase:ph.name,when:ph.when,note:ph.note,title:CLEAN(w.t),minutes:w.m,
    blocks:(wd===0?[]:WU[pi<0?P.length-1:pi]).concat(w.b).concat(wd===0?[]:CD).map(tag),wu:wd===0?0:WU[pi<0?P.length-1:pi].length,week:Math.floor(n/7)+1,rest:wd===0};
};

/* Rewards for finishing a workout. Most are original affirmations (no author).
   Attributed lines are from women's lacrosse players and coaches only, each checked word-for-word against its source. */
window.AFFIRMATIONS=[
 {q:'Strong knees are built one quiet rep at a time. Today counted.'},
 {q:'You showed up when it would have been easy not to. That is what champions do.'},
 {q:'The field will still be there. You are making sure you are ready for it.'},
 {q:'Every small rep is a step back toward UMass.'},
 {q:'Patience is a skill too, and you are getting really good at it.'},
 {q:'Your comeback is being written right now, one workout at a time.'},
 {q:'Tough days build tough athletes. You did the work anyway.'},
 {q:'You are not starting over. You are starting stronger.'},
 {q:'Discipline today, freedom on the field tomorrow.'},
 {q:'Recovery is training. You trained today.'},
 {q:'The best players are made in the moments nobody is watching.'},
 {q:'Your body is healing and your mind is getting tougher. Both count.'},
 {q:'Progress, not perfection. Today was progress.'},
 {q:'You are the kind of teammate who does the hard stuff without being asked.'},
 {q:'Brick by brick. Rep by rep. Day by day.'},
 {q:'Confidence comes from preparation, and you just prepared.'},
 {q:'Somewhere a future teammate is going to be glad you worked this hard.'},
 {q:'You chose effort over excuses today.'},
 {q:'Small wins stack up into big comebacks.'},
 {q:'Rest, recover, repeat. You are doing it right.'},
 {q:'Your future self just said thank you.'},
 {q:'Grit looks a lot like what you did today.'},
 {q:'One more day closer to game day.'},
 {q:'You are allowed to be proud of the boring work. It is what wins.'}];

/* Lacrosse quotes for the top of each workout: women's players and coaches first, men's to fill in.
   Each line was checked word-for-word against its cited source (Dec 2026). */
window.QUOTES=[
 {q:'Don’t forget to celebrate your little wins, because most of the time they’re actually the big ones.',a:'Kylie Ohlmiller',r:'pro lacrosse player, back from an ACL tear',w:1,src:'Athletes Unlimited, “Celebrate the Little Wins” (2024)'},
 {q:'In order to achieve a big goal, I knew I had to crush smaller goals along the way.',a:'Kylie Ohlmiller',r:'pro lacrosse player, back from an ACL tear',w:1,src:'Athletes Unlimited (2024)'},
 {q:'I’m going to buy into this recovery. I’m going to buy into my mental strength and lean in and do this.',a:'Lizzie Colson',r:'Team USA lacrosse, back from an ACL tear',w:1,src:'USA Lacrosse Magazine'},
 {q:'I wasn’t ready to let this injury take something that I loved so much away from me yet.',a:'Lizzie Colson',r:'Team USA lacrosse, back from an ACL tear',w:1,src:'USA Lacrosse Magazine'},
 {q:'One thing that came out of not being able to play is when you do get out there, you’re so excited and happy to be out there.',a:'Izzy Scane',r:'Northwestern lacrosse star, back from an ACL tear',w:1,src:'Inside Lacrosse (2023)'},
 {q:'You’re free out on the field.',a:'Izzy Scane',r:'Northwestern lacrosse star, back from an ACL tear',w:1,src:'Inside Lacrosse (2023)'},
 {q:'If I can inspire one more girl to stick with lacrosse or try lacrosse, I’ve done my job.',a:'Taylor Cummings',r:'three-time Tewaaraton winner, Team USA',w:1,src:'Red Bull'},
 {q:'I don’t consider myself the best and I never have.',a:'Taylor Cummings',r:'three-time Tewaaraton winner, Team USA',w:1,src:'Red Bull'},
 {q:'To have that Olympic dream is electrifying.',a:'Charlotte North',r:'Boston College and Team USA lacrosse',w:1,src:'Olympics.com'},
 {q:'I just wanted to show up for my team in any way I could.',a:'Charlotte North',r:'Team USA lacrosse, recovering from an Achilles rupture',w:1,src:'USA Lacrosse Magazine (Nov 2026)'},
 {q:'Some days, you just don’t feel like yourself.',a:'Charlotte North',r:'Team USA lacrosse, recovering from an Achilles rupture',w:1,src:'USA Lacrosse Magazine (Nov 2026)'},
 {q:'I’m learning a lot and I’m growing.',a:'Charlotte North',r:'Team USA lacrosse, recovering from an Achilles rupture',w:1,src:'USA Lacrosse Magazine (Nov 2026)'},
 {q:'I’m being given an opportunity to have this be a part of my story.',a:'Charlotte North',r:'Team USA lacrosse, recovering from an Achilles rupture',w:1,src:'USA Lacrosse Magazine (Nov 2026)'},
 {q:'It’s important to enjoy the moment.',a:'Cathy Reese',r:'Maryland women’s lacrosse head coach',w:1,src:'The Washington Post (2015)'},
 {q:'You don’t become a championship player or team simply by wanting to win.',a:'Cindy Timchal',r:'Navy women’s lacrosse head coach',w:1,src:'quoted in Tennis Australia, “Win the Day”'},
 {q:'She’s really grown as a person through that experience.',a:'Kelly Amonte Hiller',r:'Northwestern head coach, on Izzy Scane’s ACL comeback',w:1,src:'FOX 32 Chicago (2024)'},
 {q:'As a leader, as a teammate, it just gave her so much perspective and now she really appreciates every second she gets to play this great game.',a:'Kelly Amonte Hiller',r:'Northwestern head coach, on Izzy Scane’s ACL comeback',w:1,src:'FOX 32 Chicago (2024)'},
 {q:'Don’t change who you are, because who you are is what got you here.',a:'Acacia Walker-Weinstein',r:'Boston College and Team USA head coach',w:1,src:'USA Lacrosse Magazine'},
 {q:'Gresh was unbelievable today, the courage that she had, her positivity.',a:'Jenny Levy',r:'North Carolina head coach, on a player back from an ACL tear',w:1,src:'USA Lacrosse Magazine'},
 {q:'They put in a lot of work together, and it’s been pretty cool to see them flourish coming back.',a:'Kayla Treanor',r:'Syracuse head coach, on players back from ACL tears',w:1,src:'The Daily Orange (2023)'},
 {q:'I think the injury was a blessing in disguise.',a:'Delaney Sweitzer',r:'Northwestern goalie, back from knee injuries',w:1,src:'USA Lacrosse Magazine'},
 {q:'I really focused on embracing rehab.',a:'Delaney Sweitzer',r:'Northwestern goalie, back from knee injuries',w:1,src:'USA Lacrosse Magazine'},
 {q:'I think I look a lot stronger, faster than I did, which I’m grateful for.',a:'Emma Tyrrell',r:'Syracuse lacrosse, back from an ACL tear',w:1,src:'The Daily Orange (2023)'},
 // Men's lacrosse: used only to fill days when every women's voice is inside its 14-day window.
 {q:'On the other side of ambition is persistence and grit and focus.',a:'Paul Rabil',r:'lacrosse legend, Premier Lacrosse League co-founder',w:0,src:'CNBC Make It'},
 {q:'I think passion is what leads to happiness.',a:'Lyle Thompson',r:'pro lacrosse star',w:0,src:'podcast interview'},
 {q:'I want it to read ‘my players loved me.’',a:'Bill Tierney',r:'Hall of Fame men’s lacrosse coach',w:0,src:'Inside Lacrosse'},
 {q:'I feel like every opportunity has to be treated as sacred.',a:'Joe Nardella',r:'pro lacrosse player, back from two ACL tears',w:0,src:'Inside Lacrosse (2024)'},
 {q:'This is going to be a blessing in disguise.',a:'Joe Nardella',r:'pro lacrosse player, back from two ACL tears',w:0,src:'Inside Lacrosse (2024)'}];
/* Quote of the week: changes every Sunday and is shown on the Sunday workout only. A quote is not reused within 26 weeks (6 months),
   nobody appears in back-to-back weeks, and women's voices come first (men fill in). */
const WEEK0=d('2026-12-06'); // Sunday Dec 6 2026, the first workout day; weeks run Sunday-Saturday
const WSCHED=(function(){const Q=window.QUOTES,weeks=Math.floor((d(END)-WEEK0)/864e5/7)+1,lastQ=new Map(),lastP={},out=[];let prev=null;
  for(let w=0;w<weeks;w++){const ok=q=>q.a!==prev&&(!lastQ.has(q)||w-lastQ.get(q)>=26),lru=(x,y)=>((lastP[x.a]??-99)-(lastP[y.a]??-99))||((lastQ.has(x)?lastQ.get(x):-99)-(lastQ.has(y)?lastQ.get(y):-99));
    let c=Q.filter(q=>q.w&&ok(q)).sort(lru);if(!c.length)c=Q.filter(q=>!q.w&&ok(q)).sort(lru);if(!c.length)c=Q.filter(q=>q.a!==prev).sort(lru);
    const q=c[0];lastQ.set(q,w);lastP[q.a]=w;prev=q.a;out.push(q)}
  return out})();
window.quoteFor=function(day){const w=Math.floor((d(day)-WEEK0)/864e5/7);return WSCHED[Math.max(0,Math.min(WSCHED.length-1,w))]};
window.affirmationFor=function(day){const n=Math.round((d(day)-d(START))/864e5),A=window.AFFIRMATIONS,L=A.length,g=(x,y)=>y?g(y,x%y):x;let k=7;while(g(k,L)!==1)k++;return A[((n*k)%L+L)%L]};
})();
