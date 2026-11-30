// Sinh data/schedule.js từ lịch TOEIC Nghe + Đọc khai báo bên dưới.
// Chạy: node tools/build-schedule.js
//
// Giờ học: tối 21:00 - 24:00 mỗi ngày, sáng 05:00 - 06:00 luyện nghe nếu dậy được,
// thứ 7 và chủ nhật thêm 10:30 - 11:30 luyện đọc.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];

const L = {
  otListen: 'https://opentoeic.com/listening',
  otRead: 'https://opentoeic.com/reading',
  pcPart: 'https://penciltest.ai/practice/part',
  pcMistake: 'https://penciltest.ai/practice/mistake-book',
  pcExam: 'https://penciltest.ai/exam/listening-reading'
};
const APP = { [L.otListen]: 'OpenTOEIC', [L.otRead]: 'OpenTOEIC', [L.pcPart]: 'Pencil Test', [L.pcMistake]: 'Pencil Test', [L.pcExam]: 'Pencil Test' };

// [giờ, kỹ năng, link, mô tả, thêm]
const MORNING = [
  ['Nghe', L.otListen, 'Nghe chép Part 1 (tả tranh): chép từng câu, đối chiếu và ghi từ nghe sai.'],
  ['Nghe', L.pcPart, 'Part 2 (hỏi đáp): làm 25 câu, ghi lại dạng câu hỏi hay sai.'],
  ['Nghe', L.otListen, 'Nghe chép Part 3: 1 đoạn hội thoại, nghe lại tới khi chép đủ.'],
  ['Nghe', L.pcPart, 'Part 4 (bài nói ngắn): làm 3 bài, đọc câu hỏi trước khi nghe.'],
  ['Nghe', L.pcPart, 'Part 2: 25 câu, chú ý câu trả lời gián tiếp, không trả lời thẳng.'],
  ['Nghe', L.otListen, 'Nghe chép Part 4: 1 bài nói, đối chiếu và ghi từ nghe sai.'],
  ['Nghe', L.otListen, 'Nghe lại các đoạn đã chép trong tuần, vừa nghe vừa nhìn transcript.']
];

