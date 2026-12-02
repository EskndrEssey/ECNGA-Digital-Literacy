# ECNGA Digital Literacy Program

Interactive online courses from the **Eritrean Community New Generation Association (ECNGA)**.

| Course | Open | Who it is for |
|---|---|---|
| Children | `children/index.html` | Ages 7 to 11 (no AI content) |
| Teenagers | `teens/index.html` | Upper middle school and high school (no AI content) |
| Adults | `adults/index.html` | Adults with little or no experience; includes understanding and using AI |
| Seniors | `seniors/index.html` | Smartphone users; separate iPhone and Android steps |
| Seniors (Tigrinya) | `seniors-ti/index.html` | Same course in Tigrinya, with Ge'ez fonts bundled. Needs review by a fluent speaker before classes |

Each course has 3 sessions, practice activities and quizzes, 3 printable handouts (one per session, each fits on a single printed page), and a certificate at the end presented by ECNGA.

Start page: `index.html`.

## Folders
- `shared/` : engine, styles, widgets, and the ECNGA logo
- `children/`, `teens/`, `adults/`, `seniors/`, `seniors-ti/` : one course each (`course.js` holds the slides)
- `lessons/` : instructor lesson plans (60 minutes each) with teaching guides
- `pdf/` : print-ready PDF of each lesson plan

## Run it
Open `index.html` in a browser, or turn on GitHub Pages (Settings, Pages, Deploy from branch, `main`, `/ (root)`) to get a shareable link.

`python3 build_pages.py` regenerates each course's `index.html` from `shared/page.tpl`.
