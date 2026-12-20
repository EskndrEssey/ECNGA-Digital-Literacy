/* Adults: Digital Foundations and AI. Written for learners with little or no computer experience. */

/* ===== WELCOME ===== */
add({ch:0, lay:'hero', title:'Digital Foundations and AI for Adults',
  text:`A friendly, step-by-step course from the <b>Eritrean Community New Generation Association (ECNGA)</b>.<br><br>First you learn the <b>basics</b> of computers and the internet, and <b>how computers really work</b>. Then you learn what <b>artificial intelligence</b> is and how to use it safely in everyday life.`,
  tipT:'😊 No experience needed', tip:`Go at your own pace. You cannot break anything by clicking here. Ask your instructor or helper whenever you like.`,
  art:() => scene('💻', ['🌍','✉️','🤖','🛡️','📱','⭐'], 130)});

slide(0, 'How to use this course', `Press the big green <b>Next</b> button to go on, and <b>Back</b> to go back.<br><br>Press <b>🔊 Read to me</b> to hear a page read out loud. Press <b>A+</b> to make the words bigger.`, ['👆','◀','▶','🔊','🔠'], `The arrow keys <b>◀ ▶</b> on the keyboard also move between pages.`, '⌨️ Keyboard shortcut');

slide(0, 'Your 4 sessions', `<b>Session 1:</b> Computer and internet basics, digital footprint, scams and security.<br><b>Session 2:</b> How computers work: binary, the history of computers and the internet, and coding.<br><b>Session 3:</b> Understanding AI and the tools you can try.<br><b>Session 4:</b> Using AI in daily life, safely.<br><br>At the end you receive a <b>certificate</b>.`, ['🏆','1️⃣','2️⃣','3️⃣','4️⃣','📜'], `Each session ends with one <b>handout</b> you can fill in and print.`, '📄 Handouts');

/* ===== SESSION 1 ===== */
chap(1, `Let us start at the beginning: the parts of a computer and the internet. Then learn what a digital footprint is, how scams work, and how to protect your accounts with strong passwords and verification codes.`, ['Computer parts','Mouse and keyboard','Desktop and files','The internet','Searching','Email','Digital footprint','Scams','Passwords and codes']);

slide(1, 'What is a computer?', `A computer is a machine that follows instructions to help us do jobs: write letters, look things up, send messages, keep photos.<br><br>A <b>smartphone</b> and a <b>tablet</b> are small computers too.`, ['💻','📱','📟','✉️','📷','🌍'], `If you can use a phone, you already know a lot. A computer works in a similar way.`, '😊 You already know a lot');

wslide(1, 'The parts of a computer', `Match each part to what it does.`,
  W.match('Parts and jobs', [['🖥️ Monitor','Shows what is happening'],['⌨️ Keyboard','Types letters and numbers'],['🖱️ Mouse','Moves the pointer and clicks'],['🧠 Computer box','Thinks and stores your files']]),
  `A laptop has all of these parts in one folding case.`, '💻 Laptops');

wslide(1, 'Using the mouse', `Click the moving star <b>5 times</b> with the <b>left button</b>. Hold the mouse gently and slide it on the table.`,
  W.target('⭐ Click practice', 5, false), `One click = choose. Double-click = open. Right-click = show a menu. Hold and drag = move something.`, '🖱️ Mouse words');

wslide(1, 'Double-click practice', `Double-click the star <b>3 times</b>. Click twice quickly without moving the mouse.`,
  W.target('⭐⭐ Double-click practice', 3, true), `If it does not work, try a little faster. Many people need a few tries.`, '😊 Keep trying');

wslide(1, 'Using the keyboard', `<b>Space</b> makes a gap. <b>Enter</b> starts a new line. <b>Backspace</b> rubs out a mistake. <b>Shift</b> makes a capital letter.<br><br>Type your name in the box.`,
  W.typer('✍️ Type here', 'Click here and type your name', '👏 Well done!'), `Type slowly at first. Speed comes with practice.`, '⌨️ Tip');

slide(1, 'The desktop, icons, files and folders', `The <b>desktop</b> is your workspace. An <b>icon</b> is a small picture you click to open something. A <b>file</b> is a saved item, like a letter or photo. A <b>folder</b> holds files, like a paper folder.`, ['🖥️','📄','📁','🖼️','🗂️','💾'], `To save a letter, click <b>File, then Save</b>, type a name and choose a folder.`, '💾 Saving');

wslide(1, 'Computer words', `Match each word to its meaning.`,
  W.match('Words and meanings', [['Icon','A small picture you click'],['File','A saved letter or photo'],['Folder','Holds files together'],['Browser','A program to visit websites'],['Link','Takes you to another page']]),
  `Say each word out loud. New words feel easier when you say them.`, '🗣️ Try this');

vslide(1, 'Parts of a browser window', `Look at the picture. Every browser has the same parts.<ul><li>The <b>address bar</b> at the top shows the name of the website.</li><li>The <b>padlock</b> 🔒 means the connection is private. It does <b>not</b> mean the site is honest.</li><li>The <b>search box</b> is where you type what you want to find.</li><li>The <b>tabs</b> let you keep many pages open.</li></ul>`,
  PH.win('www.example-school.org', `<div style="font-size:1.4em;font-weight:800;margin-bottom:6px">Example School Library</div><div style="background:#f1f3f8;border-radius:999px;padding:8px 16px;margin:8px 0">🔍 Search for a book…</div><div class="btn">Search</div><div>📚 New books · 🧒 Kids corner · 📅 Events</div>`, {url:'good'}),
  `Always read the address bar before you type anything private.`, '🔎 Read the address', 'A browser window. This website is made up for teaching.');

slide(1, 'The internet, browsers and search engines', `The <b>internet</b> connects computers all over the world. A <b>browser</b> (Chrome, Edge, Safari) is the program that lets you visit websites. A <b>search engine</b> (like Google) finds websites for you.`, ['🌍','🧭','🔎','🌐','🔗','📰'], `A website address is like a street address. A search engine is like asking at an information desk.`, '🏠 Think of it like this');

wslide(1, 'How to search', `Reveal each step and try it on your computer.`,
  W.steps('🔎 Search in 5 steps', ['Open the <b>browser</b> from the desktop.','Click the <b>search box</b>.','Type what you want, for example <b>weather in Seattle</b>.','Press <b>Enter</b>.','Choose a result that is <b>not marked Ad</b>. Use the <b>Back arrow</b> to return.']),
  `Official government websites end in <b>.gov</b>. They are good for services and forms.`, '🏛️ Useful tip');

slide(1, 'Email in a nutshell', `Email is a letter sent electronically. Every address looks like <b>name@provider.com</b>.<br><br>You write, press <b>Send</b>, and the message arrives in seconds, anywhere in the world.`, ['✉️','📥','📤','📎','🌍','⏱️'], `Use a clear subject line, like "Appointment on Friday".`, '✍️ Good habit');

wslide(1, 'Safe or not safe?', `Some messages and websites are tricks. Decide about each one.`,
  W.sorter('Safe or not safe?', [{n:'✅ Safe',c:'#23a455'},{n:'🚫 Not safe',c:'#e0344f'}], [
    {t:'Email: "Act now or your account will be closed!" asking for your password', b:1, why:'Urgency and a request for a password are red flags.'},
    {t:'A message from your doctor\'s office you were expecting', b:0, why:'You were expecting it and it asks for nothing risky.'},
    {t:'"You won a prize! Click here and enter your bank number."', b:1, why:'Prizes never need your bank number.'},
    {t:'A .gov website you typed in yourself', b:0, why:'Typing the address yourself is safer than clicking a link.'},
    {t:'A text with a strange link from an unknown number', b:1, why:'Do not click links from unknown senders.'}]),
  `If you are not sure, <b>do not click</b>. Ask someone you trust.`, '🛑 When in doubt');

/* ---- Staying safe online: footprint, scams, security ---- */
slide(1, 'What is a digital footprint?', `Every time you use the internet, you leave a trail behind you. This trail is your <b>digital footprint</b>.<ul><li>Some of it is like <b>footprints in wet cement</b>. A photo or post can stay for years.</li><li>Some of it is like <b>footprints in sand</b>. It seems to fade, but a copy may still exist.</li><li>Companies, scammers and other people can look at parts of it.</li></ul>You cannot walk without leaving footprints. But you can choose <b>where</b> you walk.`, ['👣','📸','💬','🔍','🛒','📍'], `Nothing here is meant to scare you. It is about making wise choices.`, '😊 Be calm and curious');