const NIGHT = [
  [ // Thứ 2
    ['21:00', '22:00', 'Nghe', L.pcPart, 'Part 3: 6 đoạn hội thoại (18 câu). Đọc lướt câu hỏi trước khi nghe, xem giải thích câu sai.'],
    ['22:00', '23:00', 'Đọc', L.otRead, 'Part 5: 30 câu trong 10 phút, rồi chữa kỹ từng câu sai (từ loại, thì, giới từ).'],
    ['23:00', '24:00', 'Ôn lỗi', L.pcMistake, 'Làm lại các câu sai trong ngày, sau đó ôn sổ từ đến hạn.', { vocab: true }]
  ],
  [ // Thứ 3
    ['21:00', '22:00', 'Nghe', L.pcPart, 'Part 4: 5 bài nói (15 câu). Gạch từ khóa trong câu hỏi trước khi nghe.'],
    ['22:00', '23:00', 'Đọc', L.otRead, 'Part 6: 4 đoạn văn (16 câu), chú ý câu chọn câu hợp ngữ cảnh.'],
    ['23:00', '24:00', 'Đọc', L.otRead, 'Part 7 đoạn đơn: 3 bài, đọc câu hỏi trước rồi dò thông tin. Cuối giờ ôn sổ từ.', { vocab: true }]
  ],
  [ // Thứ 4
    ['21:00', '22:00', 'Nghe', L.pcPart, 'Part 1 + Part 2: 6 tranh và 25 câu hỏi đáp, ghi lại bẫy đồng âm.'],
    ['22:00', '23:00', 'Đọc', L.otRead, 'Part 7 đoạn kép / ba đoạn: 2 bộ, tìm thông tin nối giữa các đoạn.'],
    ['23:00', '24:00', 'Ôn lỗi', L.pcMistake, 'Làm lại các câu sai trong ngày, sau đó ôn sổ từ đến hạn.', { vocab: true }]
  ],
  [ // Thứ 5
    ['21:00', '22:00', 'Nghe', L.pcPart, 'Part 3: 6 đoạn hội thoại, chú ý câu hỏi về biểu đồ / hình kèm theo.'],
    ['22:00', '23:00', 'Đọc', L.otRead, 'Part 5 bấm giờ: 30 câu trong 9 phút, chữa câu sai và chép từ mới.'],
    ['23:00', '24:00', 'Đọc', L.otRead, 'Part 6: 4 đoạn văn bấm giờ 8 phút. Cuối giờ ôn sổ từ.', { vocab: true }]
  ],
  [ // Thứ 6
    ['21:00', '22:00', 'Nghe', L.pcPart, 'Part 4: 5 bài nói, chú ý câu hỏi ý định người nói (“Why does the speaker say…”).'],
    ['22:00', '23:00', 'Đọc', L.otRead, 'Part 7: 1 bộ đoạn đơn + 1 bộ đoạn kép, bấm giờ 1 phút / câu.'],
    ['23:00', '24:00', 'Ôn lỗi', L.pcMistake, 'Ôn lỗi cả tuần: làm lại câu sai Nghe và Đọc, ôn sổ từ.', { vocab: true }]
  ],
  [ // Thứ 7
    ['10:30', '11:30', 'Đọc', L.otRead, 'Part 7 bấm giờ: 2 bộ ba đoạn, tập đọc nhanh để kịp giờ khi thi thật.'],
    ['21:00', '23:00', 'Thi thử', L.pcExam, 'Thi thử full đề TOEIC: Listening 45 phút + Reading 75 phút, không dừng giữa chừng.', { min: 120 }],
    ['23:00', '24:00', 'Ôn lỗi', L.pcMistake, 'Chấm điểm, ghi điểm Nghe / Đọc vào ô Kết quả, đánh dấu câu sai để chữa ngày mai.', { vocab: true }]
  ],
  [ // Chủ nhật
    ['10:30', '11:30', 'Đọc', L.pcMistake, 'Chữa phần Reading đề hôm qua: đọc giải thích từng câu sai, chép từ mới.'],
    ['21:00', '22:00', 'Nghe', L.pcMistake, 'Chữa phần Listening đề hôm qua: nghe lại câu sai, nhìn transcript.'],
    ['22:00', '23:00', 'Đọc', L.otRead, 'Part 5 + Part 6: luyện lại các chủ điểm ngữ pháp sai nhiều trong đề.'],
    ['23:00', '24:00', 'Ôn lỗi', L.pcMistake, 'Tổng kết tuần: xem lại sổ lỗi sai, ôn sổ từ, ghi mục tiêu tuần sau.', { vocab: true }]
  ]
];

const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
function slot(start, end, skill, link, desc, extra = {}) {
  const s = { start, end, startMin: toMin(start), endMin: toMin(end), type: 'study', skill, app: APP[link], desc, link, claude: false };
  return Object.assign(s, extra);
}

const slots = DAYS.map((_, di) => {
  const [mSkill, mLink, mDesc] = MORNING[di];
  const day = [slot('05:00', '06:00', mSkill, mLink, mDesc, { optional: true })];
  for (const s of NIGHT[di]) day.push(slot(...s));
  return day.sort((a, b) => a.startMin - b.startMin);
});

const out = '// Tự sinh bằng tools/build-schedule.js. Chỉ số ngày: 0 = Thứ 2 ... 6 = Chủ nhật.\n' +
  'window.SCHEDULE = ' + JSON.stringify({ days: DAYS, from: '2026-11-30', slots }, null, 1) + ';\n';
fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'data', 'schedule.js'), out);

for (let di = 0; di < 7; di++) {
  console.log('== ' + DAYS[di]);
  for (const s of slots[di]) console.log(`${s.start}-${s.end} ${s.skill.padEnd(8)} ${s.app.padEnd(12)} ${s.optional ? '(nếu được) ' : ''}${s.link}`);
}
