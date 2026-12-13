{
/* ---------- figure engine ---------- */
const L={t:44,th:32,sh:32,ua:24,fa:22,nk:13,r:8.5},FLOOR=156;
const D={t:180,l1:0,s1:0,l2:0,s2:0,u1:0,w1:0,u2:0,w2:0,hd:0};
const V=(a,n)=>{const r=a*Math.PI/180;return[Math.sin(r)*n,Math.cos(r)*n]};
const ad=(a,b)=>[a[0]+b[0],a[1]+b[1]];
function pts(p){const P={p:[0,0]};P.n=ad(P.p,V(p.t,L.t));P.h=ad(P.n,V(p.t+p.hd,L.nk));
P.k1=ad(P.p,V(p.l1,L.th));P.f1=ad(P.k1,V(p.s1,L.sh));P.k2=ad(P.p,V(p.l2,L.th));P.f2=ad(P.k2,V(p.s2,L.sh));
P.e1=ad(P.n,V(p.u1,L.ua));P.a1=ad(P.e1,V(p.w1,L.fa));P.e2=ad(P.n,V(p.u2,L.ua));P.a2=ad(P.e2,V(p.w2,L.fa));
let my=P.h[1]+L.r;for(const k in P)if(k!=='h')my=Math.max(my,P[k][1]);const dy=FLOOR-my;for(const k in P)P[k][1]+=dy;return P}
function bbox(P){let a=P.h[0]-L.r,b=P.h[0]+L.r;for(const k in P){a=Math.min(a,P[k][0]);b=Math.max(b,P[k][0])}return[a,b]}
const EX={};
function prep(e){e.A={...D,...e.A};e.B={...e.A,...e.B};const bb=bbox(pts(e.A));e.dx=110-(bb[0]+bb[1])/2;e.minx=bb[0]+e.dx}
const pl=(P,ks,dx)=>ks.map(k=>(P[k][0]+dx).toFixed(1)+','+P[k][1].toFixed(1)).join(' ');
function draw(svg,e,ph){const p={};for(const k in e.A)p[k]=e.A[k]+(e.B[k]-e.A[k])*ph;const P=pts(p),dx=e.dx,hl=e.hl||[];
const c=s=>hl.includes(s)?'var(--hi)':'var(--body)';let s='';
let x0=1e9,x1=-1e9;for(const k in P){x0=Math.min(x0,P[k][0]);x1=Math.max(x1,P[k][0])}
s+=`<ellipse cx="${((x0+x1)/2+dx).toFixed(1)}" cy="${FLOOR+4}" rx="${((x1-x0)/2+18).toFixed(1)}" ry="5" fill="var(--body)" opacity=".1"/>`;
if(e.prop==='tread')s+=`<rect x="20" y="${FLOOR+1}" width="166" height="10" rx="5" fill="var(--far)"/><path d="M184 ${FLOOR} L198 70 L174 64" stroke="var(--far)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
if(e.prop==='wall')s+=`<rect x="${e.minx-12}" y="16" width="8" height="${FLOOR-12}" rx="4" fill="var(--far)"/>`;
const ln=(ks,col)=>`<polyline points="${pl(P,ks,dx)}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
s+=ln(['p','k2','f2'],hl.includes('leg2')?'var(--hi)':'var(--far)')+ln(['n','e2','a2'],hl.includes('arm2')?'var(--hi)':'var(--far)');
s+=ln(['p','n'],c('torso'))+ln(['p','k1','f1'],c('leg1'))+ln(['n','e1','a1'],c('arm1'));
const hx=P.h[0]+dx,hy=P.h[1],ta=(p.t+p.hd)*Math.PI/180,bx=hx-Math.sin(ta+.9)*9,by=hy-Math.cos(ta+.9)*9;
s+=`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="5" fill="var(--body)"/><circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="${L.r+1}" fill="var(--body)"/>`;svg.innerHTML=s}
const CAT={legs:'squat sumo lunge bridge sidelift inner donkey sideleg wallsit rdl',up:'pushup row press curl ohtri kick superman wpull circles',core:'plank sideplank deadbug bicycle revcrunch legraise sidecrunch birddog',cardio:'walk jacks climber',str:'catcow child hipflex hams chest'};
const cat=id=>{for(const k in CAT)if(CAT[k].split(' ').includes(id))return 'c-'+k;return ''};

const X=(id,o)=>{EX[id]=o;prep(o)};
const lieArms={u1:90,w1:90,u2:90,w2:90};
const four={t:109,l1:0,s1:-90,l2:0,s2:-90};
X('squat',{n:'Squat',tg:'Thighs, glutes',v:'side',A:{u1:90,w1:90,u2:90,w2:90},B:{t:150,l1:80,s1:-25,l2:80,s2:-25,u1:100,w1:100,u2:100,w2:100},hl:['leg1'],
st:['Feet shoulder-width apart, toes turned out a little, arms forward for balance.','Push your hips back and bend your knees like sitting into a chair. Chest up, heels down.','Go as low as you can with a flat back, then push through your heels to stand and squeeze your glutes.'],tip:'Knees point the same way as your toes; don’t let them fall inward.',ez:'Squat down to touch a chair, then stand.',hd:'Hold a full water bottle or backpack at your chest and take 3 seconds to go down.',q:'how to do a bodyweight squat'});
X('sumo',{n:'Sumo squat',tg:'Inner thighs, glutes',v:'front',A:{l1:22,s1:22,l2:-22,s2:-22,u1:30,w1:-140,u2:-30,w2:140},B:{l1:70,s1:15,l2:-70,s2:-15},hl:['leg1','leg2'],
st:['Stand with feet wide, toes turned out about 45°, hands together at your chest.','Lower straight down, pushing your knees out over your toes. Keep your body tall.','Squeeze your inner thighs and glutes to come back up.'],tip:'Pause for 1 second at the bottom; that’s where inner thighs work hardest.',ez:'Don’t go as low.',hd:'Pulse 3 times at the bottom of every rep, or hold a bottle.',q:'how to do sumo squat'});
X('lunge',{n:'Reverse lunge',tg:'Thighs, glutes',v:'side',A:{},B:{l1:85,s1:0,l2:-30,s2:-80},hl:['leg1'],
st:['Stand tall, hands on your hips.','Step one foot back and lower until both knees bend to about 90°, back knee just above the floor.','Push through your front heel to stand back up. Do all reps on one leg, then switch.'],tip:'Front knee stays above your ankle. Stepping back is easier on knees than stepping forward.',ez:'Hold a wall or chair and don’t go as low.',hd:'Hold water bottles, or drive the back knee up to your chest as you stand.',q:'how to do reverse lunge'});
X('bridge',{n:'Glute bridge',tg:'Glutes, back of thighs, core',v:'side',A:{t:-90,l1:135,s1:-10,l2:135,s2:-10,...lieArms},B:{t:-70,l1:95,l2:95},hl:['leg1'],
st:['Lie on your back, knees bent, feet flat and hip-width apart, arms by your sides.','Press your heels down and lift your hips until shoulders, hips and knees make a straight line.','Squeeze your glutes for 2 seconds at the top, then lower slowly.'],tip:'Pull your belly button in so your lower back doesn’t arch.',ez:'Lift only halfway.',hd:'Single-leg bridge, or rest a water bottle on your hips.',q:'how to do glute bridge'});
X('sidelift',{n:'Side-lying leg raise',tg:'Outer thighs, hips',v:'front',A:{t:-90,l1:90,s1:90,l2:90,s2:90,u1:-90,w1:-90,u2:90,w2:90},B:{l2:125,s2:125},hl:['leg2'],
st:['Lie on your side, legs straight and stacked, head resting on your bottom arm.','Lift your top leg to about 45°, toes pointing forward, not up.','Lower slowly without letting it touch the other leg. Finish all reps, then switch sides.'],tip:'Keep your hips stacked; don’t roll backward.',ez:'Bend your bottom knee for balance.',hd:'Hold 2 seconds at the top of every rep.',q:'side lying leg raise exercise'});
X('inner',{n:'Inner-thigh lift',tg:'Inner thighs',v:'front',A:{t:-90,l1:90,s1:90,l2:140,s2:30,u1:-90,w1:-90,u2:90,w2:90},B:{l1:103,s1:103},hl:['leg1'],
st:['Lie on your side. Bend your top leg and put that foot flat on the floor in front of your bottom knee.','Keep your bottom leg straight and lift it a few inches off the floor.','Lower slowly. Do all reps, then switch sides.'],tip:'Small, slow lifts work better than big swings.',ez:'Fewer reps, short rests.',hd:'Hold the top for 2 seconds.',q:'side lying inner thigh lift'});
X('donkey',{n:'Donkey kick',tg:'Glutes',v:'side',A:four,B:{l1:-95,s1:-185},hl:['leg1'],
st:['Get on hands and knees: hands under shoulders, knees under hips.','Keep your knee bent and lift that foot toward the ceiling until your thigh is level with your back.','Squeeze your glute at the top, lower with control. All reps on one side, then switch.'],tip:'Tight belly; don’t let your lower back sag.',ez:'Smaller lift.',hd:'Put a water bottle behind your knee and squeeze it.',q:'how to do donkey kicks'});
X('sideleg',{n:'Standing side leg raise',tg:'Outer thighs, hips',v:'front',A:{u1:40,w1:-60,u2:-40,w2:60},B:{l1:40,s1:40},hl:['leg1'],
st:['Stand tall, hands on hips (hold a wall if you like).','Lift one leg out to the side, toes facing forward.','Lower slowly without leaning your body. Switch legs.'],tip:'Slow and controlled; no swinging.',ez:'Hold a wall.',hd:'Don’t let the foot touch down between reps.',q:'standing side leg raise'});
X('wallsit',{n:'Wall sit',tg:'Thighs',v:'side',A:{l1:90,s1:0,l2:90,s2:0},B:{t:178},hl:['leg1'],prop:'wall',hold:1,
st:['Stand with your back flat against a wall and walk your feet forward.','Slide down until your knees are near 90°, knees above ankles.','Hold and breathe steadily.'],tip:'Push your lower back into the wall.',ez:'Don’t slide as low.',hd:'Hold longer or lift one foot a little.',q:'how to do wall sit'});
X('rdl',{n:'Romanian deadlift',tg:'Back of thighs, glutes, lower back',v:'side',A:{},B:{t:95,l1:15,s1:-5,l2:15,s2:-5},hl:['leg1','torso'],
st:['Stand feet hip-width, holding water bottles or a backpack in front of your thighs.','Soft knees. Push your hips back and slide the weight down your legs, back flat.','Stop when you feel a stretch behind your thighs, then squeeze your glutes to stand.'],tip:'It’s a hip hinge, not a squat. Hips go back, not down.',ez:'No weight, smaller range.',hd:'Backpack with books, 3 seconds down.',q:'romanian deadlift dumbbell form'});
X('pushup',{n:'Knee push-up',tg:'Chest, arms, back of arms',v:'side',A:{t:127,l1:-53,s1:-130,l2:-53,s2:-130,u1:-12,w1:-12,u2:-12,w2:-12},B:{t:100,l1:-80,l2:-80,u1:-110,w1:0,u2:-110,w2:0},hl:['arm1','torso'],
st:['Hands a little wider than shoulders, knees on the floor, body straight from knees to head.','Lower your chest toward the floor, elbows at about 45° from your body.','Push back up to straight arms.'],tip:'Keep your hips in line; don’t let them stick up.',ez:'Hands on a wall or table (incline push-up).',hd:'Full push-ups on your toes.',q:'knee push up proper form'});
X('row',{n:'Bent-over row',tg:'Upper back, posture',v:'side',A:{t:125,l1:15,s1:-10,l2:15,s2:-10},B:{u1:-70,u2:-70},hl:['arm1','torso'],
st:['Hold a water bottle in each hand (or a backpack). Hinge forward about 45° with soft knees, back flat.','Pull your elbows back past your ribs, squeezing your shoulder blades together.','Lower slowly.'],tip:'Think “elbows to back pockets.” A 1.5 L bottle is about 1.5 kg.',ez:'Lighter bottles.',hd:'Backpack with books, 2-second squeeze at the top.',q:'bent over row with water bottles'});
X('press',{n:'Overhead press',tg:'Shoulders, arms',v:'side',A:{u1:10,w1:170,u2:10,w2:170},B:{u1:180,w1:180,u2:180,w2:180},hl:['arm1'],
st:['Stand tall holding bottles at shoulder height.','Press straight up until arms are long, biceps by your ears.','Lower back to your shoulders slowly.'],tip:'Ribs down, tight belly; don’t lean back.',ez:'Sit on a chair.',hd:'Heavier bottles or backpack held at the top straps.',q:'standing dumbbell overhead press form'});
X('curl',{n:'Bicep curl',tg:'Front of arms',v:'side',A:{},B:{w1:150,w2:150},hl:['arm1'],
st:['Stand tall, bottles in hands, palms forward, elbows by your sides.','Curl the bottles up toward your shoulders.','Lower slowly, 3 seconds down.'],tip:'Elbows stay glued to your sides.',ez:'Lighter bottles.',hd:'Pause halfway down each rep.',q:'how to do bicep curls'});
X('ohtri',{n:'Overhead triceps extension',tg:'Back of arms (triceps)',v:'side',A:{u1:175,w1:-20,u2:175,w2:-20},B:{w1:-180,w2:-180},hl:['arm1'],
st:['Hold one bottle with both hands above your head.','Bend your elbows to lower it behind your head, elbows pointing up.','Straighten your arms to lift it back up.'],tip:'Keep elbows close to your head; only your forearms move.',ez:'Sit down and use a lighter bottle.',hd:'Heavier bottle, slower lowering.',q:'overhead triceps extension dumbbell'});
X('kick',{n:'Triceps kickback',tg:'Back of arms',v:'side',A:{t:130,l1:15,s1:-10,l2:15,s2:-10,u1:-50,w1:0,u2:-50,w2:0},B:{w1:-50,w2:-50},hl:['arm1'],
st:['Hinge forward with a flat back, bottles in hands, upper arms tight to your sides.','Straighten your arms back until they’re in line with your body.','Squeeze, then bend back slowly.'],tip:'Upper arms don’t move; only the forearms swing.',ez:'One arm at a time, other hand on a chair.',hd:'Hold the straight-arm squeeze 2 seconds.',q:'triceps kickback form'});
X('superman',{n:'Superman',tg:'Back, glutes, posture',v:'side',A:{t:90,l1:-90,s1:-90,l2:-90,s2:-90,u1:90,w1:90,u2:90,w2:90},B:{t:100,l1:-100,s1:-100,l2:-100,s2:-100,u1:105,w1:105,u2:105,w2:105},hl:['torso'],
st:['Lie face down, arms stretched in front, legs straight.','Lift your arms, chest and legs a few inches off the floor at the same time.','Hold 2 seconds, lower slowly.'],tip:'Look at the floor to keep your neck long.',ez:'Lift only arms, then only legs.',hd:'Hold each rep 5 seconds.',q:'superman exercise form'});
X('wpull',{n:'W pull (on the floor)',tg:'Upper back: chest-up posture',v:'side',A:{t:100,l1:-92,s1:-92,l2:-92,s2:-92,u1:110,w1:110,u2:110,w2:110},B:{u1:-80,w1:100,u2:-80,w2:100},hl:['arm1','torso'],
st:['Lie face down, lift your chest slightly, arms reaching forward.','Pull your elbows down toward your ribs so your arms make a “W”, squeezing your shoulder blades.','Reach back out and repeat without resting your chest.'],tip:'Shoulders away from your ears.',ez:'Rest your chest between reps.',hd:'Hold the W for 3 seconds.',q:'prone W pull exercise'});
X('circles',{n:'Arm circles',tg:'Shoulders, arms, warm-up',v:'front',A:{u1:80,w1:80,u2:-80,w2:-80},B:{u1:100,w1:100,u2:-100,w2:-100},hl:['arm1','arm2'],per:.9,
st:['Stand tall with arms straight out to the sides.','Make small circles forward for 30 seconds.','Then backward for 30 seconds.'],tip:'Keep arms at shoulder height the whole time.',ez:'Smaller circles.',hd:'Hold small water bottles.',q:'arm circles exercise'});
X('plank',{n:'Forearm plank',tg:'Whole core, back',v:'side',A:{t:103,l1:-77,s1:-77,l2:-77,s2:-77,u1:0,w1:90,u2:0,w2:90},B:{t:104,l1:-76,s1:-76,l2:-76,s2:-76},hl:['torso'],hold:1,
st:['Forearms on the floor, elbows under shoulders, legs straight on your toes.','Squeeze your glutes and pull your belly button in. Body is one straight line.','Hold and breathe slowly.'],tip:'Hips not too high, not sagging.',ez:'Knees on the floor.',hd:'Lift one foot for a few seconds, then switch.',q:'how to do forearm plank'});
X('sideplank',{n:'Side plank',tg:'Side core (obliques)',v:'front',A:{t:103,l1:-77,s1:-77,l2:-77,s2:-77,u1:0,w1:90,u2:180,w2:180},B:{t:104,l1:-76,s1:-76,l2:-76,s2:-76},hl:['torso'],hold:1,
st:['Lie on your side, elbow under shoulder, legs stacked.','Lift your hips so your body makes a straight line. Top arm up or on your hip.','Hold, then switch sides.'],tip:'Push the floor away; don’t sink into your shoulder.',ez:'Bottom knee down.',hd:'Slow hip dips: lower and lift 10 times.',q:'how to do side plank'});
X('deadbug',{n:'Dead bug',tg:'Deep core',v:'side',A:{t:-90,l1:180,s1:90,l2:180,s2:90,u1:180,w1:180,u2:180,w2:180},B:{u1:260,w1:260,l2:100,s2:100},hl:['arm1','leg2'],
st:['Lie on your back, arms up to the ceiling, knees bent at 90° above your hips.','Slowly lower one arm overhead and the opposite leg toward the floor.','Come back and switch sides. Lower back stays pressed into the floor.'],tip:'Breathe out as you lower. Go slow and keep your lower back on the floor.',ez:'Move only the legs and keep the knee bent.',hd:'Hold a bottle in your hands.',q:'dead bug exercise form'});
X('bicycle',{n:'Bicycle crunch',tg:'Obliques, core',v:'side',A:{t:-115,l1:210,s1:70,l2:100,s2:100,u1:-140,w1:20,u2:-140,w2:20},B:{l1:100,s1:100,l2:210,s2:70},hl:['torso','leg1'],per:1.8,
st:['Lie on your back, hands lightly behind your head, shoulders lifted.','Bring one knee in while twisting the opposite elbow toward it, other leg straight.','Switch sides in a slow pedaling motion.'],tip:'Twist from your ribs; don’t pull on your neck.',ez:'Keep the straight leg higher.',hd:'Slower: 2-second pause each side.',q:'bicycle crunch proper form'});
X('revcrunch',{n:'Reverse crunch',tg:'Lower abs',v:'side',A:{t:-90,l1:170,s1:100,l2:170,s2:100,...lieArms},B:{l1:215,s1:150,l2:215,s2:150},hl:['leg1'],
st:['Lie on your back, arms by your sides, knees bent above your hips.','Use your core to curl your hips off the floor, knees toward your chest.','Lower slowly back to start.'],tip:'Slow and small; no swinging.',ez:'Smaller curl.',hd:'2-second pause at the top.',q:'reverse crunch form'});
X('legraise',{n:'Lying leg raise',tg:'Lower abs',v:'side',A:{t:-90,l1:95,s1:95,l2:95,s2:95,...lieArms},B:{l1:175,s1:175,l2:175,s2:175},hl:['leg1'],
st:['Lie on your back, hands under your hips, legs straight.','Lift your legs up to the ceiling.','Lower slowly, stopping before your lower back lifts off the floor.'],tip:'Press your lower back down the whole time.',ez:'Bend your knees.',hd:'Lower for 4 seconds.',q:'lying leg raise form'});
X('sidecrunch',{n:'Standing side crunch',tg:'Side core (obliques)',v:'front',A:{u1:150,w1:-100,u2:-150,w2:100},B:{t:160,l1:60,s1:-20},hl:['torso'],
st:['Stand tall, hands behind your head, elbows wide.','Lift one knee out to the side and bring the same-side elbow down to meet it.','Return and repeat. All reps one side, then switch.'],tip:'Crunch your side; don’t just bend your neck.',ez:'Smaller knee lift.',hd:'Faster pace for cardio.',q:'standing oblique crunch'});
X('climber',{n:'Slow mountain climber',tg:'Core, shoulders, cardio',v:'side',A:{t:115,l1:-65,s1:-65,l2:-65,s2:-65},B:{l1:60,s1:-30},hl:['leg1','torso'],per:1.6,
st:['Start in a high plank: hands under shoulders, body straight.','Drive one knee toward your chest.','Step it back and switch legs. Keep it controlled.'],tip:'Hips stay level; don’t bounce.',ez:'Hands on a bench or step.',hd:'Speed it up.',q:'slow mountain climbers'});
X('birddog',{n:'Bird dog',tg:'Back, core, balance',v:'side',A:four,B:{u1:100,w1:100,l2:-95,s2:-95},hl:['arm1','leg2'],
st:['On hands and knees, back flat.','Reach one arm forward and the opposite leg back until both are in line with your body.','Hold 2 seconds, return, switch sides.'],tip:'Imagine a cup of tea on your lower back; don’t spill it.',ez:'Move only the leg.',hd:'Touch elbow to knee under your body between reps.',q:'bird dog exercise form'});
X('jacks',{n:'Step jacks (warm-up)',tg:'Warm-up, cardio',v:'front',A:{u1:15,w1:15,u2:-15,w2:-15},B:{l1:25,s1:25,u1:160,w1:165,u2:-160,w2:-165},hl:['arm1','arm2'],per:1.2,
st:['March in place for 1–2 minutes.','Step one foot out to the side while raising both arms overhead.','Step back in, then the other side. Finish with 1 minute of arm circles.'],tip:'Low impact, no jumping: easy on knees.',ez:'Smaller arm lifts.',hd:'Jumping jacks.',q:'low impact step jacks'});
X('walk',{n:'Incline treadmill walk',tg:'Legs, glutes, fat burn',v:'side',A:{t:176,l1:25,s1:10,l2:-20,s2:-35,u1:-20,w1:10,u2:20,w2:40},B:{l1:-20,s1:-35,l2:25,s2:10,u1:20,w1:40,u2:-20,w2:10},hl:['leg1'],per:1.1,prop:'tread',
st:['5 minutes flat at an easy pace to warm up.','Raise the incline (see today’s number) and walk at 3.5–4 km/h. Stand tall, swing your arms.','Last 5 minutes: incline back to 0 and slow down to cool off.'],tip:'Hands off the rails. If you must hold on, lower the incline instead.',ez:'Lower incline or shorter time.',hd:'Add 1–2 incline points, or 1 more minute each week.',q:'incline treadmill walking form tips'});
X('catcow',{n:'Cat–cow stretch',tg:'Back, core, posture',v:'side',A:{...four,hd:-50},B:{hd:40},hl:['torso'],per:4,
st:['On hands and knees.','Breathe in: drop your belly and look up (cow).','Breathe out: round your back and tuck your chin (cat).'],tip:'Slow, with your breath.',ez:'Smaller range.',hd:'Hold each position 3 breaths.',q:'cat cow stretch'});
X('child',{n:'Child’s pose',tg:'Back, hips, relax',v:'side',A:{t:95,l1:80,s1:-90,l2:80,s2:-90,u1:80,w1:80,u2:80,w2:80},B:{t:100},hold:1,
st:['Kneel, big toes together, knees apart.','Sit back toward your heels and walk your hands forward.','Rest your forehead down and breathe slowly.'],tip:'Pillow under your hips if it’s tight.',ez:'Pillow under your chest.',hd:'Walk hands to one side to stretch your waist.',q:'child pose stretch'});
X('hipflex',{n:'Kneeling hip-flexor stretch',tg:'Front of hips, thighs',v:'side',A:{l1:80,s1:0,l2:-35,s2:-90,u1:180,w1:180,u2:180,w2:180},B:{l1:70,l2:-50},hl:['leg2'],hold:1,
st:['Kneel on one knee, other foot flat in front.','Squeeze your back glute and shift your hips forward gently.','Reach your arms up. Hold, then switch sides.'],tip:'Feel it at the front of the back hip.',ez:'Pad under the knee.',hd:'Lean slightly away from the back leg.',q:'kneeling hip flexor stretch'});
X('hams',{n:'Seated hamstring stretch',tg:'Back of thighs',v:'side',A:{l1:90,s1:90,l2:90,s2:90,u1:120,w1:120,u2:120,w2:120},B:{t:135,u1:100,w1:100,u2:100,w2:100},hl:['leg1'],hold:1,
st:['Sit with your legs straight in front of you.','Sit tall, then hinge forward from your hips, reaching toward your toes.','Hold and breathe; don’t bounce.'],tip:'Flat back matters more than reaching far.',ez:'Bend your knees slightly.',hd:'Hold your feet.',q:'seated hamstring stretch'});
X('chest',{n:'Chest opener stretch',tg:'Chest, shoulders: lifts posture',v:'side',A:{u1:-40,w1:-30,u2:-40,w2:-30},B:{t:186,u1:-60,w1:-50,u2:-60,w2:-50},hl:['arm1'],hold:1,
st:['Stand tall and clasp your hands behind your back.','Straighten your arms and lift them a little while opening your chest.','Hold 30–60 seconds, breathing slowly.'],tip:'Shoulders down and back.',ez:'Hold a towel instead of clasping hands.',hd:'Stretch in a doorway, forearms on the frame.',q:'standing chest opener stretch'});

/* ---------- week ---------- */
const DAYS=[
{n:"Thighs & legs",s:"Lower body + short incline walk · about 60 min",it:[["jacks", "5 min warm-up"], ["squat", "3 × 12"], ["lunge", "3 × 8 each leg"], ["sumo", "3 × 12"], ["bridge", "3 × 15"], ["sidelift", "3 × 12 each side"], ["wallsit", "3 × 30 sec"], ["walk", "25–30 min · incline 4–8 · 3.5–4 km/h"], ["hams", "1 min stretch"]]},
{n:"Arms, back & chest up",s:"Upper body with water bottles + core · about 45 min",it:[["circles", "1 min each way"], ["pushup", "3 × 8–12"], ["row", "3 × 12"], ["press", "3 × 12"], ["curl", "3 × 12"], ["ohtri", "3 × 12"], ["superman", "3 × 12"], ["plank", "3 × 30 sec"], ["chest", "1 min stretch"]]},
{n:"Treadmill + core",s:"Longer incline walk + core · about 65 min",it:[["walk", "40 min · 5 flat, 30 at incline 5–8 · 3.5–4 km/h, 5 cool-down"], ["deadbug", "3 × 10 each side"], ["bicycle", "3 × 20 (10 each side)"], ["revcrunch", "3 × 12"], ["legraise", "3 × 10"], ["sideplank", "3 × 20 sec each side"]]},
{n:"Inner & outer thighs",s:"Thighs + glutes + short walk · about 55 min",it:[["jacks", "5 min warm-up"], ["rdl", "3 × 12"], ["sumo", "3 × 15"], ["donkey", "3 × 15 each leg"], ["sideleg", "3 × 15 each leg"], ["inner", "3 × 15 each side"], ["bridge", "3 × 20"], ["walk", "25 min · incline 5–8 · 3.5–4 km/h"], ["hipflex", "45 sec each side"]]},
{n:"Back & posture",s:"Upper back, arms + core · about 45 min",it:[["circles", "1 min each way"], ["row", "4 × 12"], ["wpull", "3 × 12"], ["pushup", "3 × 10"], ["kick", "3 × 12"], ["superman", "3 × 12"], ["birddog", "3 × 10 each side"], ["plank", "3 × 40 sec"], ["chest", "1 min stretch"]]},
{n:"Full-body burn",s:"Circuit: do all 7 moves back to back, rest 1–2 min, repeat 3 rounds. Then walk.",it:[["jacks", "5 min warm-up"], ["squat", "12 · 3 rounds"], ["pushup", "8 · 3 rounds"], ["lunge", "8 each leg · 3 rounds"], ["row", "12 · 3 rounds"], ["climber", "10 each side · 3 rounds"], ["sidecrunch", "12 each side · 3 rounds"], ["bridge", "15 · 3 rounds"], ["walk", "30 min · incline 4–6 · 3.5–4 km/h"]]},
{n:"Active recovery",s:"Easy movement + stretching. Recovery is when your body rebuilds.",it:[["walk", "30 min easy · incline 0–3"], ["catcow", "10 slow breaths"], ["child", "1 min"], ["hipflex", "45 sec each side"], ["hams", "1 min"], ["chest", "1 min"]]}
];

/* ---------- food ---------- */
const SN=[['Fruit: apple, orange or berries','Any fresh fruit you like and can find.',80,1],['Watermelon or grapes','A bowl of watermelon or a cup of grapes.',80,1],['Yogurt + 1 tsp honey','Plain yogurt (a small tub) with honey or cinnamon.',140,8],['Popcorn, 3 cups','Pop kernels at home with 1 tsp oil and a pinch of salt.',110,3],['Veg sticks + labneh dip','Carrot and cucumber with 2 tbsp labneh.',90,3],['Boiled egg','Salt and cumin on top.',75,6],['Peanuts, small handful (20 g)','Roasted, not candy-coated.',115,5],['Cheese triangle + half pita','Or a slice of white cheese.',130,5],['Frozen grapes','Freeze a cup of grapes for a cold, sweet treat.',100,1],['Half toast + peanut butter','1 tbsp peanut butter on brown bread.',140,5],['Glass of milk or laban','Cold, plain.',120,8],['Dark chocolate, 2 squares','For the sweet craving.',110,1],['Almonds, small handful (20 g)','Plain, not salted or candied.',115,4],['Strawberries and blueberries','A cup of mixed berries.',70,1],['Melon or pineapple cubes','About 1½ cups of cubes.',70,1],['Apple + cheddar slice','Sliced apple with one slice of cheddar.',150,6],['Mandarins (2)','Easy, sweet and juicy.',70,1]];
const DEF=[[3, 6, 11, 4, 6, 9, 16], [3, 1, 2, 0, 10, 3, 4], [3, 6, 10, 3, 2, 9, 8], [2, 5, 6, 1, 15, 8, 5], [2, 3, 7, 8, 9, 6, 13], [2, 1, 10, 0, 9, 7, 3], [0, 5, 9, 1, 10, 0, 13]];/* per-day default picks: coffee, breakfast, snack, lunch, snack, dinner, evening snack */
const MOTTO=['Legs day. Earn those stairs.','Strong arms, strong back. Pick it up!','Walk it out. Every step counts.','Glutes on fire. Stay with it!','Stand taller. Pull harder.','Full send. Three rounds, no excuses.','Recover loud. Rest is part of the plan.'];
const R=(t,i,s)=>({t,i,s});
const REC={
'Arabic coffee':R('5 min',['1 tbsp light Arabic coffee, ground','1 cup water','1 pinch cardamom'],['Bring the water to a boil.','Add the coffee and cardamom, simmer 3–4 minutes.','Let it settle for a minute, pour into small cups. No sugar.']),
'Black coffee / Americano':R('3 min',['1 espresso shot or 1 tbsp instant coffee','Hot water or ice'],['Brew the coffee.','Top with hot water, or pour over ice for iced.']),
'Coffee with milk':R('4 min',['1 shot or 1 tbsp instant coffee','½ cup warm milk','Up to 1 tsp sugar'],['Make the coffee strong.','Stir in the warm milk and the sugar if you want it.']),
'Iced coffee with milk':R('3 min',['1 cup strong coffee, cooled','½ cup cold milk','Ice'],['Fill a glass with ice.','Pour in the coffee, then the milk. Stir. No syrup.']),
'Treat: flavored latte':R('5 min',['1 espresso shot','1 cup steamed milk','1 tbsp flavored syrup'],['Pour the shot into a mug.','Add the hot milk and syrup, stir. Keep it to once a week.']),
'Eggs + bread':R('10 min',['2 eggs','1 tsp oil','1 slice brown bread','Cucumber slices, salt, pepper'],['Heat the oil in a non-stick pan.','Scramble or fry the eggs 2–3 minutes.','Toast the bread and serve with the cucumber.']),
'Cheese & egg pita':R('10 min',['1 Arabic bread','2 eggs','30 g white cheese, crumbled','Cucumber slices, salt, pepper','1 tsp oil'],['Scramble the eggs in the oil for 2 minutes and stir in the cheese.','Spoon into the bread with the cucumber, roll up and toast 1 minute per side.']),
'Labneh plate':R('10 min',['2 tbsp labneh','1 egg','½ brown pita','Cucumber','5 olives'],['Boil the egg 8 minutes, cool and peel.','Spread the labneh on a plate and add everything else.']),
'Shakshuka':R('25 min',['2 eggs','1 tsp oil','½ onion and 1 bell pepper, diced','2 garlic cloves','2 tbsp tomato paste + ½ cup water','Cumin, paprika, salt','½ bread'],['Soften the onion and pepper in the oil, 5 minutes.','Add garlic, spices, tomato paste and water. Simmer 10 minutes until thick. The tomato must be fully cooked.','Make two wells, crack in the eggs, cover and cook 4–5 minutes.','Serve with the bread.']),
'Yogurt bowl':R('3 min',['150 g plain yogurt','1 apple, chopped, or a handful of berries','1 tsp honey','10 g peanuts, chopped'],['Spoon the yogurt into a bowl.','Top with the fruit, honey and peanuts.']),
'Fruit: apple, orange or berries':R('1 min',['1 apple, 1 orange or a handful of berries'],['Wash it and eat. Drink a glass of water with it.']),
'Watermelon or grapes':R('2 min',['1½ cups watermelon cubes or 1 cup grapes'],['Cut or rinse and enjoy. Keep it cold for the best taste.']),
'Yogurt + 1 tsp honey':R('1 min',['150 g plain yogurt','1 tsp honey','Pinch of cinnamon'],['Stir the honey and cinnamon into the yogurt.']),
'Popcorn, 3 cups':R('6 min',['2 tbsp popcorn kernels','1 tsp oil','Pinch of salt'],['Heat the oil in a pot with 3 kernels and the lid on.','When they pop, add the rest and shake the pot.','Take it off the heat when the popping slows. Add salt.']),
'Veg sticks + labneh dip':R('5 min',['1 carrot','½ cucumber','2 tbsp labneh','Pinch of dried mint and salt'],['Cut the vegetables into sticks.','Mix the labneh with mint and salt and dip.']),
'Boiled egg':R('10 min',['1 egg','Salt and cumin'],['Lower the egg into boiling water for 9 minutes.','Cool in cold water, peel, sprinkle with salt and cumin.']),
'Peanuts, small handful (20 g)':R('1 min',['20 g roasted unsalted peanuts'],['Weigh or measure one small handful and put the bag away.']),
'Cheese triangle + half pita':R('1 min',['1 cheese triangle or a slice of white cheese','Half a small pita'],['Spread or stack and eat.']),
'Frozen grapes':R('2 min + freezing',['1 cup grapes, washed and dried'],['Freeze for 2–3 hours on a plate or tray.','Eat straight from the freezer.']),
'Half toast + peanut butter':R('3 min',['1 slice brown bread','1 tbsp peanut butter'],['Toast the bread, spread the peanut butter, cut in half.']),
'Glass of milk or laban':R('1 min',['1 cup (240 ml) milk or laban, cold'],['Pour and drink.']),
'Dark chocolate, 2 squares':R('1 min',['2 squares dark chocolate (70% or more)'],['Eat it slowly, with water or coffee.']),
'Chicken, rice & veg':R('35 min',['150 g chicken breast','1 tsp oil','Cumin, paprika, garlic, salt','¾ cup cooked rice','1 carrot and 1 bell pepper, sliced'],['Rub the chicken with the oil and spices.','Pan-cook 6–7 minutes per side, or bake at 200°C for 20 minutes, until no pink inside.','Sauté the carrot and pepper 5 minutes and plate with the rice.']),
'Light chicken kabsa':R('50 min',['150 g skinless chicken','1 tsp oil','1 onion, 2 garlic cloves','1 tbsp kabsa spice','2 tbsp tomato paste','½ cup raw rice, rinsed (about 1 cup cooked)','Cucumber, lettuce and carrot salad'],['Brown the onion in the oil, add the chicken, garlic, spice and tomato paste.','Add 1½ cups water, simmer 20 minutes, then lift out the chicken.','Add the rice to the liquid, cover and cook 15 minutes on low.','Put the chicken back on top and serve with the salad.']),
'Chicken & potato tray':R('50 min',['150 g skinless chicken thighs','1 medium potato','1 carrot, 1 onion','2 tsp oil','Salt, pepper, paprika, cumin'],['Heat the oven to 200°C.','Cut the vegetables into chunks and toss everything with the oil and spices on a tray.','Roast 35–40 minutes, turning once, until the chicken has no pink.']),
'Mince & potato saloona':R('40 min',['120 g lean mince','1 potato, 1 carrot, 1 onion','2 tbsp tomato paste + 1 cup water','Cumin, salt, pepper','1 small bread'],['Brown the mince in a dry pan with the onion.','Add the spices, tomato paste and water.','Add the diced potato and carrot, simmer 25 minutes until soft and the sauce is thick.']),
'Chicken pasta':R('25 min',['60 g dry pasta (about 1 cup cooked)','100 g chicken, diced','1 tsp oil, 2 garlic cloves','Cooked tomato sauce or 3 tbsp yogurt mixed with garlic'],['Boil the pasta.','Cook the chicken in the oil 6–7 minutes with the garlic.','Add the sauce and the pasta. If using yogurt sauce, add it off the heat.']),
'Grilled fish & rice':R('25 min',['150 g white fish fillet (hammour, sea bass or whatever you can find)','1 tsp oil, lemon, garlic, salt, paprika','¾ cup cooked rice','1 carrot and 1 bell pepper, sliced'],['Season the fish with the oil, lemon, garlic and spices.','Grill or pan-cook 4–5 minutes per side until it flakes easily.','Sauté the carrot and pepper 5 minutes and serve with the rice.']),
'Shrimp rice skillet':R('20 min',['120 g peeled shrimp (frozen is fine)','1 tsp oil, 2 garlic cloves','1 bell pepper, sliced','¾ cup cooked rice','Paprika, cumin, salt, lemon'],['Sauté the pepper and garlic in the oil for 3 minutes.','Add the shrimp and spices, cook 3–4 minutes until pink.','Stir in the rice and finish with lemon.']),
'Garlic shrimp & veg':R('15 min',['120 g peeled shrimp','1 tsp oil, 2 garlic cloves','Bell pepper and mushrooms, sliced','Salt, pepper, lemon','Small bread'],['Cook the vegetables in the oil for 4 minutes.','Add the garlic and shrimp, cook 3 minutes until pink.','Finish with lemon and serve with the bread.']),
'Baked fish & potato':R('40 min',['150 g fish fillet','1 small potato, sliced','1 tsp oil, garlic, lemon, salt, pepper','Cucumber and lettuce salad'],['Heat the oven to 200°C and bake the sliced potato with half the oil for 20 minutes.','Add the seasoned fish and bake 12–15 minutes until it flakes.','Serve with the salad.']),
'Cereal with milk':R('3 min',['40 g cereal','1 cup cold milk','A handful of strawberries, sliced'],['Pour the cereal into a bowl, add the milk and top with the strawberries.']),
'Halloumi, egg & pita':R('10 min',['40 g halloumi, sliced','1 egg','Half a pita','Cucumber slices'],['Grill the halloumi in a dry pan 1–2 minutes per side.','Fry or boil the egg.','Serve with the pita and cucumber.']),
'Peanut butter toast & yogurt':R('5 min',['1 slice brown bread','1 tbsp peanut butter','100 g plain yogurt'],['Toast the bread and spread the peanut butter.','Serve with the yogurt on the side.']),
'Almonds, small handful (20 g)':R('1 min',['20 g plain almonds'],['Measure one small handful and put the bag away.']),
'Strawberries and blueberries':R('2 min',['1 cup mixed strawberries and blueberries'],['Rinse and enjoy. Add a spoon of yogurt if you like.']),
'Melon or pineapple cubes':R('3 min',['1½ cups melon or pineapple cubes'],['Cut into cubes and keep them cold.']),
'Apple + cheddar slice':R('2 min',['1 apple, sliced','1 slice cheddar'],['Slice the apple and eat it with the cheddar.']),
'Mandarins (2)':R('1 min',['2 mandarins'],['Peel and eat.']),
'Beef kofta & potato':R('45 min',['120 g lean beef mince','½ onion, grated','Salt, pepper, cumin, paprika','1 medium potato, in wedges','1 tsp oil','Cucumber and lettuce salad'],['Heat the oven to 200°C. Toss the potato wedges with the oil and roast 20 minutes.','Mix the mince with the onion and spices and shape into 4 fingers.','Add the kofta to the tray and bake 15 minutes until cooked through. Serve with the salad.']),
'Lamb & eggplant stew':R('50 min',['120 g lean lamb, cubed','1 eggplant, cubed','1 onion, diced','2 tbsp tomato paste + 1 cup water','Salt, pepper, cumin','½ cup cooked rice'],['Brown the lamb in a dry pan, then add the onion.','Add the tomato paste, water and spices, simmer 25 minutes.','Add the eggplant and cook 15 more minutes until soft. Serve with the rice.']),
'Lentil soup & pita':R('30 min',['½ cup red lentils, rinsed','1 carrot and 1 onion, diced','3 cups water','Cumin, salt, pepper, lemon','Half a pita','Cucumber and lettuce salad'],['Simmer the lentils, carrot, onion and spices in the water 20 minutes.','Blend or mash until smooth, finish with lemon.','Serve with the pita and salad.']),
'Pita pizza':R('12 min',['1 small pita','2 tbsp cooked tomato sauce','Mushrooms, sliced','30 g cheddar, grated'],['Heat the oven to 220°C.','Spread the sauce on the pita and add the mushrooms and cheese.','Bake 8 minutes until the cheese bubbles.']),
'Eggplant & mince bake':R('45 min',['80 g lean mince','1 eggplant, sliced','½ onion, diced','3 tbsp cooked tomato sauce','20 g cheddar, grated'],['Roast the eggplant slices at 200°C for 15 minutes.','Brown the mince with the onion, add the sauce.','Layer the eggplant and mince in a dish, top with the cheddar and bake 15 minutes.']),
'Beans & egg skillet':R('15 min',['½ cup cooked white beans','3 tbsp cooked tomato sauce','½ onion, diced','1 egg','Cumin, salt, half a bread'],['Soften the onion in a pan, add the beans, sauce and cumin and simmer 5 minutes.','Make a well, crack in the egg and cover for 4 minutes.','Serve with the bread.']),
'Chicken pita roll':R('10 min',['1 Arabic bread','100 g cooked chicken, sliced','Lettuce and cucumber','2 tbsp yogurt + garlic + squeeze of lemon'],['Mix the yogurt, garlic and lemon.','Fill the bread, roll tightly and toast 1 minute per side.']),
'Veggie cheese omelet':R('12 min',['2 eggs + 1 egg white','30 g cheese','Mushrooms, pepper and onion, sliced','1 tsp oil','Small bread'],['Soften the vegetables in the oil for 4 minutes.','Pour in the beaten eggs, add the cheese, fold when set.','Serve with the bread.']),
'Laban & cucumber + eggs':R('12 min',['1 cup laban or yogurt','½ cucumber, diced','Dried mint, salt','2 eggs','½ bread'],['Boil the eggs 8 minutes.','Mix the laban with the cucumber, mint and salt.','Serve with the eggs and bread.']),
'Chicken soup':R('35 min',['100 g chicken','1 carrot, 1 small potato, ½ onion','1 tbsp vermicelli','3 cups water','Salt, pepper, lemon'],['Simmer the chicken, onion and water 15 minutes.','Add the diced carrot and potato, cook 10 minutes.','Add the vermicelli for the last 5 minutes. Shred the chicken and finish with lemon.']),
'Cheese sandwich':R('5 min',['2 slices brown bread','30 g white cheese','Cucumber slices','Carrot sticks on the side'],['Layer the cheese and cucumber between the bread. Serve with the carrot sticks.'])};
const recHTML=(o,id)=>{const r=REC[o[0]];return r?`<div class="rec" hidden id="rc-${id}"><b>${r.t}</b><ul>${r.i.map(x=>`<li>${x}</li>`).join('')}</ul><ol>${r.s.map(x=>`<li>${x}</li>`).join('')}</ol><a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(o[0]+' recipe')}" target="_blank" rel="noopener">See real photos ↗</a></div>`:''};
const SLOTS=[
{id:'cof',n:'Coffee',o:[['Arabic coffee','No sugar.',5,0],['Black coffee / Americano','Hot or iced.',5,0],['Coffee with milk','Max 1 tsp sugar.',70,4],['Iced coffee with milk','Coffee + milk + ice, no syrup.',90,6],['Treat: flavored latte','Syrup and cream add up; once a week.',230,7]]},
{id:'bf',n:'Breakfast',o:[['Eggs + bread','2 eggs (boiled or omelet, 1 tsp oil), 1 slice brown bread, cucumber slices.',290,16],['Cheese & egg pita','1 Arabic bread, 2 scrambled eggs, 30 g white cheese, cucumber.',340,21],['Labneh plate','2 tbsp labneh, 1 boiled egg, half brown pita, cucumber, 5 olives.',260,14],['Shakshuka','2 eggs in COOKED tomato & pepper sauce, half bread. (Cooked, not raw tomato.)',300,15],['Yogurt bowl','Plain yogurt, chopped apple or berries, 1 tsp honey, 10 g peanuts.',280,12],['Cereal with milk','40 g cereal, 1 cup milk, a handful of strawberries.',330,12],['Halloumi, egg & pita','40 g grilled halloumi, 1 egg, half a pita, cucumber.',340,20],['Peanut butter toast & yogurt','1 slice brown bread with 1 tbsp peanut butter, plus 100 g yogurt.',300,14]]},
{id:'s1',n:'Morning snack',o:SN,d:0},
{id:'ln',n:'Lunch',o:[['Chicken, rice & veg','150 g oven or pan chicken, ¾ cup rice, sautéed carrots and bell peppers.',500,45],['Light chicken kabsa','Skinless chicken, 1 cup rice, less oil, cucumber-lettuce-carrot salad.',540,40],['Chicken & potato tray','Chicken + potatoes + carrots + onions roasted with spices, 2 tsp oil.',480,42],['Mince & potato saloona','120 g lean mince, potatoes, carrots in COOKED tomato sauce, small bread.',460,28],['Chicken pasta','1 cup cooked pasta, 100 g chicken, cooked tomato or yogurt-garlic sauce.',470,35],['Grilled fish & rice','150 g white fish fillet, ¾ cup rice, sautéed carrots and peppers, lemon.',480,38],['Shrimp rice skillet','120 g shrimp, ¾ cup rice, peppers, garlic, 1 tsp oil.',470,32],['Beef kofta & potato','120 g lean beef mince shaped into kofta with onion and spices, baked potato, cucumber-lettuce salad.',520,36],['Lamb & eggplant stew','120 g lean lamb, eggplant, onion and cooked tomato, ½ cup rice.',540,34],['Lentil soup & pita','Red lentil, carrot and onion soup with half a pita and a side salad.',430,22]]},
{id:'s2',n:'Afternoon snack',o:SN,d:2},
{id:'dn',n:'Dinner',o:[['Chicken pita roll','1 Arabic bread, 100 g chicken, lettuce, cucumber, yogurt-garlic sauce.',370,33],['Veggie cheese omelet','2 eggs + 1 white, 30 g cheese, mushrooms, peppers, onion; small bread.',330,24],['Laban & cucumber + eggs','Yogurt with cucumber and mint, 2 boiled eggs, half bread.',340,25],['Chicken soup','Chicken, carrots, potato, a little vermicelli.',320,28],['Cheese sandwich','2 slices brown bread, white cheese, cucumber, carrot sticks.',300,16],['Garlic shrimp & veg','120 g shrimp, peppers and mushrooms, garlic, small bread.',330,30],['Baked fish & potato','150 g fish fillet, 1 small baked potato, salad.',380,36],['Pita pizza','1 small pita, 2 tbsp cooked tomato sauce, mushrooms, 30 g cheddar, toasted.',340,16],['Eggplant & mince bake','80 g lean mince, roasted eggplant, onion, cooked tomato sauce, a little cheddar.',330,26],['Beans & egg skillet','White beans simmered in cooked tomato sauce with 1 egg, half a bread.',350,20]]},
{id:'s3',n:'Evening snack (optional)',o:[['Skip it tonight','',0,0],...SN],d:3}
];
const GROC=['Eggs (tray of 30)','Chicken (breast or thighs, frozen is fine)','Lean minced beef (small pack)','Lean lamb (small pack, optional)','Fish fillets or shrimp (frozen is fine)','Plain yogurt / laban','Labneh','White cheese, cheese triangles, cheddar, halloumi','Milk','Brown or whole-wheat Arabic bread / pita','Rice','Pasta','Potatoes','Cereal (a plain one you like)','Red lentils','Canned white beans','Cucumbers','Carrots','Lettuce','Onions & garlic','Bell peppers','Mushrooms','Eggplant','Apples, oranges, mandarins, grapes, watermelon, melon, pineapple or berries (whatever is in season)','Peanut butter, peanuts or almonds','Dark chocolate','Popcorn kernels','Olives','Tomato paste (for cooked sauces only)','Spices: cumin, paprika, kabsa spice, cinnamon','Olive or vegetable oil (use by the spoon)','Coffee'];

/* ---------- state ---------- */
const KEY='reset7_v3';let S;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S){try{S=JSON.parse(localStorage.getItem('reset7_v2'));if(S){S.ch={};S.eat={}}}catch(e){}}
S=Object.assign({day:0,done:{},ch:{},eat:{},wat:{},groc:{},log:[],tab:'work'},S||{});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