slide(1, 'Two kinds of footprint', `<b>Active footprint:</b> what <b>you</b> choose to share.<ul><li>A Facebook post, a comment, a photo you upload.</li><li>An email you send, a review you write.</li><li>A form you fill in with your name, phone or address.</li></ul><b>Passive footprint:</b> what is <b>collected about you</b> while you browse and use apps.<ul><li>What you search for and which sites you visit.</li><li>Your phone's location history.</li><li>What you buy with a store card or online.</li></ul>`, ['✍️','📡','📍','🛒','🔍','📱'], `Free websites and apps usually earn money from information about their users.`, '💰 How "free" apps earn');

wslide(1, 'Active or passive?', `Decide who created each part of the footprint.`,
  W.sorter('Active or passive footprint?', [{n:'✍️ Active (I shared it)',c:'#2f80ed'},{n:'📡 Passive (collected)',c:'#7c4dff'}], [
    {t:'You post vacation photos on Facebook', b:0, why:'You chose to share them.'},
    {t:'Your phone records where you went today', b:1, why:'Location history is collected in the background.'},
    {t:'You fill in a form to enter a prize draw', b:0, why:'You typed your details in.'},
    {t:'A shopping website remembers what you looked at and shows ads for it', b:1, why:'Cookies track your clicks.'},
    {t:'You write a review of a restaurant', b:0, why:'A review is public and has your name on it.'},
    {t:'A store card records what you buy each week', b:1, why:'Your purchases are saved by the store.'}]),
  `Both kinds make a picture of who you are.`, '🧩 A picture of you');

vslide(1, 'What a search about you can show', `Anyone can type a name into a search engine. Here is a made-up example.<ul><li><b>Old posts</b> can appear years later.</li><li><b>People-search websites</b> collect names, ages, towns and relatives from public records and sell them.</li><li>Scammers use this to sound <b>believable</b>. They may know your town, your church or the name of your grandchild.</li><li>Photos you did not post can appear if a friend <b>tagged</b> you.</li></ul>`,
  PH.results('Maria T. Everett WA', [['Maria T. | Everett Community Choir','www.everett-choir.example › members','Maria T., soprano. Joined 2016. Concert photos from last spring.'],['Maria T., age 58: address, phone, relatives','www.people-finder.example','Free results. Updated this week.'],['Maria T. review: "Terrible service at Bella Pizza"','www.reviews-example.com','Posted 3 years ago · Public'],['Maria T. on social media','www.social-example.com','Public posts · Birthday · Grandchildren: Lucas and Ana']]),
  `If a stranger knows your grandchild's name, it does not mean they are family.`, '⚠️ Why it matters', 'Made-up person and websites');

wslide(1, 'A post that shares too much', `This kind of post is common. <b>Tap the underlined parts</b> to find four risks.`,
  W.spot('Find the risks', PH.post('Maria T.', `So excited! ${fl(0,'We fly to Miami tomorrow and our house is empty for two weeks')} 🏠✈️ Say hello to Lucas and Ana, ${fl(1,'my grandchildren')}, who are coming to visit later. ${fl(2,'Happy early birthday to me, 59 on May 3!')}`, `${fl(3,'🌍 Public')} · 📍 Everett, WA`, {tag:'RISKY EXAMPLE', app:'Social app', icon:'👩'}), [
    ['An empty home.','Everyone can read when nobody is home. This invites burglars.'],
    ['Family names.','Scammers use real names to trick you: "Grandma, it is Lucas."'],
    ['Birthday details.','Your full birthday can help someone take over your accounts.'],
    ['Public.','Public means anyone in the world can see it. Choose Friends only.']], {cap:'Made-up post for teaching. Tap the underlined parts.'}),
  `Share the photos when you are back home. Tell the story after, not during.`, '⏰ Post after the trip');

wslide(1, 'What could go wrong?', `Match each habit to the risk it creates.`,
  W.match('Habit and risk', [['A public post saying you are away','Someone learns your home is empty'],['Your full birthday and town on your profile','Easier to steal your identity'],['Accepting friend requests from strangers','They study your posts and trick you or your friends'],['Using one email for every sign-up','One leak exposes everything'],['Entering a "free prize" form','Your details are sold or used for scams']]),
  `A few small habits remove most of the risk.`, '✅ Small habits');

vslide(1, 'Privacy settings: who sees what', `Settings decide who can see your information. Check them on each app.<ul><li><b>Who can see my posts:</b> choose <b>Friends</b>.</li><li><b>Location:</b> allow it only <b>while using</b> the app.</li><li><b>Ads:</b> turn off personalised ads.</li><li>Check the settings after every big update. They can change.</li></ul>`,
  PH.phones(PH.settings('Privacy', [['Who can see my posts','Friends','',' #1fa85a'],['Location','While using','','#e09b00'],['Personalised ads','OFF','','#777'],['Let people find me by phone','OFF','','#777'],['Review tags first','ON','',' #1fa85a']], {tag:'GOOD EXAMPLE', ok:1})),
  `Menu names change. Look for Settings, Privacy or Security.`, '⚙️ Where to look', 'Example privacy screen');

wslide(1, 'Make your footprint smaller', `You cannot erase everything. You can make it smaller and safer. Reveal each step.`,
  W.steps('🧹 Clean-up steps', ['<b>Search your own name</b> and note what you see.','<b>Set social accounts to Friends only.</b>','<b>Delete accounts you no longer use.</b> Old accounts get hacked.','<b>Limit app permissions.</b> A flashlight app does not need your location.','<b>Use a second email address</b> for shops and sign-ups.','<b>Do not fill in "free prize" forms.</b>']),
  `Do a short check every few months.`, '📅 Make it a habit');

/* scams */
slide(1, 'Scams: why they work', `Scammers are not stupid and you are not either. They use <b>feelings</b>, not computers: <b>fear</b>, <b>hurry</b>, <b>hope</b> and <b>love</b>.<ul><li><b>Fear:</b> "Your account is closed."</li><li><b>Hurry:</b> "Pay in 12 hours."</li><li><b>Hope:</b> "You won! Easy money from home."</li><li><b>Love:</b> "I am your grandson, I need help."</li></ul>Slowing down is the best protection.`, ['😨','⏰','🎁','💔','🎭','🛡️'], `Smart, careful people lose money to scams. It is not about being clever.`, '🧠 Not your fault');

slide(1, 'Common scams: messages', `<ul><li><b>Phishing emails and texts:</b> pretend to be your bank, a shop or a delivery company. They ask you to click a link.</li><li><b>Fake delivery texts:</b> "Your package could not be delivered. Pay a small fee."</li><li><b>Fake invoices:</b> a bill for something you never bought, with a phone number to call.</li><li><b>Account alerts:</b> "Unusual sign-in" with a link or a code request.</li></ul>`, ['📧','💬','📦','🧾','🔗','🎣'], `The link is the trap. Go to the real website or app yourself.`, '🔗 Do not click');

slide(1, 'Common scams: people and money', `<ul><li><b>Romance scams:</b> a new "friend" online falls in love fast, never meets you, then needs money.</li><li><b>Investment and crypto scams:</b> promise big, quick profit. Early "profit" is fake to make you add more.</li><li><b>Job scams:</b> "easy work from home". They send a check, ask you to spend part, and the check later bounces.</li><li><b>Tech support scams:</b> a pop-up or call says your computer is infected.</li><li><b>Family emergency scams:</b> "Grandma, I am in trouble."</li></ul>`, ['💘','📈','💼','🖥️','👵','💸'], `If someone you have never met asks for money, the answer is no. No matter how kind they are.`, '❌ Never send money');

wslide(1, 'Match the scam to its trick', `Match each scam to what the scammer does.`,
  W.match('Scam and trick', [['Fake delivery text','Asks a small fee to steal your card number'],['Romance scam','Builds love, then asks for money'],['Tech support pop-up','Says you have a virus and asks you to call or pay'],['Job scam','Sends a check, then asks you to send money back'],['Investment scam','Shows fake profits so you invest more']]),
  `Real life rarely asks you to pay quickly with strange methods.`, '💳 How they ask');

