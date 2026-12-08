# Khotwa (خُطوة) – a study planner for Tawjihi students

**Live demo:** https://baraa-nazzal.github.io/khotwa/  (Arabic, works on a phone or a computer, no account)

Khotwa means "step". I built it to organise my own studying for the Tawjihi exams in Palestine. It is a single HTML file that keeps everything on the device.

> Status: personal project, still changing. I built it with the help of AI tools. The data in the screenshots is the app's starting data, not real student records.

## Why I built it

My subjects kept piling up and my marks were slipping, because I had no single place that showed what I had finished and what was left. I wanted a plan that follows the Ministry textbooks and tells me what to study today.

## How a student uses it for planning

1. Open the **Curriculum** tab: lessons are grouped by subject, unit and source (textbook lesson, exercises, chapter and unit questions, handouts, revision). Each lesson has an estimated time and a "done" button. What is not finished carries over.
2. Add exams with their dates on the **Exams** tab.
3. On the **Today** tab press **أنشئ خطتي**. The app builds a plan for the day from the unfinished lessons, around the school timetable, and rebuilds it when the day changes.
4. Press **ابدأ** on a lesson to run the study timer, then mark progress, record marks and note weak points.

## Features I checked by using them

- Daily plan generated from the lessons that are not done yet
- Curriculum and backlog by subject, unit and source
- Study timer (from a lesson, or a free 60, 90 or 120 minute session)
- Exam dates per subject (they survive a page reload)
- Progress, marks and weak points, school timetable
- Prayer times shown in the plan (editable by hand)
- Laws and rules reference, supplications, dark and light themes, several local student profiles

## What works offline and what needs internet

- **Works without internet:** everything above, once the page is open, including the plan, the curriculum, the timer, exams and saving. The simplest way to use it offline is to download `index.html` and open it in Chrome or Safari.
- **Needs internet:** opening the live demo for the first time, and downloading a month of Jenin prayer times from the free Aladhan service (the only network request the app makes). Without internet it uses the prayer times saved in the app.
- The live demo is a normal web page with no offline cache, so reloading it with no connection may fail. The downloaded file does not have that problem.

## Curriculum content and sources

The app contains **textbook indexes (lists of units, lessons and page numbers)**. It does **not** contain the text of Ministry exam questions or their solutions, and it does not contain the textbooks themselves. Its "تصنيفي / وزاري شامل" task is a time slot reminding the student to practise past exam questions from their own material; it is not a built-in exam.

- Most subjects were entered earlier from the index pages of my textbooks.
- **Arabic** was added in December 2026, after the first version, from the official Ministry of Education package "الرزمة التعليمية 2024 – اللغة العربية – المسار الأكاديمي": https://moe.edu.ps/m/4063. The title of unit 2 could not be read reliably from that source, so it is marked "check the book" in the app.
- Not yet cross-checked against the Ministry's 2024 packages: the other subjects and the English unit list. Term split and deleted content are not confirmed.

### Past Ministry questions (physics, chemistry, biology)

Added in December 2026, after the first version. Under each exercises task of physics, chemistry and biology lessons, the app shows a "past Ministry questions (2019–2025)" box with the **page range** of that lesson's questions and answers, and links to the source file. The source is a public compilation of Tawjihi scientific-stream physics questions sorted by chapter, shared in the Google Drive folder "تصنيف 2025 الفرع العلمي" (link in the app; the folder is not owned by me). I store only page ranges and links, not the question text. Year, session and question number are printed next to each question in the PDF. Page numbers are the printed ones and may differ by one page from a PDF viewer's counter. The PDF has "answers", not necessarily full worked solutions. Chemistry shows the page range of the lesson's whole unit (the file is sorted by unit), and biology's microorganisms unit and genetics unit are shared by several lessons; each has a link to its separate answers file. For mathematics, only Unit 1 (differentiation) is linked, to a teacher's 2025 scientific-stream workbook of Ministry questions by year and its separate solutions file (a different shared folder); Unit 3 (matrices) is linked to the 2026–27 edition of the same teachers' workbook (2019–2026 Ministry questions with answers); the other math units show "no questions added". Other subjects (Arabic, Islamic education, technology) and a few unmatched lessons show "no questions added for this lesson yet". 

### Ministry exam questions shown inside the lessons (physics)

Under each physics lesson, a section **"أسئلة وزارية على هذا الدرس"** shows the full question text, its options and figure, so a student can practise inside the app. Under each question the app prints the exam, year, session, date and item number as printed on the paper, plus a link to the paper (documentation only). Figures are crops from the paper itself.

- Source paper: Palestinian Ministry of Education & Higher Education, General Secondary Certificate (Tawjihi), Physics, scientific stream, **first session 2025, 26/06/2025**. Header and content were checked against the PDF. The copy I used is hosted on a third-party educational site, so it is not an official Ministry download.
- 30 items from this one paper are entered. Items per lesson: momentum and impulse 5, collisions 4, rotational motion 4, electric current and resistance 3, DC circuits 6, magnetic field 3, magnetic force 4, electromagnetic induction 5. An item that covers several lessons is stored once and listed under each, so lesson counts add up to more than 30. Which lesson an item belongs to is my own classification.
- Not entered: Q1(b)'s part about electromotive force is listed only under momentum and rotation (the item is one question). Nothing else from this paper is left out.
- Each question has a **"إظهار الحل"** button. The final answers shown match a published handwritten solution by a physics teacher (Ms. Reema Al-Ghurabeh, MSc physics), which is not an official Ministry answer key; the app says so under every solution. I checked each answer by recomputing it. The step-by-step text under **"شرح خطوة"** is my own working, not copied from that solution, and the handwritten pages are not published in this repository.
- Only this one paper is entered so far. Other physics papers and all other subjects show "no Ministry questions added yet" until a verified source is added.

## What I built myself, and what AI helped with

I decided what the app should do, entered the subjects and indexes, and tested it by using it. AI tools helped me write the code. I can explain how the plan, the lessons and the saving work, but I did not write every line by hand.

## Screenshots

![Today: a study plan for the day](screenshots/01-today-plan.png)

*Today: the generated plan with the timer and reminders.*

![Curriculum: lessons by subject and source](screenshots/02-curriculum.png)

*Curriculum: lessons by subject and source, with expected time.*

## Run it yourself

Download `index.html` and open it in a browser, or use the live demo above.

## Data and limits

- Data is saved in your browser on that device only. Clearing site data deletes it.
- Arabic interface only. Tested by me on phone-sized and desktop screens in Chrome. Not tested on many devices.


### Page "أسئلة وزارية للدروس" (Ministry questions for lessons)
A separate page in the app lets the student pick subject → unit → lesson and see the question cards for that lesson (same data as inside the lessons). Each card shows the question, options, figure, a "show solution" button that opens inside the card, and the exam year, session and question number.

### Ministry exam bank (scientific stream) — status
Questions are transcribed from the Ministry papers collected in the project's source PDF (kept outside the repo). Each card shows the exam year, session, date, question number and the source page. Solutions are shown only where a published solution exists, and each card says whether it is a published teacher's solution (not the official key) or Khotwa's own recomputation. Where the published solution disagrees with the question text or the figure, the card says so.

Entered so far: Physics 2021 to 2026, Chemistry 2024 to 2026, and Islamic Education 2025 (multiple-choice questions only). Session 1 each. Other subjects and years are not entered yet.