/* ---------- tabs ---------- */
function tab(t){S.tab=t;save();for(const k of ['work','prog']){$('t-'+k).setAttribute('aria-selected',k===t);$('p-'+k).hidden=k!==t}}
for(const k of ['work','prog'])$('t-'+k).onclick=()=>tab(k);

/* ---------- workout render ---------- */
const dayDone=i=>DAYS[i].it.filter((_,j)=>S.done[i+'-'+j]).length;
function week(){let a=0,b=0;DAYS.forEach((d,i)=>{a+=dayDone(i);b+=d.it.length});const p=Math.round(a/b*100);$('wkTxt').textContent=p+'%';$('wkBar').style.width=p+'%'}
function dayBar(){const i=S.day,n=dayDone(i),t=DAYS[i].it.length;$('dBar').style.width=(n/t*100)+'%';$('dCnt').textContent=n+' / '+t+' done'+(n===t?' 🔥 Crushed it!':'')}
function renderDays(){$('days').innerHTML=DAYS.map((d,i)=>`<button aria-pressed="${i===S.day}" class="${dayDone(i)===d.it.length?'done':''}" data-d="${i}"><b>Day ${i+1}</b><small>${d.n}</small></button>`).join('')}
function renderDay(){const i=S.day,d=DAYS[i];$('dTitle').textContent='Day '+(i+1)+': '+d.n;$('dMotto').textContent=MOTTO[i];$('dSub').textContent=d.s;
$('exList').innerHTML=d.it.map(([id,dose],j)=>{const e=EX[id],k=i+'-'+j,on=!!S.done[k];return `<li class="ex${on?' on':''}" id="li${j}">
<div class="exr"><button class="row" aria-expanded="false" data-j="${j}"><svg class="fig sm ${cat(id)}" data-ex="${id}" viewBox="0 0 220 170" width="92" height="72" aria-hidden="true"></svg><span><b>${e.n}</b><small>${dose}</small><em>${e.tg} · tap for how-to</em></span></button>
<label class="chk"><input type="checkbox" data-k="${k}" ${on?'checked':''} aria-label="Done: ${e.n}"><span>✓</span></label></div>
<div class="det" hidden id="det${j}"><div><svg class="fig lg ${cat(id)}" data-ex="${id}" viewBox="0 0 220 170" width="340" height="263" role="img" aria-label="Animated demo of ${e.n}"></svg><div class="view">${e.v==='front'?'Front view':'Side view'} · red = the part that's working</div></div>
<div><ol>${e.st.map(x=>`<li>${x}</li>`).join('')}</ol><p class="note"><b>Tip:</b> ${e.tip}</p><p class="note"><b>Easier:</b> ${e.ez}<br><b>Harder:</b> ${e.hd}</p>
<a href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.q)}" target="_blank" rel="noopener">Watch a video demo ↗</a> &nbsp; <a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(e.q)}" target="_blank" rel="noopener">See real photos ↗</a></div></div></li>`}).join('');
dayBar();figs=[...document.querySelectorAll('svg.fig')];if(still)paint(1)}
function refresh(){renderDays();renderDay();week();renderMeals();renderWater()}
$('days').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;S.day=+b.dataset.d;save();refresh()};
$('exList').onclick=ev=>{const r=ev.target.closest('.row');if(!r)return;const d=$('det'+r.dataset.j),o=r.getAttribute('aria-expanded')==='true';r.setAttribute('aria-expanded',!o);d.hidden=o;if(!o){const s=d.querySelector('svg');draw(s,EX[s.dataset.ex],still?1:0)}};
$('exList').onchange=ev=>{const c=ev.target;if(!c.dataset.k)return;if(c.checked)S.done[c.dataset.k]=1;else delete S.done[c.dataset.k];save();c.closest('.ex').classList.toggle('on',c.checked);
dayBar();renderDays();week()};
$('resetDay').onclick=()=>{for(const k in S.done)if(k.startsWith(S.day+'-'))delete S.done[k];save();refresh()};
let armed=0;$('resetWeek').onclick=ev=>{const b=ev.currentTarget;if(!armed){armed=1;b.textContent='Tap again to reset all';b.classList.add('hot');setTimeout(()=>{armed=0;b.textContent='Reset week';b.classList.remove('hot')},3000);return}
armed=0;b.textContent='Reset week';b.classList.remove('hot');S.done={};save();refresh()};