wslide(1, 'Spot the fake email', `Practise on a scam email. <b>Tap the underlined parts.</b>`,
  W.spot('Find the red flags', PH.email(`${fl(0,'Bank Security Team &lt;alerts@bank-verify.example&gt;')}`, `${fl(1,'Action required: account suspended')}`, `Dear customer,<br>Your account is suspended. ${fl(2,'Confirm your PIN and card number')} to restore access.<br><span class="btn">Restore access</span><br><small>${fl(3,'Sent to many people: no name used')}</small>`, {url:'bad', lock:false}), [
    ['Sender does not match.','The address is not from the bank\'s real website.'],
    ['Pressure.','"Suspended" is meant to make you rush.'],
    ['Asks for private details.','A bank never asks for your PIN or full card number by email.'],
    ['No personal name.','"Dear customer" is a sign of a mass message.']], {cap:'A made-up email for teaching.'}),
  `When unsure, call the number printed on your bank card.`, '☎️ Call the card number');

wslide(1, 'Spot the fake job offer', `Job scams look friendly. <b>Tap the underlined parts.</b>`,
  W.spot('Find the red flags', PH.sms('+1 (555) 019 4412', [{t:`Hi! We saw your resume. ${fl(0,'Work from home, $400 a day, no experience needed.')} Message us on ${fl(1,'WhatsApp')} to start today!`},{t:`We will send you a ${fl(2,'check for $2,500')} to buy equipment. ${fl(3,'Keep $500 and send the rest to our supplier.')}`}], {tag:'SCAM EXAMPLE', when:'Text message · Today'}), [
    ['Too good to be true.','High pay for no experience is a classic hook.'],
    ['Moves you to a chat app.','They want to leave the job site where scams can be reported.'],
    ['A check up front.','Real employers do not send you money to spend.'],
    ['Send money back.','The check will bounce days later. The money you sent is gone.']]),
  `A real employer interviews you and never asks you to pay or return money.`, '💼 Real jobs');

vslide(1, 'The scary computer pop-up', `Sometimes a message fills your screen: <b>"Your computer is infected! Call support."</b><ul><li>It is an <b>advertisement made to scare you</b>. Your computer has not been checked.</li><li>Real warnings never give a phone number to call.</li><li>Do <b>not</b> call. Do <b>not</b> let anyone control your computer from far away.</li><li><b>To close it:</b> press and hold the power button, or close the browser. Then open it again.</li></ul>`,
  PH.win('security-alert-help.example', `<div style="text-align:center"><div style="font-size:1.6em;font-weight:900;color:#e0344f">⚠️ SECURITY ALERT ⚠️</div><div style="margin:6px 0">Your computer is infected. Do not turn off.<br>Call <b>1-800-555-0123</b> now.</div><div class="btn" style="background:#e0344f">CALL SUPPORT</div></div>`, {url:'bad', lock:false}),
  `If you already called, hang up. Do not give any card number or access.`, '📵 Hang up', 'A fake alert for teaching');

slide(1, 'How scammers want to be paid', `How they ask for money tells you a lot.<ul><li><b>Gift cards:</b> no real company or government accepts them.</li><li><b>Wire transfers</b> or money apps to a stranger.</li><li><b>Cryptocurrency</b> or a Bitcoin machine.</li><li><b>Cash</b> mailed or handed to a "courier".</li></ul>These are hard to trace and hard to get back. That is why scammers choose them.`, ['🎁','💸','🪙','✉️','🚪','🛑'], `If you are asked to pay one of these ways, stop. It is a scam.`, '🛑 Stop');

wslide(1, 'Stop. Check. Call.', `Use these three steps with any message you are unsure about. Tap each step.`,
  W.check('The 3-step plan', ['<b>STOP.</b> Do not reply. Do not click. Do not give a code.','<b>CHECK.</b> Is it urgent, scary or too good to be true? Does it ask for money, a code or a password?','<b>CALL.</b> Use the number on your bank card or official website, or call the family member on the number you already have.']),
  `Hanging up is polite and smart. A real caller will understand.`, '☎️ Hang up');

slide(1, 'If you were scammed: what to do', `It can happen to anyone. Acting <b>quickly</b> helps.<ul><li><b>Call your bank or card company</b> using the number on your card. Ask to stop or reverse the payment.</li><li><b>Change passwords</b> you may have shared, starting with email.</li><li><b>Report it:</b> reportfraud.ftc.gov or 1-877-382-4357.</li><li><b>AARP Fraud Watch Helpline:</b> 1-877-908-3360.</li><li>Tell someone you trust. Scammers want you to feel ashamed and silent.</li></ul>`, ['🏦','🔑','📞','👨‍👩‍👧','🛡️','💚'], `Check any phone number on the official website before calling.`, '✅ Verify first');

/* security */
slide(1, 'Why account security matters', `Your accounts hold <b>money</b>, <b>photos</b>, <b>messages</b> and <b>identity</b>.<ul><li>Your <b>email</b> is the master key. Anyone who controls it can reset your other passwords.</li><li>Most break-ins happen because of <b>weak or reused passwords</b>, or because a person was <b>tricked</b>, not because of clever hacking.</li><li>Three tools protect you: <b>strong unique passwords</b>, <b>2-step verification</b> and <b>careful clicking</b>.</li></ul>`, ['🔐','📧','💳','📷','🛡️','🔑'], `Protect your email account first.`, '📧 Email first');

vslide(1, 'What makes a strong password?', `<b>Long beats complicated.</b> Each extra letter makes it much harder to guess.<ul><li>Use <b>3 or 4 random words</b> and a number, like <code>teapot-river-purple-47</code>.</li><li>Use <b>12 characters or more</b>.</li><li>Do not use names, birthdays, pets or <code>123456</code>.</li><li><b>One password for each account.</b> If one leaks, the others stay safe.</li></ul>`,
  PH.strength([['maria1965','20','#e0344f','Weak'],['Maria1965!','40','#e09b00','Fair'],['teapot-river-purple-47','96','#1fa85a','Strong']]),
  `A word or number about you is easy for a scammer to find. Avoid them.`, '🙅 Avoid personal info', 'Example password meter. These are not real passwords.');

wslide(1, 'Password truths', `True or false? Decide about each.`,
  W.tf('Passwords', [
    {t:'It is fine to use the same password for email and for shopping.', a:false, why:'If the shop leaks it, your email is open too.'},
    {t:'A long password made of random words is strong.', a:true, why:'Length gives strength.'},
    {t:'A paper notebook kept at home is better than reusing one password.', a:true, why:'A notebook in a safe place is safe from hackers.'},
    {t:'Support staff may ask you for your password to help you.', a:false, why:'Real support never asks for your password.'},
    {t:'A password manager can create and store strong passwords for you.', a:true, why:'It remembers them so you do not have to.'}]),
  `Tell one trusted person where your notebook or manager is, in case of emergency.`, '📓 Plan ahead');

vslide(1, 'What is a verification code?', `A <b>verification code</b> is a short, one-time number sent to your phone or email to prove it is really you.<ul><li>You get one <b>when you are signing in or changing something</b>.</li><li>It works <b>once</b> and only for a few minutes.</li><li>It protects you: a thief with your password still needs the code.</li><li><b>Never read it to anyone.</b> Not to a caller, not in a message, not to "support".</li></ul>`,
  PH.phones(PH.sms('MyBank', [{t:'Your MyBank code is <b>482 917</b>. It expires in 10 minutes. Do not share it with anyone, including MyBank staff.'}], {tag:'REAL EXAMPLE', ok:1, when:'Text · Just now'})),
  `If you did not ask for a code, someone may be trying to enter your account. Change your password.`, '⚠️ A code you did not ask for', 'A made-up code message');

wslide(1, 'The "wrong number" code trick', `This scam is very common. <b>Tap the underlined parts.</b>`,
  W.spot('Find the red flags', PH.chat('+1 (555) 017 3320', [{t:`Hi, ${fl(0,'I sent my verification code to your number by mistake')}. ${fl(1,'Can you read it back to me please?')} It is important!`},{t:`${fl(2,'Please, it is urgent')}. I am so sorry to bother you.`}], {tag:'SCAM EXAMPLE', sub:'not in your contacts'}), [
    ['A strange story.','They invent a reason you have their code.'],
    ['Asks for a code.','The code reaching you is really for YOUR account. They are trying to enter it.'],
    ['Hurry and politeness.','Friendly pressure makes you act before thinking.']]),
  `Do not answer. Block the number. Never read out a code.`, '🚫 Block it');

