# ECNGA Digital Literacy Program

Interactive online courses from the **Eritrean Community New Generation Association (ECNGA)**.

| Course | Open | Who it is for |
|---|---|---|
| Children | `children/index.html` | Ages 7 to 11 (no AI content) |
| Teenagers | `teens/index.html` | Upper middle school and high school (no AI content) |
| Adults | `adults/index.html` | Adults with little or no experience; includes understanding and using AI |
| Seniors | `seniors/index.html` | Smartphone users; separate iPhone and Android steps |

Each course has 3 sessions (the kids course has 4, adding how computers work, binary, the history of the internet and coding), practice activities and quizzes, 3 printable handouts (one per session, each fits on a single printed page), and a certificate at the end presented by ECNGA.

Start page: `index.html`.

## Folders
- `shared/` : engine, styles, widgets, and the ECNGA logo
- `children/`, `teens/`, `adults/`, `seniors/` : one course each (`course.js` holds the slides)
- `lessons/` : instructor lesson plans (60 minutes each) with teaching guides
- `pdf/` : print-ready PDF of each lesson plan

## Run it
Open `index.html` in a browser, or turn on GitHub Pages (Settings, Pages, Deploy from branch, `main`, `/ (root)`) to get a shareable link.

`python3 build_pages.py` regenerates each course's `index.html` from `shared/page.tpl`.

## Teaching from a screen (Teacher mode)

Open any course, then press the **🎬 Teacher mode** button (or the **P** key, or add `?present` to the link).
- The page goes full screen with bigger text.
- Bullet points and the tip appear **one press at a time**, so the teacher sets the pace.
- **Space**, **Enter** or **→** goes forward. **←** goes back. **B** blanks the screen. **F** toggles full screen. **P** exits.
- The interactive games, scam-spotting slides and quizzes can be clicked in front of the class.
- The certificate slide is still at the end of every course.

The phone, email and browser pictures are drawn in code (made-up names, numbers and websites), so they work offline and no real person or company is shown.
