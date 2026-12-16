# Khotwa (خُطوة) – a study planner for Tawjihi students

**Live demo:** https://baraa-nazzal.github.io/khotwa/ 

Khotwa means "step". I built it to organise my own studying for the Tawjihi exams in Palestine. I use it to plan my day and practise questions from the lesson I just studied. Progress stays in the browser.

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

## Practice by lesson | أسئلة وزارية للدروس

اختر المادة ثم الوحدة ثم الدرس. جرّب حل السؤال قبل فتح الشرح. يضم البنك أسئلة من امتحانات سابقة وتدريبات بصياغة خُطوة. إذا ظهر السؤال في أكثر من درس نعدّه مرة واحدة.

Choose a subject, unit and lesson. Each card identifies the exam and item it refers to. Some exercises are rewritten for practice. Teacher solutions and Khotwa explanations are study aids, not official answer keys.

### Coverage on 12 December 2026

| Subject | Exam years represented | Cards | With solutions |
| --- | --- | ---: | ---: |
| Physics | 2021–2026 | 175 | 165 |
| Chemistry | 2023–2026 | 113 | 113 |
| Mathematics | 2023–2026 | 97 | 97 |
| Biology | 2023–2026 | 51 | 51 |
| Technology | 2024, 2026 | 20 | 20 |
| Islamic education | 2025 | 18 | 18 |
| Arabic | 2025 | 14 | 14 |
| English | 2025 | 12 | 12 |
| **Total** | | **500** | **490** |

I count each exam ID and question number once, even when a card appears under several lessons. Ten physics cards have no linked solution. Coverage varies by paper and lesson. Some curriculum tasks also link to external practice PDFs. Those links are excluded from the totals.

## Mistake notebook and offline use | دفتر أخطائي

After solving a question under "Practice by lesson", press "solved right" or "got it wrong". Wrong questions return in the **دفتر أخطائي** tab after 1, 2, 4, 7 and 14 days. The student rates the answer, because most questions are written and the app does not grade them. The tab also lists the five lessons with the most recorded mistakes. This is a review schedule, not a prediction of marks.

After one visit with internet, the browser caches the page and the question images, so the app opens and the notebook works offline. Prayer times and external PDF links still need internet. On iPhone use Share, then Add to Home Screen. Status and limits are in `PROJECT_STATUS.md`.

## Curriculum and offline use

The planner uses textbook indexes.

- Most subjects were entered earlier from the index pages of my textbooks.
- **Arabic** was added in December 2026, after the first version, from the official Ministry of Education package "الرزمة التعليمية 2024 – اللغة العربية – المسار الأكاديمي": https://moe.edu.ps/m/4063. The title of unit 2 could not be read reliably from that source, so it is marked "check the book" in the app.
- Not yet cross-checked against the Ministry's 2024 packages: the other subjects and the English unit list. Term split and deleted content are not confirmed.

## What I built myself, and what AI helped with

I decided what the app should do, entered the subjects and indexes, and tested it by using it. AI tools helped me write the code. I can explain how the plan, the lessons and the saving work, but I did not write every line by hand.

## Screenshots

![Today: a study plan for the day](screenshots/01-today-plan.png)

*Today: the generated plan with the timer and reminders.*

![Curriculum: lessons by subject and source](screenshots/02-curriculum.png)

*Curriculum: lessons by subject and source, with expected time.*

## Run it yourself

Download the repository and open `index.html` with the supporting scripts alongside it, or use the live demo. External PDFs and prayer time updates require internet access.

## Data and limits

- Data is saved in your browser on that device only. Clearing site data deletes it.
