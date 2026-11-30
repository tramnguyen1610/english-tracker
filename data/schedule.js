// Tự sinh bằng tools/build-schedule.js. Chỉ số ngày: 0 = Thứ 2 ... 6 = Chủ nhật.
window.SCHEDULE = {
 "days": [
  "Thứ 2",
  "Thứ 3",
  "Thứ 4",
  "Thứ 5",
  "Thứ 6",
  "Thứ 7",
  "Chủ nhật"
 ],
 "from": "2026-11-30",
 "slots": [
  [
   {
    "start": "05:00",
    "end": "06:00",
    "startMin": 300,
    "endMin": 360,
    "type": "study",
    "skill": "Nghe",
    "app": "OpenTOEIC",
    "desc": "Nghe chép Part 1 (tả tranh): chép từng câu, đối chiếu và ghi từ nghe sai.",
    "link": "https://opentoeic.com/listening",
    "claude": false,
    "optional": true
   },
   {
    "start": "21:00",
    "end": "22:00",
    "startMin": 1260,
    "endMin": 1320,
    "type": "study",
    "skill": "Nghe",
    "app": "Pencil Test",
    "desc": "Part 3: 6 đoạn hội thoại (18 câu). Đọc lướt câu hỏi trước khi nghe, xem giải thích câu sai.",
    "link": "https://penciltest.ai/practice/part",
    "claude": false
   },
   {
    "start": "22:00",
    "end": "23:00",
    "startMin": 1320,
    "endMin": 1380,
    "type": "study",
    "skill": "Đọc",
    "app": "OpenTOEIC",
    "desc": "Part 5: 30 câu trong 10 phút, rồi chữa kỹ từng câu sai (từ loại, thì, giới từ).",
    "link": "https://opentoeic.com/reading",
    "claude": false
   },
   {
    "start": "23:00",
    "end": "24:00",
    "startMin": 1380,
    "endMin": 1440,
    "type": "study",
    "skill": "Ôn lỗi",
    "app": "Pencil Test",
    "desc": "Làm lại các câu sai trong ngày, sau đó ôn sổ từ đến hạn.",
    "link": "https://penciltest.ai/practice/mistake-book",
    "claude": false,
    "vocab": true
   }
  ],
  [
   {
    "start": "05:00",
    "end": "06:00",
    "startMin": 300,
    "endMin": 360,
    "type": "study",
    "skill": "Nghe",
    "app": "Pencil Test",
    "desc": "Part 2 (hỏi đáp): làm 25 câu, ghi lại dạng câu hỏi hay sai.",
    "link": "https://penciltest.ai/practice/part",
    "claude": false,
    "optional": true
   },
   {
    "start": "21:00",
    "end": "22:00",
    "startMin": 1260,
    "endMin": 1320,
    "type": "study",
    "skill": "Nghe",
    "app": "Pencil Test",
    "desc": "Part 4: 5 bài nói (15 câu). Gạch từ khóa trong câu hỏi trước khi nghe.",
    "link": "https://penciltest.ai/practice/part",
    "claude": false
   },
   {
    "start": "22:00",
    "end": "23:00",
    "startMin": 1320,
    "endMin": 1380,
    "type": "study",
    "skill": "Đọc",
    "app": "OpenTOEIC",
    "desc": "Part 6: 4 đoạn văn (16 câu), chú ý câu chọn câu hợp ngữ cảnh.",
    "link": "https://opentoeic.com/reading",
    "claude": false
   },
   {
    "start": "23:00",
    "end": "24:00",
    "startMin": 1380,
    "endMin": 1440,
    "type": "study",
    "skill": "Đọc",
    "app": "OpenTOEIC",
    "desc": "Part 7 đoạn đơn: 3 bài, đọc câu hỏi trước rồi dò thông tin. Cuối giờ ôn sổ từ.",
    "link": "https://opentoeic.com/reading",
    "claude": false,
    "vocab": true
   }
  ],
  [
   {
    "start": "05:00",
    "end": "06:00",
    "startMin": 300,
    "endMin": 360,
    "type": "study",
    "skill": "Nghe",
    "app": "OpenTOEIC",
    "desc": "Nghe chép Part 3: 1 đoạn hội thoại, nghe lại tới khi chép đủ.",
    "link": "https://opentoeic.com/listening",
    "claude": false,
    "optional": true
   },
   {
    "start": "21:00",
    "end": "22:00",
    "startMin": 1260,
    "endMin": 1320,
    "type": "study",
    "skill": "Nghe",
    "app": "Pencil Test",
    "desc": "Part 1 + Part 2: 6 tranh và 25 câu hỏi đáp, ghi lại bẫy đồng âm.",
    "link": "https://penciltest.ai/practice/part",
    "claude": false
   },
   {
    "start": "22:00",
    "end": "23:00",
    "startMin": 1320,
    "endMin": 1380,
    "type": "study",
    "skill": "Đọc",
    "app": "OpenTOEIC",
    "desc": "Part 7 đoạn kép / ba đoạn: 2 bộ, tìm thông tin nối giữa các đoạn.",
    "link": "https://opentoeic.com/reading",
    "claude": false
   },
   {
    "start": "23:00",
    "end": "24:00",
    "startMin": 1380,
    "endMin": 1440,
    "type": "study",
    "skill": "Ôn lỗi",
    "app": "Pencil Test",
    "desc": "Làm lại các câu sai trong ngày, sau đó ôn sổ từ đến hạn.",
    "link": "https://penciltest.ai/practice/mistake-book",
    "claude": false,
    "vocab": true
   }
  ],
  [
   {
    "start": "05:00",
    "end": "06:00",
    "startMin": 300,
    "endMin": 360,
    "type": "study",
    "skill": "Nghe",
    "app": "Pencil Test",
    "desc": "Part 4 (bài nói ngắn): làm 3 bài, đọc câu hỏi trước khi nghe.",
    "link": "https://penciltest.ai/practice/part",
    "claude": false,
    "optional": true
   },
   {
    "start": "21:00",
    "end": "22:00",
    "startMin": 1260,
    "endMin": 1320,
    "type": "study",
    "skill": "Nghe",
    "app": "Pencil Test",
    "desc": "Part 3: 6 đoạn hội thoại, chú ý câu hỏi về biểu đồ / hình kèm theo.",
    "link": "https://penciltest.ai/practice/part",
    "claude": false
   },
   {
    "start": "22:00",
    "end": "23:00",
    "startMin": 1320,
    "endMin": 1380,
    "type": "study",
    "skill": "Đọc",
    "app": "OpenTOEIC",
    "desc": "Part 5 bấm giờ: 30 câu trong 9 phút, chữa câu sai và chép từ mới.",
    "link": "https://opentoeic.com/reading",
    "claude": false
   },
   {
    "start": "23:00",
    "end": "24:00",
    "startMin": 1380,
    "endMin": 1440,
    "type": "study",
    "skill": "Đọc",
    "app": "OpenTOEIC",
    "desc": "Part 6: 4 đoạn văn bấm giờ 8 phút. Cuối giờ ôn sổ từ.",
    "link": "https://opentoeic.com/reading",
    "claude": false,
    "vocab": true
   }
  ],
  [
   {
    "start": "05:00",
    "end": "06:00",
    "startMin": 300,
    "endMin": 360,
    "type": "study",
    "skill": "Nghe",
    "app": "Pencil Test",
    "desc": "Part 2: 25 câu, chú ý câu trả lời gián tiếp, không trả lời thẳng.",
    "link": "https://penciltest.ai/practice/part",
    "claude": false,
    "optional": true
   },
   {
    "start": "21:00",
    "end": "22:00",
    "startMin": 1260,
    "endMin": 1320,
    "type": "study",
    "skill": "Nghe",
    "app": "Pencil Test",
    "desc": "Part 4: 5 bài nói, chú ý câu hỏi ý định người nói (“Why does the speaker say…”).",
    "link": "https://penciltest.ai/practice/part",
    "claude": false
   },
   {
    "start": "22:00",
    "end": "23:00",
    "startMin": 1320,
    "endMin": 1380,
    "type": "study",
    "skill": "Đọc",
    "app": "OpenTOEIC",
    "desc": "Part 7: 1 bộ đoạn đơn + 1 bộ đoạn kép, bấm giờ 1 phút / câu.",
    "link": "https://opentoeic.com/reading",
    "claude": false
   },
   {
    "start": "23:00",
    "end": "24:00",
    "startMin": 1380,
    "endMin": 1440,
    "type": "study",
    "skill": "Ôn lỗi",
    "app": "Pencil Test",
    "desc": "Ôn lỗi cả tuần: làm lại câu sai Nghe và Đọc, ôn sổ từ.",
    "link": "https://penciltest.ai/practice/mistake-book",
    "claude": false,
    "vocab": true
   }
  ],
  [
   {
    "start": "05:00",
    "end": "06:00",
    "startMin": 300,
    "endMin": 360,
    "type": "study",
    "skill": "Nghe",
    "app": "OpenTOEIC",
    "desc": "Nghe chép Part 4: 1 bài nói, đối chiếu và ghi từ nghe sai.",
    "link": "https://opentoeic.com/listening",
    "claude": false,
    "optional": true
   },
   {
    "start": "10:30",
    "end": "11:30",
    "startMin": 630,
    "endMin": 690,
    "type": "study",
    "skill": "Đọc",
    "app": "OpenTOEIC",
    "desc": "Part 7 bấm giờ: 2 bộ ba đoạn, tập đọc nhanh để kịp giờ khi thi thật.",
    "link": "https://opentoeic.com/reading",
    "claude": false
   },
   {
    "start": "21:00",
    "end": "23:00",
    "startMin": 1260,
    "endMin": 1380,
    "type": "study",
    "skill": "Thi thử",
    "app": "Pencil Test",
    "desc": "Thi thử full đề TOEIC: Listening 45 phút + Reading 75 phút, không dừng giữa chừng.",
    "link": "https://penciltest.ai/exam/listening-reading",
    "claude": false,
    "min": 120
   },
   {
    "start": "23:00",
    "end": "24:00",
    "startMin": 1380,
    "endMin": 1440,
    "type": "study",
    "skill": "Ôn lỗi",
    "app": "Pencil Test",
    "desc": "Chấm điểm, ghi điểm Nghe / Đọc vào ô Kết quả, đánh dấu câu sai để chữa ngày mai.",
    "link": "https://penciltest.ai/practice/mistake-book",
    "claude": false,
    "vocab": true
   }
  ],
  [
   {
    "start": "05:00",
    "end": "06:00",
    "startMin": 300,
    "endMin": 360,
    "type": "study",
    "skill": "Nghe",
    "app": "OpenTOEIC",
    "desc": "Nghe lại các đoạn đã chép trong tuần, vừa nghe vừa nhìn transcript.",
    "link": "https://opentoeic.com/listening",
    "claude": false,
    "optional": true
   },
   {
    "start": "10:30",
    "end": "11:30",
    "startMin": 630,
    "endMin": 690,
    "type": "study",
    "skill": "Đọc",
    "app": "Pencil Test",
    "desc": "Chữa phần Reading đề hôm qua: đọc giải thích từng câu sai, chép từ mới.",
    "link": "https://penciltest.ai/practice/mistake-book",
    "claude": false
   },
   {
    "start": "21:00",
    "end": "22:00",
    "startMin": 1260,
    "endMin": 1320,
    "type": "study",
    "skill": "Nghe",
    "app": "Pencil Test",
    "desc": "Chữa phần Listening đề hôm qua: nghe lại câu sai, nhìn transcript.",
    "link": "https://penciltest.ai/practice/mistake-book",
    "claude": false
   },
   {
    "start": "22:00",
    "end": "23:00",
    "startMin": 1320,
    "endMin": 1380,
    "type": "study",
    "skill": "Đọc",
    "app": "OpenTOEIC",
    "desc": "Part 5 + Part 6: luyện lại các chủ điểm ngữ pháp sai nhiều trong đề.",
    "link": "https://opentoeic.com/reading",
    "claude": false
   },
   {
    "start": "23:00",
    "end": "24:00",
    "startMin": 1380,
    "endMin": 1440,
    "type": "study",
    "skill": "Ôn lỗi",
    "app": "Pencil Test",
    "desc": "Tổng kết tuần: xem lại sổ lỗi sai, ôn sổ từ, ghi mục tiêu tuần sau.",
    "link": "https://penciltest.ai/practice/mistake-book",
    "claude": false,
    "vocab": true
   }
  ]
 ]
};
