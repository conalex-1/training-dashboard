import { useState } from "react";

const T = {
  bg: "#0c0f0d", card: "#131816", border: "#1c2320",
  ink: "#e4ebe4", muted: "#637068", faint: "#2e3d35",
  accent: "#a8e063", accentDim: "#4d7a1f",
  run: "#3dbfa0", lift: "#e07040", rest: "#4d6058",
  gold: "#d4a832", blue: "#4a9eda", red: "#e05050",
  purple: "#9b72d4", surface2: "#161c19",
};

const TABS = ["plan","projections","notes"];
const TAB_LABELS = { plan: "Block 2 Plan", projections: "End of July", notes: "Key Changes" };

const WEEKS = [
  {
    n:7, label:"Wk 7", blockLabel:"B2 Wk 1", focus:"Re-entry", miles:"~28 mi", special:null,
    days:[
      { day:"MON", type:"lift+run", color:T.accent, title:"Upper A + Easy Run",
        sections:[
          { heading:"Upper A — rebuild strength post-deload", items:["Incline DB press 4×5 — back to wk 5 weights or slightly above","Seated OHP 4×5–6","Lat pulldown 4×8","Barbell row 3×8","Lateral raises 3×15","Face pulls 3×15","Tricep pushdowns 3×12","DB curls 3×8–10","Core: rope cable crunches 4×12–15, decline crunches 3×15, hanging leg raises 3×12","Wrist curls 3×15, Farmer's carries 4×37m (forearms)"] },
          { heading:"Post-lift run", items:["4 miles @ 9:20–9:40","Fresh legs — easy effort only","This is your highest weekly volume Monday yet"] },
        ]},
      { day:"TUE", type:"run", color:T.run, title:"Long Run",
        sections:[{ heading:"13 miles @ 9:30–10:00 pace", items:["First run over the half marathon distance","Start conservative — first 4 miles at 10:00","Fuel every 40 min from mile 1","Finish strong if controlled — don't fade","This run alone will drop your HM pace significantly"] }]},
      { day:"WED", type:"lift", color:T.lift, title:"Lower — Run Support",
        sections:[{ heading:"Lower Body", items:["Banded clamshells 2×15/side (warmup — injury prevention)","Bulgarian split squats 4×8/leg","Romanian deadlifts 3×10","Hip thrusts 4×10–12 (1–2 sec pause)","Seated leg curls 3×12","Calf raises 4×15","Core: hanging leg raises 4×12, plank shoulder taps 3×10/side, dead bug 3×10/side"] }]},
      { day:"THU", type:"run", color:T.run, title:"Easy + Strides",
        sections:[{ heading:"6 miles @ 9:20–9:45", items:["End with 6×20-sec strides","Full walk recovery between each","Post-run core: hollow body hold 3×35s, bicycle crunches 3×20, side plank 2×30s/side"] }]},
      { day:"FRI", type:"lift", color:T.lift, title:"Upper B — Hypertrophy",
        sections:[{ heading:"Upper B — full effort", items:["Incline DB press 4×12","OHP 3×10–12","Cable crossovers 3×15","Lat pulldown 4×12","Barbell row 3×12","Lateral raises 3×15","Face pulls 3×15","Preacher curls 3×12","Tricep pushdowns 3×15","Core: rope cable crunches 4×12–15, decline crunches 3×15, hanging leg raises 3×12","Reverse barbell curls 3×12, Zottman curls 3×10, Dead hangs 3×max"] }]},
      { day:"SAT", type:"run", color:T.run, title:"Tempo Run",
        sections:[
          { heading:"7 miles total", items:["1.5 mi warmup","4 mi @ 8:10–8:20 pace (faster than block 1)","1.5 mi cooldown","Threshold is moving — pace should feel slightly harder than block 1 tempo"] },
          { heading:"Post-run core (home)", items:["Dead bugs 3×10/side","Plank 3×45s","Side plank 2×30s/side"] },
        ]},
      { day:"SUN", type:"rest", color:T.rest, title:"Rest",
        sections:[{ heading:"Recovery", items:["Full rest","Foam roll: IT band, quads, calves, hip flexors","13 miles on Tuesday earns this rest"] }]},
    ]
  },
  {
    n:8, label:"Wk 8", blockLabel:"B2 Wk 2", focus:"Mileage Build", miles:"~32 mi", special:null,
    days:[
      { day:"MON", type:"lift+run", color:T.accent, title:"Upper A + Easy Run",
        sections:[
          { heading:"Upper A — progress main lifts", items:["Incline DB press 4×5 (+5 lb)","Seated OHP 4×5–6 (+2.5 lb)","Lat pulldown 4×8","Barbell row 3×8","Lateral raises 3×15","Face pulls 3×15","Tricep pushdowns 3×12","DB curls 3×8–10","Core: rope cable crunches 4×15, decline crunches 3×15, hanging leg raises 3×12","Wrist curls 3×17, Farmer's carries 4×40m"] },
          { heading:"Post-lift run", items:["4.5 miles @ 9:20–9:40","Mileage creeping up — stay easy"] },
        ]},
      { day:"TUE", type:"run", color:T.run, title:"Long Run",
        sections:[{ heading:"14 miles @ 9:30–10:00 pace", items:["+1 mile from last week","This is serious distance — respect it","Fuel from mile 1, every 40 min","Walk breaks are smart not weak at this distance","Last 2 miles push slightly if energy is there"] }]},
      { day:"WED", type:"lift", color:T.lift, title:"Lower — Run Support",
        sections:[{ heading:"Lower Body", items:["Banded clamshells warmup","Bulgarian split squats 4×8/leg","Romanian deadlifts 3×10","Hip thrusts 4×10–12","Seated leg curls 3×12","Calf raises 4×15","Core: hanging leg raises 4×12, Pallof press 3×10/side"] }]},
      { day:"THU", type:"run", color:T.purple, title:"Interval Session",
        sections:[{ heading:"7 miles total — quality workout", items:["2 mi warmup @ 9:30","4×1 mile @ 7:45–7:55 pace","90 sec jog recovery between reps","1 mi cooldown @ 9:30","This is your SECOND quality session — new in block 2","Focus: sustained fast running, controlled breathing"] }]},
      { day:"FRI", type:"lift", color:T.lift, title:"Upper B — Hypertrophy",
        sections:[{ heading:"Upper B — full effort", items:["Incline DB press 4×12","OHP 3×10–12","Cable crossovers 3×15","Lat pulldown 4×12","Barbell row 3×12","Lateral raises 3×15","Face pulls 3×15","Preacher curls 3×12","Tricep pushdowns 3×15","Core: rope cable crunches 4×15, decline crunches 3×15, hanging leg raises 3×12","Reverse barbell curls 3×13, Dead hangs 3×max"] }]},
      { day:"SAT", type:"run", color:T.run, title:"Progression Run",
        sections:[
          { heading:"8 miles total", items:["Miles 1–2: 9:30","Miles 3–5: 8:45","Miles 6–8: 8:00–8:10","Strongest progression run yet","Note: legs may be tired from Thursday intervals"] },
          { heading:"Post-run core (home)", items:["Dead bugs 3×10/side","Plank 3×45s","Side plank 2×30s/side"] },
        ]},
      { day:"SUN", type:"rest", color:T.rest, title:"Rest",
        sections:[{ heading:"Recovery", items:["Full rest — mandatory after two quality sessions this week","You ran 14 miles + intervals + progression","Sleep 8–9 hrs","Hydrate aggressively"] }]},
    ]
  },
  {
    n:9, label:"Wk 9", blockLabel:"B2 Wk 3", focus:"Cutback", miles:"~26 mi", special:null,
    days:[
      { day:"MON", type:"lift+run", color:T.accent, title:"Upper A + Short Run",
        sections:[
          { heading:"Upper A — maintain wk 8 weights", items:["Incline DB press 4×5","Seated OHP 4×5","Lat pulldown 4×8","Barbell row 3×8","Lateral raises 3×15","Face pulls 3×15","Tricep pushdowns 3×12","DB curls 3×10","Core: full MWF routine","Wrist curls 3×15, Farmer's carries 4×37m"] },
          { heading:"Post-lift run", items:["3 miles @ 9:30–10:00","Cutback week — keep it short and easy"] },
        ]},
      { day:"TUE", type:"run", color:T.run, title:"Medium Long Run",
        sections:[{ heading:"12 miles @ 9:30–10:00 pace", items:["Down from 14 — body consolidating","Fitness is absorbing this week","Don't push — let the adaptation land"] }]},
      { day:"WED", type:"lift", color:T.lift, title:"Lower — Reduced",
        sections:[{ heading:"Lower Body (cut 1 set each)", items:["Banded clamshells warmup","Bulgarian split squats 3×8/leg","Romanian deadlifts 2×10","Hip thrusts 3×10","Calf raises 3×15","Core: hanging leg raises 3×12, plank work 2 sets"] }]},
      { day:"THU", type:"run", color:T.run, title:"Easy Run",
        sections:[{ heading:"6 miles @ 9:20–9:45", items:["Easy only — no intervals this cutback week","Note any fatigue patterns from weeks 7–8","Post-run core: hollow body hold, bicycle crunches, side plank"] }]},
      { day:"FRI", type:"lift", color:T.lift, title:"Upper B — Full",
        sections:[{ heading:"Upper B — normal effort", items:["Cutback is for running, not upper lifting","Full Upper B session, normal weights","Incline DB press 4×12, OHP 3×10–12, Cable crossovers 3×15","Lat pulldown 4×12, Barbell row 3×12","Lateral raises 3×15, Face pulls 3×15","Preacher curls 3×12, Tricep pushdowns 3×15","Core: full routine","Reverse barbell curls 3×14, Zottman curls 3×10"] }]},
      { day:"SAT", type:"run", color:T.run, title:"Tempo Run",
        sections:[
          { heading:"7 miles total", items:["1.5 mi warmup","4 mi @ 8:05–8:15 pace","1.5 mi cooldown","Pace slightly faster than wk 7 — threshold is improving"] },
          { heading:"Post-run core (home)", items:["Dead bugs 3×10/side","Plank 3×50s","Side plank 2×35s/side"] },
        ]},
      { day:"SUN", type:"rest", color:T.rest, title:"Rest",
        sections:[{ heading:"Recovery", items:["Full rest","Mobility 15–20 min","Hip flexors, calves, glutes","Fitness from wks 7–8 is consolidating — trust the cutback"] }]},
    ]
  },
  {
    n:10, label:"Wk 10", blockLabel:"B2 Wk 4", focus:"Volume Peak", miles:"~36 mi", special:null,
    days:[
      { day:"MON", type:"lift+run", color:T.accent, title:"Upper A + Easy Run",
        sections:[
          { heading:"Upper A — push for new PRs", items:["Incline DB press 4×5 (+5 lb vs wk 8)","Seated OHP 4×5–6 (+2.5–5 lb)","Lat pulldown 4×8","Barbell row 3×8","Lateral raises 3×15","Face pulls 3×15","Tricep pushdowns 3×12","DB curls 3×8–10","Core: full routine","Wrist curls 3×20, Farmer's carries 4×44m"] },
          { heading:"Post-lift run", items:["5 miles @ 9:20–9:40","Peak volume week — keep this run easy, no exceptions"] },
        ]},
      { day:"TUE", type:"run", color:T.run, title:"Long Run",
        sections:[{ heading:"15 miles @ 9:30–10:00 pace", items:["Longest run of block 2 — respect the distance","Start at 10:00 pace — no exceptions for first 5 miles","Fuel every 35–40 min","Walk 60 sec every 5 miles if needed","This run builds more HM fitness than any single session in either block"] }]},
      { day:"WED", type:"lift", color:T.lift, title:"Lower — Run Support",
        sections:[{ heading:"Lower Body — full volume", items:["Banded clamshells warmup","Bulgarian split squats 4×8/leg","Romanian deadlifts 3×10","Hip thrusts 4×10–12","Seated leg curls 3×12","Calf raises 4×15","Core: hanging leg raises 4×12, plank shoulder taps 3×10/side"] }]},
      { day:"THU", type:"run", color:T.purple, title:"Interval Session",
        sections:[{ heading:"8 miles total — quality workout", items:["2 mi warmup","5×1 mile @ 7:45–7:55 pace (added 1 rep vs wk 8)","90 sec jog recovery","1 mi cooldown","If legs heavy from 15-miler: reduce to 4×1 mile","Protect the quality — don't grind through fatigue"] }]},
      { day:"FRI", type:"lift", color:T.lift, title:"Upper B — Managed",
        sections:[{ heading:"Upper B — ~85% effort (peak mileage week)", items:["Peak run week: manage lift intensity","Normal exercises, controlled RPE — don't max","Incline DB press 4×12, OHP 3×10, Cable crossovers 3×12","Lat pulldown 4×12, Barbell row 3×12","Lateral raises 3×15, Face pulls 3×15","Preacher curls 3×12, Tricep pushdowns 3×15","Core: full routine","Reverse barbell curls 3×15, Dead hangs 3×max"] }]},
      { day:"SAT", type:"run", color:T.run, title:"HM Pace Run",
        sections:[
          { heading:"10 miles total — race simulate", items:["2 mi warmup @ 9:30","6 mi @ 9:00–9:15 pace (HM goal pace)","2 mi cooldown @ 9:30","This is your most race-specific session of both blocks","If you can hold 9:00–9:15 for 6 miles here you're ready for sub-2:00"] },
          { heading:"Post-run core (home)", items:["Dead bugs 3×10/side","Plank 3×50s","Side plank 2×35s/side"] },
        ]},
      { day:"SUN", type:"rest", color:T.rest, title:"Rest — Mandatory",
        sections:[{ heading:"Full rest — no exceptions", items:["15 mi + intervals + HM pace run in one week","You've earned complete rest","9+ hrs sleep target","Foam roll everything","Eat to target — don't undereat this recovery window"] }]},
    ]
  },
  {
    n:11, label:"Wk 11", blockLabel:"B2 Wk 5", focus:"Sharpen", miles:"~32 mi", special:null,
    days:[
      { day:"MON", type:"lift+run", color:T.accent, title:"Upper A + Easy Run",
        sections:[
          { heading:"Upper A — maintain wk 10 weights", items:["No new PRs this week — sharpen, don't build","Incline DB press 4×5","Seated OHP 4×5","Lat pulldown 4×8","Barbell row 3×8","Lateral raises 3×15, Face pulls 3×15","Tricep pushdowns 3×12, DB curls 3×10","Core: full routine","Farmer's carries 4×40m"] },
          { heading:"Post-lift run", items:["4 miles @ 9:20–9:40","Volume tapering this week — stay easy"] },
        ]},
      { day:"TUE", type:"run", color:T.run, title:"Long Run",
        sections:[{ heading:"13 miles @ 9:20–9:45 pace", items:["Back off from 15 — sharpening phase","Slightly faster than previous long runs","Fitness is built — let the speed show","No heroics — save it for Saturday"] }]},
      { day:"WED", type:"lift", color:T.lift, title:"Lower — Reduced",
        sections:[{ heading:"Lower Body (taper sets)", items:["Banded clamshells warmup","Bulgarian split squats 3×8/leg","Romanian deadlifts 3×10","Hip thrusts 3×10","Calf raises 3×15","Core: 2 sets hanging leg raises, 2 sets plank work"] }]},
      { day:"THU", type:"run", color:T.run, title:"Easy + Strides",
        sections:[{ heading:"5 miles @ 9:20–9:40", items:["End with 8×20-sec strides @ 5K effort","Most strides yet — priming CNS for Saturday","Full walk recovery between each","Post-run core: hollow body hold 3×40s, bicycle crunches 3×20, side plank 2×35s/side"] }]},
      { day:"FRI", type:"lift", color:T.lift, title:"Upper B — Moderate",
        sections:[{ heading:"Upper B — comfortable effort", items:["Keep intensity moderate — race week energy","Incline DB press 3×12, OHP 3×10","Cable crossovers 3×12, Lat pulldown 3×12","Lateral raises 3×15, Face pulls 3×15","Preacher curls 3×12","Core: rope cable crunches 3×12, hanging leg raises 3×12","Dead hangs 3×max"] }]},
      { day:"SAT", type:"run", color:T.run, title:"Half Marathon Time Trial",
        sections:[
          { heading:"Option A — Full HM Time Trial", items:["13.1 miles at race effort","Target: sub-2:00 (sub-9:10/mi average)","Go out at 9:20 first 3 miles — do not go faster","Miles 4–10: 9:00–9:10","Miles 11–13: whatever you have left","This is the fitness test of the entire 11-week build"] },
          { heading:"Option B — Local Half Marathon Race", items:["Find a local race in Fountain Valley / OC area","Race environment = better performance than solo","Even pace strategy: 9:15 first half, negative split second half"] },
        ]},
      { day:"SUN", type:"rest", color:T.rest, title:"Recovery + Reflect",
        sections:[{ heading:"Block 2 complete", items:["Full rest — you just ran a half marathon","Review every long run pace from week 1 to now","Review lifting PRs from block 1 to now","Decide: fall half marathon race target?","You've built something real over these 11 weeks"] }]},
    ]
  },
  {
    n:12, label:"Wk 12", blockLabel:"B2 Wk 6", focus:"Deload", miles:"~18 mi", special:null,
    days:[
      { day:"MON", type:"lift+run", color:T.accent, title:"Upper A Light + Short Run",
        sections:[
          { heading:"Upper A — deload (–20% weight, –1 set)", items:["All weights at 80% of week 10 max","Incline DB press 3×5","Seated OHP 3×5","Lat pulldown 3×8, Barbell row 3×8","Lateral raises 2×15, Face pulls 2×15","Tricep pushdowns 2×12, DB curls 2×10","Core: 2 sets only","Farmer's carries 3×35m"] },
          { heading:"Post-lift run", items:["3 miles @ 9:30–10:00","Full deload — body needs complete absorption"] },
        ]},
      { day:"TUE", type:"run", color:T.run, title:"Easy Run",
        sections:[{ heading:"7 miles @ 9:30–10:00 pace", items:["Down from 13 — deload","Relaxed, conversational effort","No fuel needed — easy distance"] }]},
      { day:"WED", type:"lift", color:T.lift, title:"Lower — Easy",
        sections:[{ heading:"Lower Body (–30% volume)", items:["Bulgarian split squats 2×8/leg","Romanian deadlifts 2×10","Hip thrusts 2×10","Calf raises 3×15","Core: 10 min only"] }]},
      { day:"THU", type:"run", color:T.run, title:"Easy Run",
        sections:[{ heading:"4 miles @ 9:30–10:00", items:["Very easy — recovery pace","No strides this week","Let the HM fitness from week 11 fully absorb"] }]},
      { day:"FRI", type:"lift", color:T.lift, title:"Upper B — Easy",
        sections:[{ heading:"Upper B — deload effort", items:["All movements, reduced weight and sets","End session early if needed — deload is the point","No forearm work this week"] }]},
      { day:"SAT", type:"run", color:T.run, title:"Easy Run",
        sections:[{ heading:"4 miles @ 9:30–10:00", items:["Easy finish to the deload week","Enjoy how effortless easy pace feels","No quality effort"] }]},
      { day:"SUN", type:"rest", color:T.rest, title:"Block Complete — Plan Block 3",
        sections:[{ heading:"Full rest + planning", items:["12 weeks of consistent training complete","This is when marathon training becomes a real conversation","Review: are long runs feeling comfortable at 13–15 miles?","If yes: block 3 can push to 16–18 mile long runs","If not: repeat block 2 structure with more mileage"] }]},
    ]
  },
];