/* ---------- animation ---------- */
let figs=[];const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function paint(ph){for(const s of figs){const e=EX[s.dataset.ex];draw(s,e,ph)}}
function tick(t){for(const s of figs){if(s.closest('[hidden]'))continue;const e=EX[s.dataset.ex],per=(e.per||(e.hold?3.6:2.6))*1000;draw(s,e,(1-Math.cos(2*Math.PI*t/per))/2)}requestAnimationFrame(tick)}

/* ---------- food render ---------- */
const ek=id=>S.day+':'+id;
function choice(sl){const v=S.ch[ek(sl.id)];return v==null?DEF[S.day][SLOTS.indexOf(sl)]:v}
function totals(){let k=0,p=0,ke=0;for(const sl of SLOTS){const o=sl.o[choice(sl)];k+=o[2];p+=o[3];if(S.eat[ek(sl.id)])ke+=o[2]}
$('kPlan').textContent=k.toLocaleString();$('pPlan').textContent=p+' g';$('kEat').textContent=ke.toLocaleString();$('kBar').style.width=Math.min(100,k/2100*100)+'%'}
const MC={cof:['#a0714a','var(--butter)'],bf:['#e0a21c','var(--butter)'],s1:['#3b9ad0','var(--sky)'],ln:['var(--hot)','var(--mint)'],s2:['#3b9ad0','var(--sky)'],dn:['#7b6cf6','var(--lilac)'],s3:['#1a9a5c','var(--mint)']};
function renderMeals(){$('meals').innerHTML=SLOTS.map(sl=>{const c=choice(sl),o=sl.o[c],on=!!S.eat[ek(sl.id)];return `<li class="meal${on?' on':''}" style="--mc:${MC[sl.id][0]};--mbg:${MC[sl.id][1]}"><div class="mh"><span class="tag">${sl.n}</span><label><input type="checkbox" data-eat="${sl.id}" ${on?'checked':''}>Ate it</label></div>
<h3>${o[0]}</h3>${o[1]?`<p>${o[1]}</p>`:''}<div class="macro">${o[2]} kcal · ${o[3]} g protein</div>
<div class="mact">${REC[o[0]]?`<button class="btn hot" data-rec="${sl.id}" aria-expanded="false">Recipe 🍳</button>`:''}<button class="btn" data-swap="${sl.id}">Swap ↻</button><button class="btn" data-all="${sl.id}" aria-expanded="false">All ${sl.o.length} options</button></div>
${recHTML(o,sl.id)}<div class="opts" hidden id="op-${sl.id}">${sl.o.map((x,i)=>`<button data-pick="${sl.id}:${i}" aria-pressed="${i===c}"><b>${x[0]}</b> · ${x[2]} kcal</button>`).join('')}</div></li>`}).join('');totals()}
$('meals').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;const sl=id=>SLOTS.find(s=>s.id===id);
if(b.dataset.rec){const x=$('rc-'+b.dataset.rec),on=x.hidden;x.hidden=!on;b.setAttribute('aria-expanded',on)}
else if(b.dataset.swap){const s=sl(b.dataset.swap);S.ch[ek(s.id)]=(choice(s)+1)%s.o.length;save();renderMeals()}
else if(b.dataset.all){const o=$('op-'+b.dataset.all),x=o.hidden;o.hidden=!x;b.setAttribute('aria-expanded',x)}
else if(b.dataset.pick){const[id,i]=b.dataset.pick.split(':');S.ch[ek(id)]=+i;save();renderMeals()}};
$('meals').onchange=ev=>{const c=ev.target;if(!c.dataset.eat)return;const k=ek(c.dataset.eat);if(c.checked)S.eat[k]=1;else delete S.eat[k];save();c.closest('.meal').classList.toggle('on',c.checked);totals()};
function renderWater(){$('water').innerHTML=Array.from({length:10},(_,i)=>`<button class="${i<(S.wat[S.day]||0)?'on':''}" data-w="${i}" aria-label="Cup ${i+1}"></button>`).join('')}
$('water').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;const i=+b.dataset.w;const w=S.wat[S.day]||0;S.wat[S.day]=w===i+1?i:i+1;save();renderWater()};
$('resetFood').onclick=()=>{for(const k in S.eat)if(k.startsWith(S.day+':'))delete S.eat[k];delete S.wat[S.day];save();renderMeals();renderWater()};
$('groc').innerHTML=GROC.map((g,i)=>`<li><label><input type="checkbox" data-g="${i}" ${S.groc[i]?'checked':''}>${g}</label></li>`).join('');
$('groc').onchange=ev=>{const c=ev.target;if(c.checked)S.groc[c.dataset.g]=1;else delete S.groc[c.dataset.g];save()};