wslide(1, 'Turn on 2-step verification', `Turn on 2-step verification for your <b>email first</b>. Menus differ, but the idea is the same. Reveal each step.`,
  W.steps('🔐 Turn on 2-step verification', ['Sign in and open <b>Settings</b> or <b>Account</b>.','Find <b>Security</b>, then <b>2-Step Verification</b> (or <b>Two-factor authentication</b>).','Choose how to get the code: an <b>authenticator app</b> (best) or a <b>text message</b>.','Enter the code you receive to confirm.','Save the <b>backup codes</b> in a safe place, such as your notebook.','Sign out and in again to <b>test</b> it.']),
  `Ask your helper to do it with you the first time.`, '🙋 Get help');

slide(1, 'Types of second step', `From good to best:<ul><li><b>Text message code:</b> good. Better than nothing.</li><li><b>Authenticator app:</b> better. The code stays on your phone, so it cannot be intercepted as easily.</li><li><b>Fingerprint or face on your device (passkey):</b> very good and easy.</li><li><b>Security key:</b> a small device you plug in. Strongest.</li></ul>If you are new, a text message is a fine start. Move to an app later.`, ['📱','🔢','👆','🔑','🛡️','✅'], `Any second step is much better than none.`, '👍 Any is good');

vslide(1, 'Look-alike web addresses', `Fake websites copy the look of real ones. <b>Read the address</b>.<ul><li>Letters swapped: <b>paypa1</b> instead of paypal.</li><li>Extra words: <b>mybank-login-help.example</b>.</li><li>The real name must be <b>right before</b> .com, .org or .gov.</li><li>A padlock only means the connection is private. A fake site can have one too.</li></ul>`,
  PH.win('www.mybank.example', `<b>✅ Real:</b> the name ends right before <b>.example</b>`, {url:'good'}) + '<div style="height:14px"></div>' + PH.win('www.mybank.login-check.example', `<b>🚩 Fake:</b> the real name hides at the front. The site really belongs to <b>login-check.example</b>`, {url:'bad', lock:false}),
  `Use a bookmark you saved, or type the address yourself.`, '🔖 Use bookmarks', 'Compare the two address bars');

slide(1, 'Keep your devices safe', `Simple habits protect your computer and phone.<ul><li><b>Updates:</b> install them. They fix security holes.</li><li><b>Screen lock:</b> use a PIN, password or fingerprint.</li><li><b>Built-in protection:</b> keep the security program that came with your device turned on.</li><li><b>Public Wi-Fi:</b> avoid banking or shopping on it.</li><li><b>Shared computers:</b> always sign out, and never save passwords.</li><li><b>Backups:</b> copy important photos and files to another place.</li></ul>`, ['🛠️','🔒','🛡️','📶','💻','💾'], `Never plug in a USB drive you found.`, '🚫 Unknown devices');

wslide(1, 'Your security checkup', `Tap each one when you have done it. Do it with your helper.`,
  W.check('Security checkup', ['I have a <b>strong, different password</b> for my email.','I turned on <b>2-step verification</b> for my email.','I know I must <b>never share a verification code</b>.','I set my social media posts to <b>Friends only</b>.','I know the plan: <b>Stop. Check. Call.</b>','I know who to call if I am scammed.']),
  `Do this checkup again in six months.`, '📅 Repeat');

wslide(1, 'Safety quiz', `Show what you learned about staying safe.`,
  W.quizset('🧠 Safety quiz', [
    {q:'Which is part of your PASSIVE footprint?', o:['Your phone saving your location','A comment you write','An email you send'], a:0, why:'Passive means it is collected without you posting.'},
    {q:'A caller asks you to read the code just texted to you. You…', o:['Hang up','Read it out','Give half of it'], a:0, why:'Codes are never shared.'},
    {q:'Which password is the strongest?', o:['teapot-river-purple-47','Maria1965!','password1'], a:0, why:'Long, random and unique.'},
    {q:'A stranger online needs money urgently. You…', o:['Say no and tell someone','Send a little','Send it by gift card'], a:0, why:'Never send money to people you have not met.'},
    {q:'Which accounts should get 2-step verification first?', o:['Email','A game','A newsletter'], a:0, why:'Email can reset all other accounts.'}]));

wslide(1, 'Session 1 quiz', `Show what you learned.`,
  W.quizset('🧠 Quick quiz', [
    {q:'What does a browser do?', o:['Lets you visit websites','Prints letters','Charges the phone'], a:0, why:'Chrome, Edge and Safari are browsers.'},
    {q:'How do you usually open an icon on the desktop?', o:['One click','Double-click','Shake the mouse'], a:1, why:'Double-click opens most icons.'},
    {q:'Which is a warning sign in an email?', o:['"Act now or lose your account!"','A friendly hello from a relative','A newsletter you signed up for'], a:0, why:'Urgency is a trick.'}]));

add(Object.assign({ch:1}, handout(1, {ch:1, title:'Computer and Internet Basics',
  words:[['Desktop','The main screen where icons live'],['File','A saved item such as a letter'],['Folder','Holds files together'],['Browser','A program for visiting websites'],['Search engine','Finds websites for you'],['Email','A message sent electronically'],['Digital footprint','The trail you leave online'],['Verification code','A one-time number to prove it is you']],
  remember:['One click chooses. Double-click opens.','To search: browser, search box, type, Enter.','Choose results that are not marked Ad.','If a message rushes you or asks for a password, do not click.','Never read a verification code to anyone.','Stop. Check. Call.'],
  qs:['Write one thing you want to learn to do on a computer.','Write the web address or name of one useful website you found.','What are two signs that an email may be unsafe?','Write one thing you will change in your privacy or password habits.'],
  quiz:[{q:'A search engine is…',o:['A website that finds other websites','A kind of printer','A password'],a:0},{q:'A folder holds…',o:['Files','Electricity','Passwords'],a:0},{q:'Official US government sites usually end in…',o:['.gov','.fun','.xyz'],a:0},{q:'A verification code should be shared with…',o:['Nobody','The caller','Your neighbor'],a:0}],
  hw:['Practice 10 minutes: open a browser, search, open two results and go back.','Write one question you want to learn about.','Ask a family member to show you one thing they do on a computer.']})));

/* ===== SESSION 2: HOW COMPUTERS WORK ===== */
chap(2, `Now we look inside. How does a computer really work? How does it store everything with 0 and 1? How did computers and the internet begin? What is coding, and how do computers help us?`, ['Four jobs','CPU and memory','Operating system','Binary','History','How the internet works','Coding','How computers help']);

slide(2, 'The four jobs of every computer', `Every computer, from a phone to a big office machine, does the same four jobs:<br><b>1. Input:</b> it takes in what you type, click, touch or say.<br><b>2. Process:</b> its brain, the CPU, works on it.<br><b>3. Output:</b> it shows you the result on a screen, speaker or printer.<br><b>4. Storage:</b> it keeps your files for later.<br>A computer is a very fast machine that follows instructions. It does not think for itself.`, ['⌨️','🧠','🖥️','💾','🔁','📱'], `Whenever you use a device, ask: what is the input, and what is the output?`, '🧠 A good question');