const PROJECTIONS = {
  running: [
    { metric:"10K", current:"54:25 (heat adj. ~49:30)", endBlock1:"~50:30–51:30", endJuly:"~48:00–49:30", stretch:"sub-47:30", color:T.run },
    { metric:"Half Marathon", current:"2:12:33 (10:08/mi)", endBlock1:"~2:00–2:04", endJuly:"sub-2:00 realistic", stretch:"1:57–1:58", color:T.accent },
    { metric:"Long run pace", current:"10:00–10:30", endBlock1:"9:30–10:00", endJuly:"9:15–9:30", stretch:"9:00–9:10", color:T.run },
    { metric:"Tempo pace", current:"8:25–8:35", endBlock1:"8:10–8:20", endJuly:"7:55–8:10", stretch:"7:45–8:00", color:T.gold },
    { metric:"Weekly mileage", current:"20–22 mi", endBlock1:"24–29 mi", endJuly:"30–36 mi", stretch:"38 mi", color:T.muted },
  ],
  gym: [
    { lift:"Incline DB press", current:"Working weight now", endJuly:"+15–25 lb on working sets", note:"Strongest upper body movement — biggest gains here" },
    { lift:"Seated OHP", current:"Working weight now", endJuly:"+10–15 lb", note:"Shoulders responding to twice-weekly direct work" },
    { lift:"Lat pulldown", current:"Working weight now", endJuly:"+20–25 lb", note:"Back grows fast with consistent frequency" },
    { lift:"Barbell row", current:"Working weight now", endJuly:"+15–20 lb", note:"Upper back and rear delt development accelerating" },
    { lift:"Hip thrusts", current:"New movement", endJuly:"Significantly heavier — glutes adapt fast", note:"Direct transfer to running power uphill" },
    { lift:"Farmer's carries", current:"Starting weight", endJuly:"Noticeably heavier", note:"Grip and forearm strength biggest visible change" },
  ],
  looks: [
    { area:"Shoulders", prediction:"Noticeably rounder and wider", detail:"OHP twice weekly + lateral raises + face pulls = full shoulder development. This is the most visible upper body change by July." },
    { area:"Arms", prediction:"Visibly thicker forearms, bicep peak improving", detail:"Forearm work 4x/week (wrist curls, carries, reverse curls, Zottman) + preacher curls + DB curls hitting different angles. Forearms specifically respond fast to direct work." },
    { area:"Upper back", prediction:"Wider, more defined", detail:"Lat pulldown + barbell row twice weekly builds the V-taper. Face pulls add rear delt thickness that frames the upper back." },
    { area:"Abs", prediction:"More visible than now — upper abs clear, lower abs progressing", detail:"Cable crunches + hanging leg raises + running volume leaning you out. At 5'10\" and your current weight with this training load, upper abs should be clear by July. Lower abs depend on body fat." },
    { area:"Legs", prediction:"Athletic not bulky — glutes noticeably more developed", detail:"Hip thrusts specifically will change your glute shape. Bulgarian split squats maintain quad and hamstring tone. Running keeps legs lean." },
    { area:"Overall", prediction:"More athletic, less skinny-lean", detail:"The shift from 220 to 152.5 made you lean. The next phase makes you look like an athlete. Broader shoulders, visible arms, defined back — same weight but completely different shape." },
  ],
  body: [
    { label:"Projected weight end of July", value:"153–157 lbs", note:"Slight muscle gain while running volume keeps fat in check. Don't fixate on the number." },
    { label:"Body composition shift", value:"Leaner + more muscular", note:"Even at the same weight you'll look visibly different. Muscle up, fat down." },
    { label:"Biggest visual driver", value:"Running volume", note:"28–36 miles/week is serious caloric burn. Eating to target fuels the muscle. The combination is what changes how you look." },
    { label:"Abs visibility", value:"Upper: likely clear. Lower: close", note:"Depends on genetics and consistency hitting protein. At your height/weight with this training load, you're close." },
  ]
};

