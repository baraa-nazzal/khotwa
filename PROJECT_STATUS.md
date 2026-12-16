# Project status

Last updated: 16 December 2026

## What exists now

- Daily study planner built from textbook indexes (unchanged).
- Question bank by lesson: 500 cards, 490 with solutions, 8 subjects (see README for the table).
- **New in v5, phase 1** (added by Baraa with AI help, tested in headless Chromium at 390 px):
  - Mistake notebook (دفتر أخطائي). After solving a question the student marks it "solved right" or "got it wrong". Wrong questions come back after 1, 2, 4, 7 and 14 days (Leitner boxes). A question answered right after reaching the last box counts as mastered. The student rates themselves, because most questions are written answers that the app cannot grade.
  - Mock exam (امتحان تجريبي) from ministry questions. Chemistry, biology, Islamic education, Arabic, technology: four-option multiple choice, the student circles an answer. Physics and math: mixed exam, about 70% multiple choice and 30% written; written questions are solved on paper, then the ministry or published solution is shown and the student rates themselves. The student can pick one lesson and get an exam from that lesson only (lesson list comes from the lesson links on the questions; small lessons give shorter exams). Timer: 1 minute per multiple-choice question and 6 minutes per written question, automatic submit at zero, can be turned off. Wrong answers go to the mistake notebook. The score is for that exam only, not a prediction of the Tawjihi mark.
  - Weak lessons: the five lessons with the most recorded mistakes. This is a count, not a prediction.
  - Offline use: web app manifest, service worker, icons. After one visit with internet the page and the question images are cached. Progress is saved in the browser as before.

## Tests run on 16 December 2026

- Mock exam: multiple-choice runs, physics and math mixed runs (7 multiple choice + 3 written), scoring, self-rating, notebook update, timer countdown and automatic submit, lesson filter (physics, chemistry): passed.
- Notebook: mark wrong, mark right, due date, review list, mastery after five right answers: passed.
- Offline: service worker installed, 118 files cached, page reload with the network off, 33 question cards and their images shown, notebook data kept: passed.
- No JavaScript errors. Console errors seen were only the blocked prayer-times request and the offline requests.

## Not tested

- Real iPhone (Safari) install and offline use.
- Cross-browser beyond Chromium.
- English interface for the new notebook page (the new text is Arabic only).
- The live GitHub Pages site after this change (not deployed yet at the time of writing).

## Known limits

- All data stays on one device. There are no accounts, no server and no analytics.
- Prayer times and links to external PDFs need internet.
- Teacher-written solutions are study aids, not official answer keys.