wslide(2, 'Watch a computer work', `Follow one letter from the keyboard to the screen, and then into a saved file. Press <b>Next step</b> for each stage, or <b>Play all</b>.`,
  W.flow('🔑 The journey of the letter A', {
    nodes:[{id:'kb',icon:'⌨️',label:'Keyboard',x:11,y:50},{id:'cpu',icon:'🧠',label:'CPU',x:42,y:50},{id:'ram',icon:'📝',label:'RAM',x:42,y:14},{id:'scr',icon:'🖥️',label:'Monitor',x:84,y:50},{id:'sto',icon:'🗄️',label:'Storage',x:42,y:86}],
    steps:[
      {hl:['kb'],from:'kb',pk:'key A',cap:'You press the <b>A</b> key. A switch under the key closes and the keyboard notices. This is the <b>input</b>.'},
      {from:'kb',to:'cpu',pk:'01000001',cap:'The keyboard sends the letter as a code of 0s and 1s. The code <b>01000001</b> means the letter A.'},
      {hl:['cpu'],from:'cpu',pk:'thinking…',cap:'The <b>CPU</b> (the brain) reads the code and decides what to do: this is a letter to show and to keep. This is the <b>processing</b>.'},
      {from:'cpu',to:'ram',pk:'A',cap:'The CPU places the letter in <b>RAM</b>, the working memory. RAM is very fast, so your document is ready to use right now.'},
      {from:'cpu',to:'scr',pk:'A',cap:'The CPU also sends the letter to the <b>monitor</b>. The screen lights tiny dots (pixels) to draw an A that you can see. This is the <b>output</b>.'},
      {from:'ram',to:'sto',hl:['ram','cpu','sto'],pk:'📄 file',cap:'You click <b>Save</b>. The computer copies your document from RAM to <b>storage</b> (the hard drive or SSD).'},
      {hl:['ram','sto'],pk:null,cap:'Now the power goes off. <b>RAM is wiped</b>, but <b>storage keeps your file</b>. This is why we save our work.'}]}),
  `All these steps happen in a tiny fraction of a second.`, '⚡ Very fast', 'spotl');

slide(2, 'The CPU: the brain', `The <b>CPU</b> (Central Processing Unit) is a small chip that carries out instructions.<br>It does very simple steps, like adding two numbers, but it does <b>billions of them every second</b>.<br>Its speed is measured in <b>GHz</b>. 3 GHz means about 3 billion steps per second.<br>Many CPUs have several <b>cores</b>. Each core is like one worker, so more cores can do more jobs at the same time.`, ['🧠','⚡','🔢','👷','💻','🌡️'], `A CPU gets hot, which is why computers have fans.`, '🌡️ Why the fan?');

slide(2, 'Memory: RAM and storage', `<b>RAM</b> is the computer's <b>working memory</b>. It is like the top of your desk: fast, but small, and it is cleared when the power goes off.<br><b>Storage</b> (hard drive or SSD) is the <b>long-term memory</b>. It is like a filing cabinet: bigger, a bit slower, and it keeps your files with the power off.<br>When you open a program, the computer copies it from storage to RAM so it runs quickly.`, ['📝','🗄️','⚡','💾','🔌','🖥️'], `A computer with more RAM can keep more programs open at the same time.`, '💡 Buying tip');

wslide(2, 'RAM or storage?', `Which kind of memory is it? Sort each one.`,
  W.sorter('Which memory?', [{n:'📝 RAM',c:'#2f80ed'},{n:'🗄️ Storage',c:'#ff8a00'}], [
    {t:'Your photos, kept for years', b:1, why:'Photos are saved in storage.'},
    {t:'The page you are typing, not yet saved', b:0, why:'It is only in RAM until you save.'},
    {t:'Everything that disappears when the power goes off', b:0, why:'RAM is wiped when the power is off.'},
    {t:'A solid-state drive (SSD)', b:1, why:'An SSD is storage.'},
    {t:'The programs that are open right now', b:0, why:'Open programs run from RAM.'}]),
  `Saving moves your work from RAM to storage.`, '💾 Remember');

slide(2, 'The operating system: the manager', `The <b>operating system (OS)</b> is the main software. Windows, macOS, Android and iOS are operating systems.<br>It runs the computer like a manager:<br>• It <b>starts programs</b> and shares the memory between them.<br>• It <b>keeps your files</b> in folders.<br>• It <b>talks to the hardware</b>: screen, keyboard, printer, Wi-Fi.<br>• It <b>protects you</b> with accounts, passwords and updates.<br>Without an OS, a computer is just a box of parts.`, ['🪟','📁','🖨️','🔐','🔄','📶'], `Updates fix problems and security holes. Install them when your computer asks.`, '🔄 Updates matter');

vslide(2, 'The layers of a computer', `Think of a computer in three layers. You use the top layer. Each layer depends on the one below.`,
  `<div style="display:flex;flex-direction:column;gap:10px;align-items:stretch;font-weight:800;text-align:center">
   <div style="background:#e8f1ff;border:3px solid #2f80ed;border-radius:14px;padding:14px">📱 <b>Apps</b><br><span style="font-weight:600">Word, browser, email, games</span></div>
   <div style="text-align:center;color:#999">▲ ask for help ▼</div>
   <div style="background:#fff2d9;border:3px solid #ff8a00;border-radius:14px;padding:14px">🪟 <b>Operating system</b><br><span style="font-weight:600">Windows, macOS, Android, iOS</span></div>
   <div style="text-align:center;color:#999">▲ controls ▼</div>
   <div style="background:#e5f7ea;border:3px solid #23a455;border-radius:14px;padding:14px">🧠 <b>Hardware</b><br><span style="font-weight:600">CPU, RAM, storage, screen, keyboard</span></div></div>`,
  `When you click a button in an app, the app asks the OS, and the OS tells the hardware what to do.`, '🔗 Teamwork');

slide(2, 'Everything is 0 and 1', `A computer is built from billions of tiny switches. A switch is either <b>on</b> or <b>off</b>.<br><b>On = 1. Off = 0.</b><br>Counting with only these two digits is called <b>binary</b>.<br>Every letter, photo, song, video and app is stored as a long row of 0s and 1s.<br>One 0 or 1 is called a <b>bit</b>. Eight bits make a <b>byte</b>, enough for one letter.`, ['1️⃣','0️⃣','💡','🔢','🎵','🖼️'], `We use 10 digits (0 to 9) because we have 10 fingers. A computer has only two states, so it uses 2.`, '🖐️ Why we use 10');

wslide(2, 'Count in binary', `Each lamp has a value: <b>128, 64, 32, 16, 8, 4, 2, 1</b>. Turn lamps on and add them up. Make each number in the challenge.`,
  W.bits('💡 Binary lamps', [5, 12, 65, 100, 200], 8),
  `Each lamp is worth double the one on its right. With 8 lamps you can make any number from 0 to 255.`, '✖️ Doubling', 'spotl');

wslide(2, 'Letters are numbers too', `Every letter has its own number code. Type a short word and see the 8 bits for each letter. The yellow squares are the 1s.`,
  W.ascii('🔤 Your word in binary', 'Hi'), `Notice that a capital A and a small a have different codes.`, '🔠 Try it', 'spotl');

wslide(2, 'Pictures are numbers too', `A photo is a grid of tiny squares called <b>pixels</b>. Each pixel is stored as a number. Click the squares to draw, and watch the 0s and 1s change.`,
  W.pixels('🖼️ Draw with 0s and 1s'), `A phone photo has millions of pixels, and each one also stores its color.`, '📷 Real photos', 'spotl');

slide(2, 'Bits, bytes and storage sizes', `A <b>byte</b> (8 bits) stores one letter. We count bigger amounts in steps of about 1,000:<br><b>KB</b> (kilobyte): about a page of text, a few KB.<br><b>MB</b> (megabyte): a photo or a song, a few MB.<br><b>GB</b> (gigabyte): a movie, or all the apps on a phone, several GB.<br><b>TB</b> (terabyte): 1,000 GB, a large hard drive.`, ['🔤','📄','📷','🎬','💾','📦'], `A phone with 128 GB can hold tens of thousands of photos.`, '📱 Your phone');

wslide(2, 'Match the size', `Match each thing to about how much storage it needs.`,
  W.match('How big is it?', [['📄 A page of plain text','A few KB'],['📷 A phone photo','A few MB'],['🎬 A full movie','Several GB'],['💽 A big hard drive','1 TB or more']]),
  `More pixels, more sound, or longer video means a bigger file.`, '📏 Rule of thumb');

wslide(2, 'Binary quiz', `Check what you know about 0 and 1.`,
  W.quizset('🔢 Binary quiz', [
    {q:'Which two digits does a computer use?', o:['0 and 1','1 and 2','0 and 9'], a:0, why:'Binary uses only 0 and 1.'},
    {q:'How many bits are in one byte?', o:['2','8','100'], a:1, why:'8 bits make a byte.'},
    {q:'Lamps 4 and 1 are on. What number is that?', o:['5','41','14'], a:0, why:'4 + 1 = 5.'},
    {q:'What is a pixel?', o:['A tiny square of a picture','A type of virus','A computer part'], a:0, why:'Pictures are made from pixels.'}]));