const NOTES = [
  { title:"Second quality session added (Thursdays)", body:"Block 1 had one quality run per week (Saturday). Block 2 adds intervals on alternating Thursdays — 4×1 mile or 5×1 mile at 7:45–7:55 pace. This is the single biggest running performance lever for block 2. Two quality sessions per week is how sub-50 10K runners train.", color:T.purple },
  { title:"Long run distance jumps to 13–15 miles", body:"Block 1 peaked at 12 miles. Block 2 pushes to 15. This is the single biggest HM endurance driver. The difference between a 2:05 and a 1:58 half marathon is almost entirely built in long runs over 12 miles.", color:T.run },
  { title:"Mileage ceiling rises to 35–36 miles", body:"Block 1 peaked at 29 miles. Block 2 peaks at 36. That extra weekly volume accumulates into a deeper aerobic base. More easy miles = faster everything.", color:T.accent },
  { title:"Tempo pace progression", body:"Block 1 tempo was 8:15–8:30. Block 2 starts at 8:10–8:20 and progresses to 8:00–8:10 by week 10. Threshold is a moving target — it rises with fitness and you need to chase it.", color:T.gold },
  { title:"HM pace run added (Week 10)", body:"A new session type in block 2: 6 miles at your goal HM pace (9:00–9:15). This directly teaches your body to run at race speed for an extended period. The most race-specific workout in either block.", color:T.blue },
  { title:"Lifting progresses normally", body:"Upper body continues exactly as built — Upper A strength, Upper B hypertrophy, full shoulder coverage, forearms at end of every session. Expect meaningful strength PRs on main lifts by end of July.", color:T.lift },
  { title:"Deload at week 12", body:"Block 2 ends with a deload just like block 1. After week 11's half marathon time trial your body needs full absorption before block 3. Don't skip it or cut it short.", color:T.rest },
];