/* ---------- log ---------- */
function renderLog(){const L2=S.log;$('logBody').innerHTML=L2.map((r,i)=>`<tr><td>${esc(r.d)}</td><td>${esc(r.w)} kg</td><td>${r.c?esc(r.c)+' cm':'–'}</td><td><button data-del="${i}" aria-label="Delete entry">✕</button></td></tr>`).join('')||'<tr><td colspan="4" style="color:var(--mute)">No check-ins yet. Add your first one above.</td></tr>';
if(L2.length>1){const dw=(L2[L2.length-1].w-L2[0].w).toFixed(1);$('logSum').textContent=(dw<=0?'Down ':'Up ')+Math.abs(dw)+' kg since your first check-in'+(dw<=0?'. Keep going!':'. Normal week to week; watch the trend.')}else $('logSum').textContent=''}
$('logForm').onsubmit=ev=>{ev.preventDefault();const w=parseFloat($('lw').value.replace(',','.'));if(!(w>20&&w<400))return $('lw').focus();const c=parseFloat($('lc').value.replace(',','.'));
S.log.push({d:today(),w:w,c:c>0?c:''});save();$('lw').value='';$('lc').value='';renderLog()};
$('logBody').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;S.log.splice(+b.dataset.del,1);save();renderLog()};

refresh();renderMeals();renderWater();renderLog();tab(S.tab);
if(!still)requestAnimationFrame(tick);
}