wslide(2, 'The history of computers', `Tap to see how computers changed from huge machines to the phone in your pocket.`,
  W.steps('🕰️ From rooms to pockets', ['<b>1940s:</b> The first electronic computers, like <b>ENIAC</b>, filled a whole room and weighed many tons. They used thousands of glass tubes.','<b>1947:</b> The <b>transistor</b> was invented. It is a tiny switch that replaced the big glass tubes.','<b>1971:</b> The first <b>microprocessor</b> put a whole CPU on one small chip.','<b>1981 and 1984:</b> The <b>IBM Personal Computer</b> and the <b>Apple Macintosh</b> brought computers to offices and homes. The Mac made the mouse and windows popular.','<b>1990s:</b> Windows spread and computers became cheap. The web arrived.','<b>2007:</b> The <b>smartphone</b> era began. Apps put a computer in every pocket.','<b>Today:</b> A basic phone is far more powerful than the room-sized computers of the 1940s.']),
  `Each new invention made computers smaller, faster and cheaper.`, '📉 Smaller and faster', 'spotl');

wslide(2, 'The history of the internet', `Tap to follow the story of the internet, one step at a time.`,
  W.steps('🌍 How the internet began', ['<b>1960s:</b> Scientists in the USA joined a few computers into a network called <b>ARPANET</b>, so they could share information.','<b>1969:</b> The first message was sent between two computers. It was meant to say "LOGIN", but the system stopped after "LO".','<b>1971:</b> The first <b>email</b> was sent and the <b>@</b> sign was chosen for addresses.','<b>1983:</b> Networks agreed on shared rules, called <b>TCP/IP</b>, so they could talk to each other. The modern <b>internet</b> was born.','<b>1989 to 1991:</b> Tim Berners-Lee invented the <b>World Wide Web</b>. The first website went online in 1991.','<b>1993 to 1998:</b> Web <b>browsers</b> made the web easy to use, and search engines like <b>Google</b> (1998) helped people find things.','<b>2000s:</b> Social media and smartphones. <b>Today:</b> More than five billion people are online.']),
  `The internet is the network. The web is one of the things that runs on it. Email is another.`, '🛣️ Roads and places', 'spotl');

wslide(2, 'Watch the internet work', `What happens when you type a web address and press Enter? Follow the request.`,
  W.flow('🌐 Opening a website', {
    nodes:[{id:'pc',icon:'💻',label:'Your computer',x:10,y:72},{id:'rt',icon:'📡',label:'Router',x:32,y:72},{id:'net',icon:'☁️',label:'Internet',x:58,y:72},{id:'srv',icon:'🗄️',label:'Web server',x:88,y:72},{id:'dns',icon:'📖',label:'DNS',x:45,y:20}],
    steps:[
      {hl:['pc'],cap:'You type a web address, like <b>www.google.com</b>, and press Enter. Your browser needs to find that website.'},
      {from:'pc',to:'rt',pk:'google.com?',cap:'Your request goes to your <b>router</b>, the box at home that connects you to the internet, by Wi-Fi or cable.'},
      {from:'rt',to:'dns',pk:'Where is it?',cap:'The request is sent to a <b>DNS</b> server. DNS is the internet\'s <b>address book</b>. It turns names into number addresses.'},
      {from:'dns',to:'rt',pk:'203.0.113.5',cap:'DNS answers with a number address, called an <b>IP address</b>. (This one is only an example.)'},
      {from:'rt',to:'srv',hl:['rt','net','srv'],pk:'Page please',cap:'Your request travels across the <b>internet</b>, passing through many cables and computers, to the website\'s computer, called a <b>server</b>.'},
      {from:'srv',to:'rt',hl:['srv','net','rt'],pk:'📦📦📦',cap:'The server cuts the web page into many small <b>packets</b> and sends them back. Packets can travel by different routes.'},
      {from:'rt',to:'pc',pk:'📦📦📦',cap:'The packets arrive at your router and then your computer.'},
      {hl:['pc'],cap:'Your browser puts the packets back together in the right order and <b>shows the page</b>. All of this takes a fraction of a second.'}]}),
  `A request can go around the world and back in less than a second.`, '🌍 Around the world', 'spotl');

wslide(2, 'Internet words', `Match each word to its meaning.`,
  W.match('Internet words', [['🌐 Internet','The worldwide network of connected computers'],['🌍 World Wide Web','Websites you visit with a browser'],['📖 DNS','Turns a web name into a number address'],['🗄️ Server','A computer that stores a website and sends it to you']]),
  `Email and video calls also use the internet, but they are not the web.`, '✉️ Not only the web');

vslide(2, 'What coding looks like', `<b>Coding</b> is writing instructions for a computer. A list of instructions is a <b>program</b>. People who write them are <b>programmers</b>.<br>Computers do exactly what the instructions say, in order. This small program is written in a language called Python.`,
  `<div style="font-family:monospace;font-size:1.05em;display:flex;flex-direction:column;gap:10px">
   <div style="background:#1f2430;color:#e8e8e8;border-radius:14px;padding:14px;line-height:1.6"><span style="color:#8bd5ff">name</span> = <span style="color:#ffd479">"Hana"</span><br><span style="color:#ff9f7a">print</span>(<span style="color:#ffd479">"Hello, "</span> + name)</div>
   <div style="text-align:center">⬇️ the computer runs it ⬇️</div>
   <div style="background:#e5f7ea;border:3px solid #23a455;border-radius:14px;padding:14px;font-weight:800">Hello, Hana</div></div>`,
  `Programming languages include Python, JavaScript and Java. They are all ways to give instructions.`, '🗣️ Many languages');

vslide(2, 'Deciding: if this, then that', `Programs make decisions with <b>if</b> and <b>else</b>. A program can check something and choose what to do. This is how a login page works.`,
  `<div style="font-family:monospace;font-size:1em;display:flex;flex-direction:column;gap:10px">
   <div style="background:#1f2430;color:#e8e8e8;border-radius:14px;padding:14px;line-height:1.7"><span style="color:#ff9f7a">if</span> password is correct:<br>&nbsp;&nbsp;open the account<br><span style="color:#ff9f7a">else</span>:<br>&nbsp;&nbsp;show "Try again"</div>
   <div style="display:flex;gap:10px"><div style="flex:1;background:#e5f7ea;border:3px solid #23a455;border-radius:14px;padding:10px;text-align:center;font-weight:800">✅ Correct<br>Account opens</div><div style="flex:1;background:#ffe9ee;border:3px solid #e53965;border-radius:14px;padding:10px;text-align:center;font-weight:800">❌ Wrong<br>Try again</div></div></div>`,
  `Almost every app uses if and else thousands of times.`, '🔐 Like a login');

wslide(2, 'Program the robot', `Help the robot reach the star. Build a program with the arrows, then press <b>Run</b>. This is how programmers think: plan the steps, run them, and fix any mistakes.`,
  W.robot('🤖 Robot game: walls', {goalText:'Goal: reach the ⭐ without hitting walls', start:[0,4], goal:[4,0], walls:[[1,3],[1,4],[3,0],[3,1]]}),
  `A mistake in a program is called a <b>bug</b>. Fixing it is called <b>debugging</b>.`, '🐛 Bugs', 'spotl');

wslide(2, 'Loops: repeat without rewriting', `A <b>loop</b> repeats steps. You only get <b>4 blocks</b>, so use the 🔁 repeat blocks to cross the grid.`,
  W.robot('🤖 Robot game: loops', {goalText:'Goal: reach the ⭐ in the bottom right corner with 4 blocks', start:[0,0], goal:[4,4], loops:true, limit:4}),
  `Computers are good at repeating. They never get tired or bored.`, '🔁 Loops', 'spotl');

wslide(2, 'How an app is made', `Tap to see the steps that turn an idea into an app.`,
  W.steps('📱 From idea to app', ['<b>1. Idea:</b> What problem will it solve? Who will use it?','<b>2. Design:</b> Draw the screens and plan how they connect.','<b>3. Code:</b> Programmers write the instructions.','<b>4. Test:</b> People try it and find bugs.','<b>5. Release:</b> It goes into the app store.','<b>6. Update:</b> Bugs are fixed and new features are added over time.']),
  `That is why apps ask you to update. Updates fix bugs and security problems.`, '🔄 Updates');