export default function App() {
  const [tab, setTab] = useState("plan");
  const [wkIdx, setWkIdx] = useState(0);
  const [openDay, setOpenDay] = useState(null);
  const [projSection, setProjSection] = useState("running");

  const wk = WEEKS[wkIdx];

  return (
    <div style={{ background:T.bg, minHeight:"100vh", fontFamily:"'DM Sans','Helvetica Neue',sans-serif", color:T.ink }}>

      {/* Header */}
      <div style={{ padding:"22px 18px 16px", borderBottom:`1px solid ${T.border}` }}>
        <div style={{ fontSize:10, letterSpacing:"0.2em", color:T.accentDim, textTransform:"uppercase", marginBottom:6 }}>Block 2 · Weeks 7–12 · Starts ~June 30</div>
        <div style={{ fontSize:22, fontWeight:600, lineHeight:1.15, letterSpacing:"-0.3px" }}>
          The Sub-2:00<br /><span style={{ color:T.accent }}>Half Marathon Block</span>
        </div>
        <div style={{ marginTop:10, display:"flex", gap:6, flexWrap:"wrap" }}>
          {[["30–36 mi","peak mileage",T.accent],["15 mi","peak long run",T.run],["2 quality","runs/week",T.purple],["sub-2:00","HM target",T.gold]].map(([v,l,c]) => (
            <div key={l} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:6, padding:"5px 10px" }}>
              <div style={{ fontSize:13, fontWeight:600, color:c }}>{v}</div>
              <div style={{ fontSize:9, color:T.muted, letterSpacing:"0.08em", textTransform:"uppercase" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", borderBottom:`1px solid ${T.border}`, background:T.card }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex:1, padding:"10px 4px", background:"none", border:"none",
            borderBottom: tab===t ? `2px solid ${T.accent}` : "2px solid transparent",
            color: tab===t ? T.accent : T.muted, cursor:"pointer",
            fontSize:11, fontFamily:"inherit", fontWeight: tab===t?600:400,
            letterSpacing:"0.05em", transition:"all 0.15s",
          }}>{TAB_LABELS[t]}</button>
        ))}
      </div>

      {/* PLAN TAB */}
      {tab === "plan" && (
        <div>
          {/* Mileage bars */}
          <div style={{ padding:"12px 16px 8px", borderBottom:`1px solid ${T.border}`, display:"flex", alignItems:"flex-end", gap:5 }}>
            {WEEKS.map((w, i) => {
              const mi = parseInt(w.miles); const h = Math.round((mi/36)*52); const active = i===wkIdx;
              return (
                <div key={i} onClick={() => { setWkIdx(i); setOpenDay(null); }} style={{ flex:1, cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:3 }}>
                  <div style={{ fontSize:9, color:active?T.accent:T.muted, fontWeight:active?700:400 }}>{w.miles.replace("~","")}</div>
                  <div style={{ width:"100%", height:Math.max(h,4), background:active?T.accent:T.faint, borderRadius:3, transition:"all 0.2s" }} />
                  <div style={{ fontSize:9, color:active?T.accent:T.muted, fontWeight:active?700:400 }}>{w.label}</div>
                </div>
              );
            })}
          </div>

          {/* Week nav */}
          <div style={{ display:"flex", borderBottom:`1px solid ${T.border}` }}>
            {WEEKS.map((w,i) => (
              <button key={i} onClick={() => { setWkIdx(i); setOpenDay(null); }} style={{
                flex:1, padding:"8px 4px", background:"none", border:"none",
                borderBottom: wkIdx===i ? `2px solid ${T.accent}` : "2px solid transparent",
                color: wkIdx===i ? T.accent : T.muted, cursor:"pointer",
                fontSize:10, fontFamily:"inherit", fontWeight:wkIdx===i?700:400, transition:"all 0.15s",
              }}>{w.blockLabel}<br /><span style={{ fontSize:8, opacity:0.7 }}>{w.focus}</span></button>
            ))}
          </div>

          {/* Banner */}
          <div style={{ padding:"7px 14px", background:"#0d1510", borderBottom:`1px solid ${T.border}`, display:"flex", justifyContent:"space-between", fontSize:10, color:T.accentDim, letterSpacing:"0.12em", textTransform:"uppercase" }}>
            <span>◆ {wk.blockLabel}: {wk.focus}</span>
            <span style={{ color:T.accent }}>{wk.miles}</span>
          </div>

          {/* Thursday interval callout */}
          {(wk.n === 8 || wk.n === 10) && (
            <div style={{ margin:"10px 12px 0", background:"#140f1f", border:`1px solid ${T.purple}40`, borderRadius:8, padding:"10px 14px" }}>
              <div style={{ fontSize:11, fontWeight:700, color:T.purple, marginBottom:3 }}>⚡ Second quality session this week</div>
              <div style={{ fontSize:11, color:T.muted, lineHeight:1.6 }}>Thursday has intervals this week — new in block 2. Two quality sessions per week is how you go from 2:12 to sub-2:00. Manage Thursday effort so Saturday quality doesn't suffer.</div>
            </div>
          )}

          {/* Days */}
          <div style={{ padding:"10px 12px", display:"flex", flexDirection:"column", gap:6 }}>
            {wk.days.map((d, i) => {
              const isOpen = openDay===i;
              return (
                <div key={i} onClick={() => setOpenDay(isOpen?null:i)} style={{ background:T.card, border:`1px solid ${isOpen?d.color+"60":T.border}`, borderRadius:8, overflow:"hidden", cursor:"pointer", transition:"border-color 0.15s" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, padding:"11px 12px" }}>
                    <div style={{ minWidth:36, fontSize:10, fontWeight:700, color:d.color, letterSpacing:"0.06em" }}>{d.day}</div>
                    <div style={{ width:7, height:7, borderRadius:"50%", background:d.color, flexShrink:0 }} />
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:12, fontWeight:600 }}>{d.title}</div>
                      {d.type === "lift+run" && <div style={{ fontSize:9, color:T.muted, marginTop:1 }}>Lift + Run</div>}
                      {d.type === "run" && d.color === T.purple && <div style={{ fontSize:9, color:T.purple, marginTop:1 }}>⚡ Quality Interval</div>}
                    </div>
                    <div style={{ fontSize:9, color:T.muted, transform:isOpen?"rotate(180deg)":"none", transition:"transform 0.2s" }}>▼</div>
                  </div>
                  {isOpen && (
                    <div style={{ borderTop:`1px solid ${T.border}`, padding:"10px 12px 12px", background:T.surface2 }}>
                      {d.sections.map((sec, si) => (
                        <div key={si} style={{ marginBottom:si<d.sections.length-1?12:0 }}>
                          <div style={{ fontSize:10, color:d.color, letterSpacing:"0.1em", textTransform:"uppercase", fontWeight:600, marginBottom:6 }}>{sec.heading}</div>
                          {sec.items.map((item, ii) => (
                            <div key={ii} style={{ display:"flex", gap:6, fontSize:12, color:T.ink, marginBottom:4, lineHeight:1.5 }}>
                              <span style={{ color:d.color, flexShrink:0 }}>›</span><span>{item}</span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div style={{ padding:"8px 14px 14px", display:"flex", gap:14, flexWrap:"wrap" }}>
            {[[T.accent,"Lift + Run"],[T.run,"Run"],[T.purple,"Intervals"],[T.lift,"Lift"],[T.rest,"Rest"]].map(([c,l]) => (
              <div key={l} style={{ display:"flex", alignItems:"center", gap:5, fontSize:10, color:T.muted }}>
                <div style={{ width:7, height:7, borderRadius:"50%", background:c }} />{l}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PROJECTIONS TAB */}
      {tab === "projections" && (
        <div style={{ padding:"12px 12px" }}>
          <div style={{ display:"flex", gap:6, marginBottom:14 }}>
            {[["running","Running"],["gym","Gym"],["looks","Looks"],["body","Body"]].map(([id,label]) => (
              <button key={id} onClick={() => setProjSection(id)} style={{
                flex:1, padding:"8px 4px", background: projSection===id ? T.card : "transparent",
                border:`1px solid ${projSection===id ? T.accent+"60" : T.border}`,
                borderRadius:6, color: projSection===id ? T.accent : T.muted,
                cursor:"pointer", fontSize:10, fontFamily:"inherit",
                fontWeight: projSection===id ? 700 : 400,
              }}>{label}</button>
            ))}
          </div>

          {projSection === "running" && (
            <div>
              <div style={{ fontSize:10, color:T.faint, textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:10 }}>Running performance projections</div>
              {PROJECTIONS.running.map((r, i) => (
                <div key={i} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:8, padding:"12px 14px", marginBottom:8 }}>
                  <div style={{ fontSize:13, fontWeight:700, color:r.color, marginBottom:8 }}>{r.metric}</div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                    {[["Now",r.current,T.muted],["End Block 1",r.endBlock1,T.gold],["End July",r.endJuly,T.accent],["Stretch",r.stretch,r.color]].map(([label,val,c]) => (
                      <div key={label} style={{ background:T.surface2, borderRadius:6, padding:"8px 10px" }}>
                        <div style={{ fontSize:9, color:T.faint, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:3 }}>{label}</div>
                        <div style={{ fontSize:12, fontWeight:600, color:c }}>{val}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div style={{ background:"#0a1a10", border:`1px solid ${T.accent}30`, borderRadius:8, padding:"12px 14px", marginTop:4 }}>
                <div style={{ fontSize:11, fontWeight:700, color:T.accent, marginBottom:5 }}>The big picture</div>
                <div style={{ fontSize:11, color:T.muted, lineHeight:1.7 }}>You started running in February. By end of July — 5 months later — you'll realistically be targeting sub-2:00 half marathons. That's an extraordinary rate of improvement driven by consistency, structure, and the right mileage progression. A fall half marathon race in September/October is a very realistic target.</div>
              </div>
            </div>
          )}

          {projSection === "gym" && (
            <div>
              <div style={{ fontSize:10, color:T.faint, textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:10 }}>Strength projections by end of July</div>
              <div style={{ background:"#0d1218", border:`1px solid ${T.blue}30`, borderRadius:8, padding:"10px 14px", marginBottom:12 }}>
                <div style={{ fontSize:11, color:T.blue, fontWeight:600, marginBottom:4 }}>Note on numbers</div>
                <div style={{ fontSize:11, color:T.muted, lineHeight:1.6 }}>Exact weights depend on your starting point. These are relative gains from wherever you are now after 12 weeks of consistent progressive overload with Upper A and Upper B twice weekly.</div>
              </div>
              {PROJECTIONS.gym.map((g, i) => (
                <div key={i} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:8, padding:"12px 14px", marginBottom:7 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                    <div style={{ fontSize:13, fontWeight:600, color:T.lift }}>{g.lift}</div>
                    <div style={{ fontSize:12, fontWeight:700, color:T.accent }}>{g.endJuly}</div>
                  </div>
                  <div style={{ fontSize:11, color:T.muted, lineHeight:1.6 }}>{g.note}</div>
                </div>
              ))}
            </div>
          )}

          {projSection === "looks" && (
            <div>
              <div style={{ fontSize:10, color:T.faint, textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:10 }}>Physique projections by end of July</div>
              {PROJECTIONS.looks.map((l, i) => (
                <div key={i} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:8, padding:"12px 14px", marginBottom:8 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                    <div style={{ fontSize:13, fontWeight:600, color:T.ink }}>{l.area}</div>
                    <div style={{ fontSize:11, fontWeight:600, color:T.accent, textAlign:"right", maxWidth:"55%" }}>{l.prediction}</div>
                  </div>
                  <div style={{ fontSize:11, color:T.muted, lineHeight:1.65 }}>{l.detail}</div>
                </div>
              ))}
              <div style={{ background:"#0f1a12", border:`1px solid ${T.accent}30`, borderRadius:8, padding:"12px 14px", marginTop:4 }}>
                <div style={{ fontSize:11, fontWeight:700, color:T.accent, marginBottom:5 }}>The honest summary</div>
                <div style={{ fontSize:11, color:T.muted, lineHeight:1.7 }}>You went from 220 to 152.5 by getting lean. What happens over these 12 weeks is different — you're building the athletic shape on top of the lean base. Same weight or a few pounds more, but the distribution shifts. Shoulders wider, arms bigger, back thicker, core visible. The running keeps you lean while the lifting builds the shape. This is the phase most people skip and it's what makes the difference between looking skinny and looking athletic.</div>
              </div>
            </div>
          )}

          {projSection === "body" && (
            <div>
              <div style={{ fontSize:10, color:T.faint, textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:10 }}>Body composition by end of July</div>
              {PROJECTIONS.body.map((b, i) => (
                <div key={i} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:8, padding:"12px 14px", marginBottom:8 }}>
                  <div style={{ fontSize:11, color:T.muted, marginBottom:3 }}>{b.label}</div>
                  <div style={{ fontSize:16, fontWeight:700, color:T.accent, marginBottom:5 }}>{b.value}</div>
                  <div style={{ fontSize:11, color:T.muted, lineHeight:1.6 }}>{b.note}</div>
                </div>
              ))}
              <div style={{ background:"#1a100a", border:`1px solid ${T.lift}30`, borderRadius:8, padding:"12px 14px", marginTop:4 }}>
                <div style={{ fontSize:11, fontWeight:700, color:T.lift, marginBottom:5 }}>On the fat gain concern</div>
                <div style={{ fontSize:11, color:T.muted, lineHeight:1.7 }}>Running 30–36 miles/week burns 2,800–3,500 calories per week from running alone. Eating to your 2,700–2,900 calorie training day target is essentially maintenance at this activity level — not a surplus. The scale might go up 2–4 lbs by July. That will be muscle and glycogen, not fat. You are not in a position to gain meaningful fat at this training volume unless you're eating 3,500+ calories consistently.</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* NOTES TAB */}
      {tab === "notes" && (
        <div style={{ padding:"12px 12px" }}>
          <div style={{ background:T.card, border:`1px solid ${T.accent}40`, borderRadius:8, padding:"12px 14px", marginBottom:14 }}>
            <div style={{ fontSize:11, fontWeight:700, color:T.accent, marginBottom:5 }}>What changed from Block 1 → Block 2</div>
            <div style={{ fontSize:11, color:T.muted, lineHeight:1.7 }}>Block 1 built the foundation. Block 2 builds the race fitness. The lifting stays the same — what changes is the running volume, long run distance, and the addition of a second weekly quality session. These three changes are what take you from a 2:12 half marathoner to a sub-2:00 one.</div>
          </div>
          {NOTES.map((n, i) => (
            <div key={i} style={{ background:T.card, border:`1px solid ${n.color}40`, borderRadius:8, padding:"12px 14px", marginBottom:8 }}>
              <div style={{ fontSize:12, fontWeight:700, color:n.color, marginBottom:5 }}>{n.title}</div>
              <div style={{ fontSize:11, color:T.muted, lineHeight:1.7 }}>{n.body}</div>
            </div>
          ))}
          <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:8, padding:"12px 14px", marginTop:8 }}>
            <div style={{ fontSize:11, fontWeight:700, color:T.ink, marginBottom:8 }}>Block 2 mileage progression</div>
            {[["Wk 7","~28 mi","Re-entry — long run 13 mi"],["Wk 8","~32 mi","Build — long run 14 mi + intervals"],["Wk 9","~26 mi","Cutback — long run 12 mi"],["Wk 10","~36 mi","Peak — long run 15 mi + intervals"],["Wk 11","~32 mi","Sharpen — HM time trial"],["Wk 12","~18 mi","Deload"]].map(([wk,mi,note]) => (
              <div key={wk} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:7 }}>
                <div style={{ minWidth:38, fontSize:10, fontWeight:700, color:T.accent }}>{wk}</div>
                <div style={{ minWidth:44, fontSize:11, fontWeight:600, color:T.run }}>{mi}</div>
                <div style={{ fontSize:11, color:T.muted }}>{note}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
