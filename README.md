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

### Past Ministry questions (physics only so far)

Added in December 2026, after the first version. Under each physics lesson's exercises task, the app shows a "past Ministry questions (2019–2025)" box with the **page range** of that lesson's questions and answers, and links to the source file. The source is a public compilation of Tawjihi scientific-stream physics questions sorted by chapter, shared in the Google Drive folder "تصنيف 2025 الفرع العلمي" (link in the app; the folder is not owned by me). I store only page ranges and links, not the question text. Year, session and question number are printed next to each question in the PDF. Page numbers are the printed ones and may differ by one page from a PDF viewer's counter. The PDF has "answers", not necessarily full worked solutions. Other subjects show "no questions added for this lesson yet". Mathematics was not available in the folder I was given.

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