slide(2, 'How computers help us', `Computers do jobs that are hard, slow or dangerous for people.<br><b>Health:</b> scans show doctors inside the body, and records are kept safe.<br><b>Money:</b> banks, payments and sending money to family abroad.<br><b>Work:</b> writing, accounting, planning and running machines.<br><b>Learning:</b> classes, books and videos from anywhere.<br><b>Staying connected:</b> messages and video calls with family far away.<br><b>Transport:</b> maps, traffic lights, flights and delivery tracking.`, ['🏥','🏦','💼','📚','📞','🚌'], `For many families, a video call is the way to stay close across countries.`, '🌍 Connected families');

wslide(2, 'Match the helper', `Match each area of life to how computers help.`,
  W.match('How computers help', [['🏥 Health','Scans and secure patient records'],['🏦 Money','Online banking and payments'],['📞 Family abroad','Video calls and messages'],['🚦 Transport','Maps and traffic lights']]),
  `Which of these do you already use?`, '🗣️ Discuss');

slide(2, 'What computers cannot do', `Computers are powerful, but they have limits.<br>• They do <b>exactly what they are told</b>. If the instructions are wrong, the result is wrong. Programmers say <b>"garbage in, garbage out"</b>.<br>• They can be <b>wrong</b> or <b>break</b>, so back up important files.<br>• They do not have <b>judgment or feelings</b>. People must decide how to use them well and safely.`, ['⚠️','💾','🔧','🧑','🤝','✅'], `Keep a second copy of important photos and documents, for example on a USB drive.`, '💾 Back up');

wslide(2, 'Session 2 quiz', `Show what you learned about how computers work.`,
  W.quizset('🧠 How computers work quiz', [
    {q:'What are the four jobs of a computer?', o:['Input, process, output, storage','Open, close, push, pull','Type, print, scan, copy'], a:0, why:'Input, process, output and storage.'},
    {q:'What happens to RAM when the power goes off?', o:['It is wiped','It is saved forever','It becomes storage'], a:0, why:'RAM is wiped. Storage keeps files.'},
    {q:'What does the operating system do?', o:['Manages the computer, files and programs','Only plays music','Only connects to Wi-Fi'], a:0, why:'The OS manages everything, like a manager.'},
    {q:'What does DNS do?', o:['Turns a web name into a number address','Stores your photos','Blocks viruses'], a:0, why:'DNS is the internet\'s address book.'},
    {q:'What is a bug?', o:['A mistake in a program','A new app','A type of cable'], a:0, why:'A bug is a mistake. Fixing it is debugging.'},
    {q:'Which year did the World Wide Web go online (first website)?', o:['1991','1951','2011'], a:0, why:'The first website went online in 1991.'}]));

/* ===== SESSION 3 ===== */
chap(3, `Artificial intelligence is already around you. Let us learn what it is, what tools exist, and how to talk to one.`, ['What is AI?','AI around you','AI tools','Types of AI','Your first prompt']);

slide(3, 'What is artificial intelligence?', `<b>Artificial intelligence (AI)</b> means computer programs that can do jobs that usually need human thinking: understanding speech, recognizing pictures, translating, writing.<br><br>AI learned from a very large number of examples.`, ['🤖','🧠','💬','🖼️','🌍','📚'], `Think of AI as a very well-read assistant. It is fast and helpful, but it can make mistakes with confidence. <b>You are the boss.</b>`, '🧠 Think of it like this');

slide(3, 'Normal software and AI', `A <b>calculator</b> follows fixed rules and always gives the same answer.<br><br><b>AI</b> finds patterns in many examples, so it can answer many kinds of questions and even <b>create</b> new text and pictures. That is called <b>generative AI</b>.`, ['🧮','🤖','✍️','🎨','🎬','🎙️'], `You ask in your own words. That request is called a <b>prompt</b>.`, '💬 What is a prompt?');

wslide(3, 'AI in your daily life', `You may use AI already. Tap each example: is it AI?`,
  W.sorter('AI or not?', [{n:'🤖 Uses AI',c:'#7c4dff'},{n:'⚙️ Normal rules',c:'#4f5578'}], [
    {t:'Your phone\'s voice assistant answering a question', b:0, why:'It understands your speech with AI.'},
    {t:'A pocket calculator', b:1, why:'It follows fixed rules.'},
    {t:'A map app choosing the fastest route today', b:0, why:'It predicts traffic with AI.'},
    {t:'Spam filter moving junk email away', b:0, why:'AI learns what spam looks like.'},
    {t:'A light switch', b:1, why:'No AI at all.'},
    {t:'A translator app turning speech into another language', b:0, why:'AI translates.'}]),
  `AI also helps in healthcare, banks, schools and shops.`, '🏥 Everywhere');

slide(3, 'How AI affects life', `<b>School:</b> tutoring, translation, practice.<br><b>Work:</b> drafting, scheduling, customer service.<br><b>Communication:</b> translating messages.<br><b>Health:</b> helps doctors read scans. People still decide.<br><b>Daily life:</b> reminders, directions, shopping help.`, ['🎓','💼','💬','🏥','🛒','📍'], `AI helps people. It should not replace your own judgment.`, '🤝 Helper, not boss');

wslide(3, 'Meet the AI assistants', `There is not just one AI. Match each tool to what it is generally known for. <i>Tools and features change, so your instructor will show what is available today.</i>`,
  W.match('Tool and strength', [['ChatGPT','General questions, writing, explaining'],['Google Gemini','Works with Google services'],['Microsoft Copilot','Everyday help in Windows and Microsoft apps'],['Claude','Writing and explaining, long documents'],['Perplexity','Research answers that show sources'],['NotebookLM','Learning from documents you give it']]),
  `You do not need to learn them all. Try one or two.`, '🧭 Start small');

wslide(3, 'Types of AI tools', `AI is more than chat. Match the job to the kind of tool.`,
  W.match('Job and tool type', [['Make a picture from words','Image generation'],['Turn speech into text','Voice and audio AI'],['Change English to another language','Translation AI'],['Draft a slide outline','Productivity AI'],['Find and summarize information','Research AI']]),
  `Others include video creation and AI-powered search.`, '🎬 There is more');

vslide(3, 'A weak prompt and a strong prompt', `The same assistant gives very different answers. The difference is <b>your instructions</b>.<ul><li><b>Weak:</b> short and vague. The answer is generic.</li><li><b>Strong:</b> says who it is for, what you want, and how it should look.</li><li>If the answer is not right, <b>reply and ask for a change</b>. It is a conversation.</li></ul>`,
  PH.ai([{u:1,t:'<b>Weak:</b> write about a meeting'},{t:'Meetings are gatherings where people discuss topics…'}]) + '<div style="height:12px"></div>' + PH.ai([{u:1,t:'<b>Strong:</b> Write a friendly 5-line email to my church team. Remind them the meeting is Saturday at 10 AM in the hall. Ask them to bring chairs.'},{t:'Hello team, a quick reminder that we meet this Saturday at 10 AM in the hall. Please bring a chair if you can. Thank you!'}]),
  `Check every answer yourself before you use it. AI can make mistakes.`, '✅ Always check', 'Made-up examples of a prompt and a reply');

wslide(3, 'Writing a good prompt', `A good prompt says <b>what you want</b>, <b>who it is for</b> and <b>how you want it</b>. Which prompt is better?`,
  W.sorter('Good or weak prompt?', [{n:'✅ Good prompt',c:'#23a455'},{n:'🤷 Too vague',c:'#e0344f'}], [
    {t:'"Tell me about taxes."', b:1, why:'Too broad. Say what you need.'},
    {t:'"Explain what a tax refund is in simple words, in 5 short points."', b:0, why:'Clear, simple and in a format.'},
    {t:'"Write email."', b:1, why:'Who is it to? What about?'},
    {t:'"Write a polite email to my landlord asking to fix a leaking sink. I am free on weekday evenings."', b:0, why:'Clear task, tone and details.'}]),
  `Follow-ups help: "Make it shorter", "Explain it more simply", "Give an example".`, '🔁 Follow-ups');

