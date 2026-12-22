/* Program Rep. Yang ada di kode ini hanya PROGRAM CONTOH.
   Program pribadi tidak pernah ditulis di sini: diimpor lewat Profile → Restore dan disimpan di perangkat (rep.v1 → program). */
(function () {
'use strict';
const pad = n => String(n).padStart(2, '0');
const ds = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const SAMPLE = {
  v: 1, sample: true, startWeight: null, goal: '', goalMid: null, perWeek: 3,
  when: { d: 'Any time today' }, short: {},
  sessions: {
    A: { name: 'Full Body A', focus: 'Push, squat <i>& core.</i>', mins: '25–30', ex: [
      { n: 'Bodyweight squat', reps: '10–15', sets: 3, rest: 60, work: 40, hint: 'Sit back, chest up, heels on the floor' },
      { n: 'Knee push-up', reps: '8–12', sets: 3, rest: 60, work: 40, hint: 'Straight line from knees to shoulders' },
      { n: 'Glute bridge', reps: '12–15', sets: 3, rest: 45, work: 40, hint: 'Squeeze at the top for one second' },
      { n: 'Plank', reps: '20–30 s', sets: 2, rest: 30, work: 30, hint: 'Do not let your hips sag' }
    ] },
    B: { name: 'Full Body B', focus: 'Legs, back <i>& balance.</i>', mins: '25–30', ex: [
      { n: 'Reverse lunge', reps: '8 per leg', sets: 3, rest: 60, work: 60, hint: 'Step back softly · switch legs halfway' },
      { n: 'Superman hold', reps: '10–12', sets: 3, rest: 45, work: 40, hint: 'Lift arms and legs together, look down' },
      { n: 'Wall push-up', reps: '12–15', sets: 3, rest: 45, work: 40, hint: 'Hands at chest height, body straight' },
      { n: 'Bird dog', reps: '8 per side', sets: 2, rest: 30, work: 40, hint: 'Opposite arm and leg, move slowly' }
    ] }
  },
  dayplan: { 1: 'A', 2: 'rest', 3: 'B', 4: 'rest', 5: 'A', 6: 'active', 0: 'rest' },
  restday: {
    active: { name: 'Active rest', title: 'Active <i>rest</i>', det: 'An easy walk or a stretch', text: 'Take an easy walk or stretch for a while.' },
    rest: { name: 'Rest', title: '<i>Rest</i> day', det: 'Or move a missed session here', text: 'Recover. If you missed a session this week, move it here.' }
  },
  focus: {
    1: ['Week 1 · Adapt', 'Learn the moves, 2 sets each.'],
    2: ['Week 2 · Full volume', 'Full sets, same reps as week 1.'],
    3: ['Week 3 · Slower', 'Slow the way down for more control.'],
    4: ['Week 4 · Push', 'Add 1 set to the first two exercises of each session.']
  },
  ready: ['10 full push-ups in a row', '20 squats in a row', '3 sessions a week, 4 weeks running'],
  pace: '', info: 'This is a sample program. Weigh in at the same time of day so check-ins are comparable.',
  schedText: 'The three sample workouts as repeating tasks',
  sched: [
    { title: 'Full Body A · Rep', time: '18:00', repeat: 'weekly', dow: 1, s: 'A' },
    { title: 'Full Body B · Rep', time: '18:00', repeat: 'weekly', dow: 3, s: 'B' },
    { title: 'Full Body A (2) · Rep', time: '18:00', repeat: 'weekly', dow: 5, s: 'A' }
  ]
};
const valid = p => !!(p && /^\d{4}-\d\d-\d\d$/.test(p.start) && /^\d{4}-\d\d-\d\d$/.test(p.end) && p.sessions && p.dayplan && p.restday && p.focus && Array.isArray(p.ready) && Array.isArray(p.sched)
  && Object.keys(p.sessions).length && Object.keys(p.sessions).every(k => /^[A-Z]$/.test(k) && Array.isArray(p.sessions[k].ex))
  && [0, 1, 2, 3, 4, 5, 6].every(n => p.sessions[p.dayplan[n]] || p.restday[p.dayplan[n]]) && [1, 2, 3, 4].every(n => Array.isArray(p.focus[n])));
// teks dari file impor: hanya <i> yang boleh lolos sebagai HTML
const clean = p => JSON.parse(JSON.stringify(p), (k, v) => typeof v === 'string' ? v.replace(/<(?!\/?i>)/g, '') : v);
/* program aktif untuk data rep.v1: milik sendiri bila sudah diimpor, selain itu contoh (mulai Senin minggu pertama dipakai) */
function repProgram(d) {
  if (d && valid(d.program)) return d.program;
  const n = new Date(); n.setDate(n.getDate() - (n.getDay() + 6) % 7);
  const start = (d && d.sampleStart) || ds(n), e = new Date(+start.slice(0, 4), +start.slice(5, 7) - 1, +start.slice(8, 10) + 27);
  return Object.assign({}, SAMPLE, { start, end: ds(e) });
}
window.REP_PROGRAM = { of: repProgram, valid, clean };
})();
