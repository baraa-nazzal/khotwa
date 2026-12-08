# Khotwa (خُطوة) – a study planner for Tawjihi students

Khotwa means "step". It is a small Arabic web app I built to organise my own studying for the Tawjihi exams in Palestine. It is a single HTML file that runs in the browser, keeps everything on the device, and needs no account.

> **Status:** personal project, still changing. I built it with the help of AI tools. The data in the screenshots is the app's starting data, not real student records.

## Why I built it

My subjects kept piling up and my marks were slipping, because I did not have one clear place that showed what I had finished and what was left. I wanted a plan that follows the Ministry textbooks and tells me what to study today.

## What it does

- **Daily plan:** builds a study plan for the day from the lessons that are not done yet, and rebuilds it when the day changes.
- **Curriculum and backlog:** lessons grouped by subject, unit and source (textbook lesson, exercises, chapter and unit questions, handouts, revision). Each lesson has an expected time, page numbers and a "done" button. Lessons I have not finished carry over.
- **Study timer:** start a session from a lesson, or run a free 60, 90 or 120 minute timer.
- **Exams:** add exam dates per subject.
- **Progress:** mark how far I got in each subject.
- **Marks and weak points:** record exam marks and note where I lost them.
- **School timetable:** my school week, so the plan fits around it.
- **Prayer times:** shown in the plan. They can be edited by hand, or the app can load a month of Jenin prayer times from the free Aladhan service when there is internet.
- **Laws and rules reference**, supplications for studying, dark and light themes, and several local student profiles.

## What I built myself, and what AI helped with

I decided what the app should do, entered the subjects and the textbook indexes, and tested it by using it myself. AI tools helped me write the code. I can explain how the plan, the lessons and the saving work, but I did not write every line by hand.

## Try it

1. Download `index.html` and open it in Chrome or Safari. It works without internet.
2. On the **Today** tab press **أنشئ خطتي** to build a plan.
3. Press **ابدأ** on a lesson to start the timer.
4. Open **الامتحانات**, add an exam, and reload the page. Your data stays.

## Screenshots

![Today tab with the daily plan button](screenshots/01-today-plan.png)
*Today: build a study plan for the day.*

![Curriculum tab, adding and listing lessons](screenshots/02-curriculum.png)
*Curriculum: lessons by subject and source, with expected time.*

## Data and limits

- Data is saved in your browser on that device only. Clearing site data deletes it, so use a backup if you care about it.
- Prayer times are only downloaded when the internet is available. Without it, the app uses the times saved in the app.
- The textbook content is a list of lessons and pages, not the books themselves. It does not include Ministry exam questions or solutions.
- Arabic interface only. Tested by me on phone-sized and desktop screens in a browser. Not tested on many devices.