wslide(3, 'Try it yourself', `Open an AI assistant your instructor chose and do these steps.`,
  W.check('Your first conversation', ['Ask: <b>"What is artificial intelligence? Explain it like I am new to computers."</b>','Ask a follow-up: <b>"Give me two everyday examples."</b>','Ask: <b>"Make the explanation shorter."</b>','Ask for a message: <b>"Write a short thank-you note to a friend who helped me move."</b>','Never type a password, bank number or ID number.']),
  `If an AI answer looks wrong, ask again, or check a trusted website.`, '⚠️ Check it');

wslide(3, 'Session 2 quiz', `Show what you learned.`,
  W.quizset('🧠 Quick quiz', [
    {q:'What is a prompt?', o:['The question or instruction you type','A kind of password','A printer'], a:0, why:'It is what you ask the AI.'},
    {q:'Which tool is known for showing sources in research answers?', o:['Perplexity','A calculator','A spreadsheet'], a:0, why:'Perplexity is built for research with sources.'},
    {q:'Can AI make mistakes?', o:['Yes, so check important facts','No, never','Only on Mondays'], a:0, why:'Always check important facts.'},
    {q:'Which is NOT a kind of AI tool?', o:['Image generation','Translation','A light bulb'], a:2, why:'A light bulb has no AI.'}]));

add(Object.assign({ch:3}, handout(2, {ch:3, title:'Understanding AI and AI Tools',
  words:[['AI','Computer programs that do tasks needing human-like thinking'],['Generative AI','AI that creates text, pictures, audio or video'],['Prompt','What you type to ask AI'],['Assistant','A chat tool you can talk to']],
  remember:['A good prompt says what, who for and how.','Ask follow-ups to improve answers.','AI can be wrong. Check important facts.','Never type passwords, bank numbers or ID numbers.'],
  qs:['Where have you already used AI?','Write one prompt you would like to try.','Which kind of AI tool would help you most, and why?'],
  quiz:[{q:'Generative AI can…',o:['Create new text or pictures','Only add numbers','Charge a phone'],a:0},{q:'A weak prompt is…',o:['"Tell me about taxes."','"Explain taxes in 5 simple points."','A prompt with details'],a:0},{q:'Who is the boss?',o:['You','The AI','The Wi-Fi'],a:0}],
  hw:['Ask an AI assistant one question about something you want to know.','Try the follow-up "Explain it more simply."','Write down whether you trust the answer and why.']})));

/* ===== SESSION 4 ===== */
chap(4, `Now use AI for real jobs: messages, learning, daily life, creative ideas and work. And do it safely.`, ['Communication','Learning','Daily life','Creative','Work','Safety']);

slide(4, 'Communication with AI', `AI can <b>draft emails</b>, <b>fix grammar</b>, <b>translate</b> a message, and <b>explain a confusing letter</b> in simple words.<br><br>Always <b>read and change</b> the draft before you send it.`, ['✉️','✍️','🌍','📃','👀','✅'], `Example: "Write a polite email to my landlord asking to fix a leaking sink."`, '💬 Try this prompt');

slide(4, 'Learning with AI', `Ask AI to <b>explain</b> a topic, <b>summarize</b> an article, give you <b>new vocabulary</b>, or <b>practice English</b> with you one question at a time.`, ['📚','🧠','🗣️','📝','🎓','💬'], `Example: "Practice English with me. Ask one question at a time and correct my answers kindly."`, '🗣️ English practice');

slide(4, 'Everyday life with AI', `Plan a week of meals, make a shopping list, organize a schedule, compare two phone plans, or get ideas for a birthday.`, ['🛒','🗓️','🍽️','📱','🎂','💡'], `Example: "Make a weekly shopping list for a family of four on a budget."`, '🛍️ Try this prompt');

slide(4, 'Creative uses and work', `<b>Creative:</b> make a picture of a garden, brainstorm ideas, outline a presentation.<br><br><b>Work and career:</b> improve a resume (without adding anything untrue), understand a job posting, practice interview questions.`, ['🎨','🖼️','📊','💼','📄','🎤'], `Never claim skills or experience that are not yours. AI helps you say true things well.`, '✅ Stay honest');

wslide(4, 'Which tool for the job?', `Match each job to the best kind of AI tool.`,
  W.match('Job and tool', [['Understand a confusing letter','Assistant (Chat)'],['Check where a fact comes from','Research AI with sources'],['Learn from my own notes','Document AI (like NotebookLM)'],['Say "hello" in another language','Translation AI'],['Create a picture','Image generation']]),
  `Compare two tools for the same job. Different answers are a reason to check.`, '🔍 Compare');

wslide(4, 'AI safety: what is safe to type?', `Sort what you may type into an AI tool.`,
  W.sorter('Safe to type?', [{n:'✅ OK',c:'#23a455'},{n:'🚫 Never',c:'#e0344f'}], [
    {t:'A question about how interest rates work', b:0, why:'General questions are fine.'},
    {t:'My bank card number', b:1, why:'Never type card or bank numbers.'},
    {t:'A made-up sample letter for practice', b:0, why:'Made-up examples are safe.'},
    {t:'My password', b:1, why:'Passwords stay private.'},
    {t:'A photo of my passport or ID', b:1, why:'Never upload ID documents.'},
    {t:'My medical records or a private legal paper', b:1, why:'Do not upload confidential documents.'}]),
  `AI companies may keep what you type. Treat it like a public place.`, '🔒 Be careful');

wslide(4, 'AI safety: true or false', `Answer each one.`,
  W.tf('Safety rules', [
    {t:'AI answers are always correct.', a:false, why:'AI can be wrong with confidence.'},
    {t:'A voice on the phone sounding like my relative may still be a fake.', a:true, why:'Scammers can copy voices. Call back on a number you know.'},
    {t:'For health, legal and money decisions, a professional makes the final decision.', a:true, why:'AI can help you prepare questions.'},
    {t:'I should send an AI-written email without reading it.', a:false, why:'Always read and check first.'},
    {t:'Important facts should be checked on a trusted website.', a:true, why:'Use an official or trusted source.'}]));

wslide(4, 'Your real-life task', `Choose a real task (no private information) and finish this checklist with your helper nearby.`,
  W.check('My AI mission', ['I wrote a clear prompt (what, who for, how).','I read the answer and asked <b>one follow-up</b>.','I <b>checked one important fact</b> with a trusted source.','I decided what to <b>use or change</b>.','I did <b>not</b> type any private information.']),
  `Ideas: write an email to a school or landlord, understand a made-up bill, plan a week of meals, practice for an interview.`, '💡 Ideas');

wslide(4, 'Session 3 quiz', `One last quiz.`,
  W.quizset('🧠 Final quiz', [
    {q:'What should you do before sending an AI-written email?', o:['Read and edit it','Send it fast','Add private info'], a:0, why:'You are responsible for what you send.'},
    {q:'Who makes the final decision on health or money matters?', o:['A qualified professional (with you)','The AI','A stranger online'], a:0, why:'AI helps you prepare. People decide.'},
    {q:'What should you never type into an AI tool?', o:['A general question','A password or bank number','A made-up example'], a:1, why:'Keep private information out.'}]));

add(Object.assign({ch:4}, handout(3, {ch:4, title:'Using AI in Everyday Life, Safely',
  words:[['Draft','A first version you check and change'],['Summarize','Make something shorter'],['Verify','Check with a trusted source'],['Confidential','Private and not for sharing']],
  remember:['Read and change every AI draft.','Check important facts with a trusted source.','No passwords, bank cards, ID numbers or private documents.','Professionals decide health, legal and money matters.'],
  qs:['Write the task you chose, and the prompt you used.','What did you check, and where?','Which AI safety rule is most important for you?'],
  quiz:[{q:'It is OK to type…',o:['A general question','My password','My ID photo'],a:0},{q:'A voice on the phone sounds like a relative asking for money. Do you…',o:['Send money at once','Hang up and call them back on a known number','Share your PIN'],a:1},{q:'AI answers should be…',o:['Checked','Trusted always','Ignored always'],a:0}],
  hw:['Use AI once this week on a real task with no private information.','Write down the prompt, the answer you used and one thing you checked.','Tell a friend one AI safety rule.']})));

/* ===== FINISH ===== */
chap(5, `You finished the course! You can use a computer and the internet, you understand AI and you know how to use it safely.`, ['3 sessions','Certificate']);
add(certSlide(5, {line:'learning computer and internet basics, understanding artificial intelligence and using it <b>safely in everyday life</b>.', icons:['💻','🌍','🤖','✍️','🛡️']}));
