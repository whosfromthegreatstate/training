/* "Show how" figures (v31). Drawn in code, so they work offline and nothing is copied from anyone.
   HOW[exercise] = [frame, ...] or [{t:"part name", f:[frame, ...]}, ...] for multi-part items.
   frame = [cue, body, extras]. Canvas 120 wide, y -24 to 100, floor at y=92.
   body: h=[x,y] hip, t=torso lean in degrees (0 up, 90 right, 180 upside down), n=head lean,
     a/a2 = near/far hand [x,y,bend], f/f2 = near/far foot [x,y,bend,toe degrees (0 right, 90 down)].
     k = x of a knee on the floor, shin behind it. bend 1 or -1 picks which way the elbow or knee points. Limb lengths are fixed.
   extras, separated by ";": H x,y,r head · B pts near limb · F pts far limb · E pts equipment ·
     P x,y,r plate · S pts floor/wall/bench · A pts arrow · C x,y,r,start,end curved arrow · D x,y dot */
const HOW_FIG = (() => {
  const rad=d=>d*Math.PI/180, f1=n=>Math.round(n*10)/10;
  const ik=(p,q,len,bend)=>{ let dx=q[0]-p[0], dy=q[1]-p[1], d=Math.hypot(dx,dy)||.01;
    if(d>2*len){ const k=2*len/d; q=[p[0]+dx*k,p[1]+dy*k]; dx*=k; dy*=k; d=2*len; }
    const h=d>1.84*len ? 0 : Math.sqrt(len*len-d*d/4)*bend;   // nearly straight = straight
    return [p,[(p[0]+q[0])/2-dy/d*h,(p[1]+q[1])/2+dx/d*h],q]; };
  const pts=a=>a.map(p=>f1(p[0])+","+f1(p[1])).join(" ");
  const line=(c,a)=>'<polyline class="'+c+'" points="'+pts(a)+'"/>';
  const tip=(a,b)=>{ const t=Math.atan2(b[1]-a[1],b[0]-a[0]);
    return line("hA",[[b[0]-6*Math.cos(t-.6),b[1]-6*Math.sin(t-.6)],b,[b[0]-6*Math.cos(t+.6),b[1]-6*Math.sin(t+.6)]]); };
  const head=(x,y,r)=>'<circle class="hH" cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+r+'"/>';
  const foot=f=>{ const t=rad(f[3]||0); return [f[0]+6*Math.cos(t),f[1]+6*Math.sin(t)]; };
  const leg=(c,h,f)=>{ const k=ik(h,f,20,f[2]||-1), e=k[2]; return line(c,[...k,foot([e[0],e[1],0,f[3]])]); };
  function body(b){
    const t=rad(b.t||0), s=[b.h[0]+30*Math.sin(t), b.h[1]-30*Math.cos(t)], n=rad(b.n ?? b.t ?? 0);
    const arm=(c,a)=>line(c,ik(s,a,15.5,a[2]||1));
    return [(b.f2?leg("hF",b.h,b.f2):"")+(b.a2?arm("hF",b.a2):""),
      line("hB",[b.h,s])+head(s[0]+10*Math.sin(n),s[1]-10*Math.cos(n),6.5)+(b.f?leg("hB",b.h,b.f):"")+(b.k?line("hB",[b.h,[b.k,90],[b.k-20,90]]):"")+(b.a?arm("hB",b.a):"")];
  }
  function extra(x){
    const out={back:"",front:""};
    (x||"").split(";").map(v=>v.trim()).filter(Boolean).forEach(v=>{
      const k=v[0], g=v.slice(1).trim().split(/\s+/).map(p=>p.split(",").map(Number)), a=g[0];
      if(k==="H") out.front+=head(...a);
      else if(k==="P") out.back+='<circle class="hP" cx="'+a[0]+'" cy="'+a[1]+'" r="'+a[2]+'"/>';
      else if(k==="D") out.front+='<circle class="hD" cx="'+a[0]+'" cy="'+a[1]+'" r="2.5"/>';
      else if(k==="A") out.front+=line("hA",g)+tip(g.at(-2),g.at(-1));
      else if(k==="C"){ const [x0,y0,r,s,e]=a, p=[]; for(let i=0;i<=14;i++){ const q=rad(s+(e-s)*i/14);
          p.push([x0+r*Math.cos(q),y0+r*Math.sin(q)]); } out.front+=line("hA",p)+tip(p.at(-3),p.at(-1)); }
      else if(k==="S") out.back+=line("hS",g);
      else if(k==="F") out.back+=line("hF",g);
      else if(k==="E") out.front+=line("hE",g);
      else if(k==="B") out.front+=line("hB",g);
    });
    return out;
  }
  return ([cue,b,x]) => { const e=extra(x), p=b?body(b):["",""];
    return '<svg viewBox="0 -24 120 124" role="img" aria-label="'+cue.replace(/<[^>]+>|"/g,"")+'">'+p[0]+e.back+p[1]+e.front+'</svg>'; };
})();

const HOW = (() => {
  const G="S 4,96 116,96;", BAR="E 30,-18 90,-18;", W="S 78,-22 78,96;"+G, BENCH="S 24,72 80,72;S 32,74 32,94;S 72,74 72,94;"+G;
  const BOX="S 8,60 40,60 40,94;S 8,60 8,94;"+G, LOW="S 8,74 40,74 40,94;S 8,74 8,94;"+G, UPR="S 22,-22 22,96;"+G;
  const inv={h:[66,32],t:180,f:[70,-7,1,-90],a:[66,92,1]};   // chest-to-wall line
  return {
  "Wrist + shoulder prep":[
    {t:"Wrist circles", f:[
      ["Link your fingers, elbows bent in front of you",null,"H 60,8,10;B 38,30 82,30;B 60,30 60,84;B 38,30 34,56 56,48;B 82,30 86,56 64,48;D 60,47"],
      ["Roll both wrists in slow circles, then go the other way",null,"H 60,8,10;B 38,30 82,30;B 60,30 60,84;B 38,30 34,56 56,44;B 82,30 86,56 64,44;D 60,43;C 60,45,13,-60,230"]]},
    {t:"Prayer stretch", f:[
      ["Palms together at your chest, fingers up",null,"H 60,4,9;B 38,24 82,24;B 60,24 60,88;B 38,24 30,50 57,46 59,30;B 82,24 90,50 63,46 61,30"],
      ["Keep the palms together and lower your hands until you feel the stretch",null,"H 60,4,9;B 38,24 82,24;B 60,24 60,88;B 38,24 26,48 57,62 59,46;B 82,24 94,48 63,62 61,46;A 60,66 60,82"]]},
    {t:"Reverse prayer", f:[
      ["Backs of your hands together, fingers down",null,"H 60,4,9;B 38,24 82,24;B 60,24 60,88;B 38,24 26,48 57,44 59,60;B 82,24 94,48 63,44 61,60"],
      ["Gently lift your elbows until the tops of your wrists stretch",null,"H 60,4,9;B 38,24 82,24;B 60,24 60,88;B 38,24 22,42 57,42 59,58;B 82,24 98,42 63,42 61,58;A 14,56 14,38;A 106,56 106,38"]]},
    {t:"Knuckle push-ups", f:[
      ["On your knees, fists on the floor, wrists dead straight",{h:[40,77],t:60,a:[68,91,1],k:24},G+"D 68,91"],
      ["Bend your elbows, lower your chest, push back up",{h:[41,81],t:78,a:[68,91,1],k:24},G+"D 68,91;A 102,56 102,76"]]},
    {t:"Palm rocks", f:[
      ["Hands and knees, palms flat, shoulders over your wrists",{h:[42,70],t:75,a:[72,91,1],k:42},G+"B 72,91 79,91"],
      ["Rock forward past your hands, then back. Palms stay down",{h:[51,71],t:70,a:[72,91,1],k:42},G+"B 72,91 79,91;A 84,42 100,42;A 76,42 60,42"]]},
    {t:"Band pass-throughs", f:[
      ["Hold a band wide in front of your thighs",null,G+"H 60,12,7;B 48,26 72,26;B 60,26 60,56;B 60,56 52,92;B 60,56 68,92;B 48,26 28,52;B 72,26 92,52;E 28,52 92,52"],
      ["Arms straight, lift it up over your head",null,G+"H 60,12,7;B 48,26 72,26;B 60,26 60,56;B 60,56 52,92;B 60,56 68,92;B 48,26 28,0;B 72,26 92,0;E 28,0 92,0;A 102,40 102,10"],
      ["Keep going until it's behind your hips. Too tight? Grip wider",null,"E 28,52 92,52;"+G+"H 60,12,7;B 48,26 72,26;B 60,26 60,56;B 60,56 52,92;B 60,56 68,92;B 48,26 28,52;B 72,26 92,52;A 102,10 102,44"]]}
  ],
  "Handstand 1 · Chest-to-wall hold":[
    ["Hands on the floor, belly to the wall, walk your feet up",{h:[56,40],t:222,a:[30,92,1],f:[76,6,1,-60]},W+"A 92,40 92,14"],
    ["Walk your hands in to about 6 inches from the wall",{h:[62,33],t:187,a:[56,92,1],f:[73,-5,1,-80]},W+"A 34,84 48,84"],
    ["Hold one straight line. Push tall, ribs down, toes pointed",inv,W+"A 50,60 50,40"]],
  "Handstand 2 · One foot off":[
    ["Start in your chest-to-wall line",{...inv,f2:[70,-7,1,-90]},W],
    ["Float one foot an inch or two off. Nothing else moves",{...inv,f2:[56,-6,-1,-90]},W+"A 68,-4 56,-4"],
    ["Put it back softly. Switch feet next set",{...inv,f2:[70,-7,1,-90]},W+"A 54,-4 66,-4"]],
  "Handstand 3 · Both feet off":[
    ["One foot off, the other light on the wall",{...inv,f2:[58,-6,-1,-90]},W],
    ["Float the second foot too. Balance with finger pressure",{h:[64,32],t:180,f:[64,-8,1,-90],f2:[62,-8,1,-90],a:[64,92,1]},W+"A 76,-4 66,-4"],
    ["Touch back softly. To bail, cartwheel out to the side",inv,W+"A 56,-4 68,-4"]],
  "Handstand 4 · Freestanding kick-up":[
    ["Long lunge, arms up by your ears",{h:[46,58],t:20,a:[76,4,1],f:[64,91,-1],f2:[14,91,-1]},G],
    ["Hands down, swing the back leg up, push off the front foot",{h:[52,34],t:150,a:[76,91,1],f:[42,72,-1,60],f2:[24,6,1,-120]},G+"A 14,34 14,8"],
    ["Stop at the balance point with your legs together",{h:[66,32],t:180,f:[66,-8,1,-90],a:[66,92,1]},G]],
  "Handstand 5 · Longer freestanding hold":[
    ["Same kick-up as step 4",{h:[52,34],t:150,a:[76,91,1],f:[42,72,-1,60],f2:[24,6,1,-120]},G+"A 14,34 14,8"],
    ["One line. Correct with your fingers, not your back or elbows",{h:[66,32],t:180,f:[66,-8,1,-90],a:[66,92,1]},G+"D 72,92;A 84,80 74,88"]],
  "Rim jumps":[
    ["Run up. Second-to-last step is long and low, arms go back",{h:[46,58],t:14,a:[22,44,1],f:[72,90,-1],f2:[20,86,-1,60]},G+"E 104,-4 118,-4"],
    ["Plant both feet, arms swing through",{h:[56,62],t:24,a:[42,52,1],f:[70,91,-1],f2:[60,91,-1]},G+"E 104,-4 118,-4;C 60,42,26,120,20"],
    ["Jump up, reach for the rim, land soft on both feet",{h:[78,48],t:8,a:[106,-5,1],a2:[74,38,1],f:[72,86,-1,60],f2:[66,82,-1,60]},G+"E 104,-4 118,-4;A 54,74 54,50"]],
  "Drop jumps":[
    ["Step off the box. Don't jump off it",{h:[32,34],t:4,a:[36,30,1],f:[26,73,-1],f2:[50,72,-1,20]},LOW+"A 58,62 58,80"],
    ["Land on the balls of your feet with stiff ankles. Barely bend",{h:[72,56],t:12,a:[58,50,1],f:[74,90,-1,10],f2:[68,90,-1,10]},LOW],
    ["Bounce straight back up, right away",{h:[74,40],t:2,a:[84,-18,1],f:[74,79,-1,70],f2:[70,78,-1,70]},LOW+"A 96,74 96,44"]],
  "Squat":[
    ["Bar on your upper back, feet about shoulder width, big breath, brace",{h:[58,53],t:8,a:[64,30,1],f:[60,91,-1]},G+"P 60,24,10"],
    ["Sit down between your heels, slowly, chest up",{h:[48,68],t:26,a:[64,46,1],f:[60,91,-1]},G+"P 59,42,10;A 96,40 96,64"],
    ["Hip crease below the top of your knee, then drive up fast",{h:[42,76],t:34,a:[62,56,1],f:[60,91,-1]},G+"P 57,52,10;A 96,68 96,38"]],
  "Bulgarian split squat":[
    ["Top of your back foot on the bench, front foot well forward",{h:[58,54],t:6,a:[62,54,1],f:[72,91,-1],f2:[24,70,-1,160]},"S 8,74 34,74;S 14,76 14,94;S 28,76 28,94;"+G+"P 62,56,4"],
    ["Lower slowly. Front shin stays close to vertical",{h:[54,71],t:12,a:[60,72,1],f:[72,91,-1],f2:[24,70,-1,160]},"S 8,74 34,74;S 14,76 14,94;S 28,76 28,94;"+G+"P 60,74,4;A 100,44 100,66"],
    ["Push through the front foot to stand",{h:[58,54],t:6,a:[62,54,1],f:[72,91,-1],f2:[24,70,-1,160]},"S 8,74 34,74;S 14,76 14,94;S 28,76 28,94;"+G+"P 62,56,4;A 100,66 100,44"]],
  "Belt squat":[
    ["Stand on two blocks, weight hanging from your hips",{h:[60,40],t:4,a:[76,34,1],f:[62,79,-1]},"S 46,84 56,84 56,94;S 46,84 46,94;S 68,84 80,84 80,94;S 68,84 68,94;"+G+"E 60,42 62,78;P 62,82,6"],
    ["Squat deep with your chest tall",{h:[48,58],t:18,a:[78,42,1],f:[62,79,-1]},"S 46,84 56,84 56,94;S 46,84 46,94;S 68,84 80,84 80,94;S 68,84 68,94;"+G+"E 48,60 62,84;P 62,86,6;A 100,36 100,58"],
    ["Stand back up. Don't slam your knees straight",{h:[60,40],t:4,a:[76,34,1],f:[62,79,-1]},"S 46,84 56,84 56,94;S 46,84 46,94;S 68,84 80,84 80,94;S 68,84 68,94;"+G+"E 60,42 62,78;P 62,82,6;A 100,58 100,36"]],
  "Knee extension":[
    ["Sit tall, strap on your ankle, cable anchored under your knee",{h:[40,62],t:-4,a:[32,66,1],f:[60,82,-1]},"S 16,67 52,67;S 22,69 22,94;S 46,69 46,94;"+G+"E 60,82 62,94;D 62,94"],
    ["Straighten your knee all the way. Hold 2 seconds at the top",{h:[40,62],t:-4,a:[32,66,1],f:[80,60,-1,-70]},"S 16,67 52,67;S 22,69 22,94;S 46,69 46,94;"+G+"E 80,60 62,94;D 62,94;C 60,64,26,60,12"]],
  "Seated calf raise":[
    ["Sit with the weight on your knees, balls of your feet on a plate",{h:[36,66],t:0,a:[52,56,1],f:[56,90,-1,-22]},"S 14,71 46,71;S 20,73 20,94;S 40,73 40,94;"+G+"S 58,90 72,90;P 55,60,8"],
    ["Let your heels drop for a full stretch",{h:[36,66],t:0,a:[52,58,1],f:[56,92,-1,-34]},"S 14,71 46,71;S 20,73 20,94;S 40,73 40,94;"+G+"S 58,90 72,90;P 55,62,8;A 84,74 84,90"],
    ["Push up as high as you can and pause",{h:[36,66],t:0,a:[52,52,1],f:[57,82,-1,40]},"S 14,71 46,71;S 20,73 20,94;S 40,73 40,94;"+G+"S 58,90 72,90;P 55,56,8;A 84,90 84,74"]],
  "Bench press":[
    ["Shoulder blades squeezed back, feet flat, bar over your shoulders",{h:[66,66],t:-90,a:[36,36,1],f:[92,91,-1]},BENCH+"P 36,36,10"],
    ["Lower to your lower chest, elbows tucked a bit",{h:[66,66],t:-90,a:[44,56,1],f:[92,91,-1]},BENCH+"P 44,54,10;A 14,36 14,54"],
    ["Press back up. Keep your shoulder blades pinned",{h:[66,66],t:-90,a:[36,36,1],f:[92,91,-1]},BENCH+"P 36,36,10;A 14,54 14,36"]],
  "Overhead press":[
    ["Bar on your front shoulders, glutes and abs tight",{h:[58,53],t:0,a:[67,21,1],f:[58,91,-1]},G+"P 67,21,9"],
    ["Press up, moving your head back just enough to clear the bar",{h:[58,53],t:-3,n:-12,a:[66,4,1],f:[58,91,-1]},G+"P 66,4,9;A 92,32 92,10"],
    ["Lock out over your mid-foot. Ribs stay down",{h:[58,53],t:2,a:[60,-8,1],f:[58,91,-1]},G+"P 60,-8,9"]],
  "Weighted pull-ups":[
    ["Start from a full dead hang, weight between your feet",{h:[60,43],t:0,a:[60,-18,1],f:[60,82,-1,60]},BAR+"P 62,87,5"],
    ["Pull hard and get your chest to the bar",{h:[50,21],t:14,n:-12,a:[70,-18,1],f:[48,60,-1,60]},BAR+"P 50,65,5;A 98,50 98,20"],
    ["Lower under control, all the way down",{h:[60,43],t:0,a:[60,-18,1],f:[60,82,-1,60]},BAR+"P 62,87,5;A 98,20 98,50"]],
  "Muscle-up transitions":[
    ["Rings at chest height, feet on the floor. Pull them to your chest",{h:[48,62],t:-14,a:[52,38,1],f:[66,91,-1]},G+"E 52,-8 52,34;P 52,38,4"],
    ["Lean your chest forward and roll your elbows up and over",{h:[48,60],t:26,a:[58,44,-1],f:[64,91,-1]},G+"E 58,-8 58,40;P 58,44,4;C 56,38,18,170,300"],
    ["Press to straight arms, rings tight to your body",{h:[54,46],t:6,a:[58,46,1],f:[58,86,-1,40]},G+"E 58,-8 58,42;P 58,46,4;A 90,62 90,36"]],
  "Scap pull-ups":[
    ["Dead hang. Let your shoulders rise to your ears",null,BAR+"H 60,4,6.5;B 44,-18 46,8 60,16 74,8 76,-18;B 60,16 60,46;B 60,46 57,86;B 60,46 63,86"],
    ["Pull your shoulder blades down. Elbows stay straight, body rises a little",null,BAR+"H 60,-8,6.5;B 44,-18 46,8 60,5 74,8 76,-18;B 60,5 60,35;B 60,35 57,75;B 60,35 63,75;A 96,40 96,24"]],
  "Hollow hold":[
    ["On your back. Press your low back into the floor",{h:[62,88],t:-90,a:[1,88,1],f:[101,88,-1,-20]},G],
    ["Lift your shoulders and legs a little. Low back stays down",{h:[62,87],t:-74,a:[4,66,1],f:[100,74,-1,-20]},G+"A 108,90 108,78"],
    ["Back lifting off? Tuck your knees",{h:[62,87],t:-72,a:[62,68,-1],f:[86,68,-1,-10]},G]],
  "Ab wheel rollout":[
    ["On your knees, wheel under your shoulders, ribs down",{h:[42,70],t:58,a:[70,83,1],k:42},G+"P 70,86,7"],
    ["Roll out slowly. Go only as far as your back stays flat",{h:[52,76],t:84,a:[111,84,1],k:38},G+"P 110,86,7;A 70,50 94,50"],
    ["Pull back with your abs, under control",{h:[42,70],t:58,a:[70,83,1],k:42},G+"P 70,86,7;A 112,66 90,66"]],
  "Strap-supported knee tuck hold":[
    ["Upper arms in the straps, hands on top, hang still",{h:[56,38],t:0,f:[56,78,-1,60]},BAR+"E 72,-18 72,8;E 64,11 80,11;B 56,8 72,8 72,-8"],
    ["Pull your knees to 90/90, brace, hold dead still. No swinging",{h:[56,38],t:0,f:[75,58,-1,10]},BAR+"E 72,-18 72,8;E 64,11 80,11;B 56,8 72,8 72,-8;A 98,62 98,42"]],
  "Altitude landings":[
    ["Step off the box",{h:[30,20],t:4,a:[40,14,1],f:[26,59,-1],f2:[48,56,-1,20]},BOX],
    ["Land on both feet and soak it up with your hips and knees",{h:[66,66],t:34,a:[100,62,1],f:[78,91,-1],f2:[72,91,-1]},BOX+"A 104,34 104,58"],
    ["Stick it and hold 3 seconds. Stumbling means the box is too high",{h:[68,64],t:30,a:[100,60,1],f:[78,91,-1],f2:[72,91,-1]},BOX]],
  "Single-leg landings":[
    ["Step off a low box",{h:[32,34],t:4,a:[42,28,1],f:[26,73,-1],f2:[50,70,-1,20]},LOW],
    ["Land on one leg, knee over your foot, not caving in",{h:[70,62],t:26,a:[98,56,1],f:[78,91,-1],f2:[52,80,-1,60]},LOW+"A 106,40 106,62"],
    ["Stick it 3 seconds. Same number on both sides",{h:[72,58],t:20,a:[100,52,1],f:[78,91,-1],f2:[54,76,-1,60]},LOW]],
  "Off-axis landings":[
    ["Step off a low box and start to turn",{h:[32,34],t:4,a:[42,28,1],f:[26,73,-1],f2:[50,70,-1,20]},LOW+"C 32,0,14,160,20"],
    ["From above: land turned 45°, knees over your toes. 90° comes later",null,"S 10,-4 110,-4 110,22 10,22 10,-4;B 48,48 60,74;B 66,40 78,66;C 60,52,40,-60,40;E 60,24 60,44"],
    ["Stick and hold. Do both directions",{h:[68,64],t:30,a:[100,60,1],f:[78,91,-1],f2:[72,91,-1]},LOW]],
  "Farmer's carry":[
    ["Pick up both weights with a flat back",{h:[44,68],t:48,a:[70,78,1],f:[60,91,-1]},G+"P 70,82,8"],
    ["Walk tall. Ribs down, shoulders back and down",{h:[56,54],t:0,a:[58,54,1],f:[70,90,-1],f2:[42,88,-1,40]},G+"P 58,58,8;A 88,50 106,50"],
    ["When your posture breaks, the set is over",{h:[56,54],t:0,a:[58,54,1],f:[46,88,-1,40],f2:[68,91,-1]},G+"P 58,58,8"]],
  "Suitcase carry":[
    ["Weight in one hand only",null,G+"H 60,10,7;B 47,24 73,24;B 60,24 60,54;B 60,54 53,92;B 60,54 67,92;B 47,24 42,54;B 73,24 79,52;P 42,62,9"],
    ["Walk without leaning either way. Shoulders level",null,G+"H 60,10,7;B 47,24 73,24;B 60,24 60,54;B 60,54 54,92;B 60,54 70,76 66,88;B 47,24 42,54;B 73,24 79,52;P 42,62,9;E 34,24 86,24"]],
  "Flag 1 · Straight-arm side plank":[
    ["Bottom hand under your shoulder, feet stacked",null,G+"H 22,50,6.5;B 32,56 60,74 110,91;B 32,56 32,92;F 32,56 44,74"],
    ["Push the floor away and lift. Top arm reaches past your head",null,G+"H 20,46,6.5;B 32,52 62,66 112,90;B 32,52 32,92;F 32,52 18,30 4,26;A 62,88 62,74"]],
  "Flag 2 · Top leg raised":[
    ["Start in the step 1 side plank",null,G+"H 20,46,6.5;B 32,52 62,66 112,90;B 32,52 32,92;F 32,52 18,30 4,26"],
    ["Lift your top leg to about hip height. Knee straight, hips still",null,G+"H 20,46,6.5;B 32,52 62,66 112,90;B 62,66 112,62;B 32,52 32,92;F 32,52 18,30 4,26;A 108,82 108,68"]],
  "Flag 3 · Rack grip, both feet down":[
    ["Rack secured. Bottom hand at hip height pushes, top hand pulls",null,UPR+"H 50,14,6.5;B 48,26 52,56;B 52,56 50,92;B 52,56 58,92;B 48,26 36,14 22,4;B 48,26 22,54"],
    ["Lean your hips away. Take weight off your feet, but keep them down",null,UPR+"H 50,16,6.5;B 50,28 66,54;B 66,54 64,92;B 66,54 72,92;B 50,28 22,2;B 50,28 22,54;A 78,50 94,50"]],
  "Flag 4 · Rack grip, one foot down":[
    ["Set up like step 3, hips leaned away",null,UPR+"H 50,16,6.5;B 50,28 66,54;B 66,54 64,92;B 66,54 72,92;B 50,28 22,2;B 50,28 22,54"],
    ["Slowly tuck one knee. Other toes stay light on the floor",null,UPR+"H 52,18,6.5;B 50,30 70,52;B 70,52 78,92;B 70,52 90,44 92,62;B 50,30 22,2;B 50,30 22,58;A 104,70 104,50"]],
  "Flag 5 · Tuck flag":[
    ["Start from step 4, one knee tucked",null,UPR+"H 52,18,6.5;B 50,30 70,52;B 70,52 78,92;B 70,52 90,44 92,62;B 50,30 22,2;B 50,30 22,58"],
    ["Slowly bring the second knee up to the first. Don't twist",null,UPR+"H 54,20,6.5;B 50,32 76,46;B 76,46 94,34 102,50;B 76,46 92,42 98,58;B 50,32 22,4;B 50,32 22,62;A 84,86 84,66"],
    ["Lower one foot at a time. Never drop out",null,UPR+"H 52,18,6.5;B 50,30 70,52;B 70,52 78,92;B 70,52 90,44 92,62;B 50,30 22,2;B 50,30 22,58;A 100,66 100,84"]],
  "Pallof press":[
    ["From above: cable out to your side, hands at your chest",null,"S 8,10 8,74;H 70,62,8;B 50,66 90,66;B 50,66 52,50 70,48;B 90,66 88,50 70,48;E 8,48 70,48"],
    ["Press straight out. The cable tries to turn you. Don't let it",null,"S 8,10 8,74;H 70,62,8;B 50,66 90,66;B 50,66 70,24;B 90,66 70,24;E 8,48 70,24;A 102,50 102,26"]],
  "Copenhagen plank":[
    ["Forearm down, top knee and lower thigh on the bench, knee bent",null,"S 72,66 112,66;S 78,68 78,94;S 106,68 106,94;"+G+"H 18,66,6.5;B 28,70 56,82;B 56,82 76,62 94,62;F 56,82 74,91 90,91;B 28,70 28,91 12,91"],
    ["Press the top leg into the bench and lift your hips. Straight line",null,"S 72,66 112,66;S 78,68 78,94;S 106,68 106,94;"+G+"H 18,60,6.5;B 28,64 54,63;B 54,63 76,62 94,62;F 54,63 70,76 86,80;B 28,64 28,91 12,91;A 50,86 50,72"]],
  "Deadlift":[
    ["Bar over mid-foot, shins close, back flat, brace",{h:[40,66],t:50,a:[62,78,1],f:[58,91,-1]},G+"P 62,80,12"],
    ["Push the floor away. Bar stays against your legs",{h:[44,56],t:36,a:[60,62,1],f:[56,91,-1]},G+"P 61,62,12;A 98,80 98,56"],
    ["Stand tall, squeeze your glutes. Don't lean back",{h:[56,53],t:0,a:[61,53,1],f:[56,91,-1]},G+"P 61,54,12"]],
  "Speed deadlift":[
    ["Same setup as your deadlift, lighter bar",{h:[40,66],t:50,a:[62,78,1],f:[58,91,-1]},G+"P 62,80,9"],
    ["Stand up as fast as you can",{h:[56,53],t:0,a:[61,53,1],f:[56,91,-1]},G+"P 61,54,9;A 92,84 92,44;A 102,84 102,44"],
    ["Put it down and reset every rep. No bouncing",{h:[40,66],t:50,a:[62,78,1],f:[58,91,-1]},G+"P 62,80,9"]],
  "Romanian deadlift":[
    ["Start standing, soft knees",{h:[56,53.5],t:0,a:[61,54,1],f:[56,91,-1]},G+"P 61,54,10"],
    ["Push your hips back. Bar slides down your legs, back flat",{h:[40,57],t:62,a:[62,72,1],f:[56,91,-1]},G+"P 62,72,10;A 28,48 12,48"],
    ["Stop before your low back rounds, then drive your hips forward",{h:[56,53.5],t:0,a:[61,54,1],f:[56,91,-1]},G+"P 61,54,10;A 24,52 40,52"]],
  "Pogo hops":[
    ["Tall, legs nearly straight, on the balls of your feet",{h:[60,51],t:2,a:[66,50,1],f:[60,89,-1,20]},G],
    ["Bounce from the ankles only. Toes up in the air",{h:[60,38],t:2,a:[70,36,1],f:[60,77,-1,-10]},G+"A 88,84 88,64"],
    ["Land on stiff ankles and go again right away",{h:[60,51],t:2,a:[66,50,1],f:[60,89,-1,20]},G+"A 88,64 88,84"]],
  "Broad jumps":[
    ["Arms back, hips back, load up",{h:[26,66],t:46,a:[22,62,1],f:[34,91,-1]},G],
    ["Swing your arms and jump out, not just up",{h:[54,50],t:34,a:[96,10,1],f:[30,80,-1,60]},G+"A 70,62 92,54"],
    ["Land soft on both feet and hold it",{h:[78,70],t:36,a:[114,52,-1],f:[94,91,-1]},G]],
  "Dead hangs":[
    ["Passive: hang with straight arms, shoulders by your ears",null,BAR+"H 60,4,6.5;B 44,-18 46,8 60,16 74,8 76,-18;B 60,16 60,46;B 60,46 57,86;B 60,46 63,86"],
    ["Active: pull your shoulder blades down, elbows still straight",null,BAR+"H 60,-8,6.5;B 44,-18 46,8 60,5 74,8 76,-18;B 60,5 60,35;B 60,35 57,75;B 60,35 63,75;A 96,40 96,24"]],
  "Band finger extensions":[
    ["Band around your fingertips and thumb, fingers together",null,"B 60,98 60,66;B 60,66 44,52 50,34;B 60,66 54,44 55,24;B 60,66 60,42 60,20;B 60,66 66,44 65,24;B 60,66 72,48 70,32;E 47,38 73,36"],
    ["Open your hand wide against the band, then close slowly",null,"B 60,98 60,66;B 60,66 36,56 24,40;B 60,66 46,40 40,16;B 60,66 60,36 60,8;B 60,66 74,40 80,16;B 60,66 84,50 96,34;E 27,43 42,22 60,14 78,22 93,37;A 22,66 10,56;A 98,62 110,52"]],
  "Shoulder taps":[
    ["Chest-to-wall handstand, hands shoulder width",null,G+"H 60,76,6.5;B 48,62 72,62;B 60,62 60,30;B 60,30 55,-8;B 60,30 65,-8;B 48,62 46,92;B 72,62 74,92"],
    ["Shift your weight slowly onto one arm",null,G+"H 66,76,6.5;B 54,62 78,62;B 66,62 63,30;B 63,30 57,-8;B 63,30 67,-8;B 54,62 46,92;B 78,62 74,92;A 88,50 102,50"],
    ["Tap that shoulder with your free hand. Switch sides",null,G+"H 66,76,6.5;B 54,62 78,62;B 66,62 63,30;B 63,30 57,-8;B 63,30 67,-8;B 54,62 46,76 76,66;B 78,62 74,92"]],
  "Finger pressure pulses":[
    ["Falling toward your fingers? Press your fingertips into the floor",null,G+"B 52,10 52,86;B 52,88 72,82 90,92;A 90,66 90,84;A 64,24 42,24"],
    ["Relax them and your weight drifts forward again. Pulse it",null,G+"B 52,10 52,86;B 52,89 92,92;A 42,24 64,24"]],
  "Freestanding kick-ups":[
    ["Long lunge, arms up by your ears",{h:[46,58],t:20,a:[76,4,1],f:[64,91,-1],f2:[14,91,-1]},G],
    ["Hands down, swing the back leg up",{h:[52,34],t:150,a:[76,91,1],f:[42,72,-1,60],f2:[24,6,1,-120]},G+"A 14,34 14,8"],
    ["Going over? Cartwheel out: turn and step down, one foot at a time",null,G+"H 50,74,6.5;B 44,62 62,66;B 53,62 70,38;B 70,38 98,62;B 70,38 60,2;B 44,62 38,92;B 62,66 62,92;C 72,40,38,-80,40"]],
  "Week B · Cable rotational chops":[
    ["High to low: hands up by the cable, arms long",null,"S 10,-8 10,96;"+G+"H 60,12,7;B 48,26 72,26;B 60,26 60,56;B 60,56 46,92;B 60,56 74,92;B 48,26 32,8;B 72,26 32,8;E 10,-4 32,8"],
    ["Turn through your mid-back and pull down across. Hips stay quiet",null,"S 10,-8 10,96;"+G+"H 62,12,7;B 50,26 74,28;B 62,26 60,56;B 60,56 46,92;B 60,56 74,92;B 50,26 86,56;B 74,28 86,56;E 10,-4 86,56;A 92,28 100,50"],
    ["Low to high: the same thing going up. Do both sides",null,"S 10,-8 10,96;"+G+"H 62,12,7;B 50,26 74,26;B 62,26 60,56;B 60,56 46,92;B 60,56 74,92;B 50,26 90,6;B 74,26 90,6;E 10,88 90,6;A 102,40 102,14"]],
  "False grip dead hangs":[
    ["Set your wrist over the ring, so it crosses your palm on a diagonal",null,"P 60,36,24;E 60,-8 60,12;B 92,96 74,70 58,60 46,48;B 46,48 54,40;D 70,66"],
    ["Wrist stays bent over the ring. Hang with straight arms",{h:[60,46],t:0,a:[60,-15,1],f:[60,85,-1,60]},"E 60,-24 60,-18;P 60,-12,6"]],
  "Thoracic extensions":[
    ["Roller across your mid-back, hands behind your head, hips down",null,G+"P 50,82,8;B 78,88 50,72 34,66;H 26,60,6.5;B 34,66 40,50 28,54;B 78,88 94,68 104,91"],
    ["Lean back over it slowly. Move the roller up and repeat, 3 spots",null,G+"P 50,82,8;B 78,88 50,72 32,76;H 22,78,6.5;B 32,76 28,60 18,70;B 78,88 94,68 104,91;C 34,66,20,-60,-150"]],
  "Open-book rotations":[
    ["From above: on your side, knees at 90°, palms together",null,"H 26,30,7;B 36,38 66,52;B 66,52 70,26 92,30;B 36,38 44,8;F 40,38 50,8"],
    ["Sweep your top arm open. Knees stay together. Pause 3 seconds",null,"H 26,32,7;B 36,38 66,52;B 66,52 70,26 92,30;F 36,38 46,8;B 36,38 28,72;C 36,38,32,-50,-245"]],
  "Quadruped rotation":[
    ["Hands and knees, one hand behind your head",{h:[42,70],t:75,a:[72,91,1],k:42},G+"B 71,62 78,77 87,64"],
    ["Turn your elbow up to the ceiling. Hips stay still",{h:[42,70],t:75,a:[72,91,1],k:42},G+"B 71,62 70,40 82,53;C 72,58,30,40,-70"]],
  "Wall slides":[
    ["Back flat to the wall, arms like a goalpost",null,"S 8,-8 112,-8 112,96 8,96 8,-8;H 60,14,7;B 46,28 74,28;B 60,28 60,58;B 60,58 53,92;B 60,58 67,92;B 46,28 30,28 30,12;B 74,28 90,28 90,12"],
    ["Slide up. Wrists and low back stay on the wall",null,"S 8,-8 112,-8 112,96 8,96 8,-8;H 60,14,7;B 46,28 74,28;B 60,28 60,58;B 60,58 53,92;B 60,58 67,92;B 46,28 36,14 42,-2;B 74,28 84,14 78,-2;A 100,32 100,8"]],
  "Cat-cow":[
    ["Round your mid-back up to the ceiling, head down",null,G+"B 34,62 44,50 58,46 72,52 80,62;H 90,70,6.5;B 34,62 34,90 16,90;B 78,60 80,91;A 58,74 58,56"],
    ["Let your mid-back sink, chest forward, head up",null,G+"B 34,58 46,64 58,66 70,62 80,56;H 90,48,6.5;B 34,58 34,90 16,90;B 78,58 80,91;A 58,40 58,58"]],
  "Couch stretch":[
    ["Back knee at the base of the wall, shin up it, other foot forward",null,"S 14,-8 14,96;"+G+"H 66,38,6.5;B 48,66 60,48;B 48,66 22,88 18,58;F 48,66 76,62 76,91 84,91;B 60,48 76,60"],
    ["Squeeze that glute and bring your chest up. Don't arch",null,"S 14,-8 14,96;"+G+"H 46,18,6.5;B 46,60 46,28;B 46,60 22,88 18,58;F 46,60 74,64 74,91 82,91;B 46,28 56,44 70,60;C 50,36,32,10,-50"]]
  };
})();
