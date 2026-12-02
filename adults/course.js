/* Adults: Digital Foundations and AI. Written for learners with little or no computer experience. */

/* ===== WELCOME ===== */
add({ch:0, lay:'hero', title:'Digital Foundations and AI for Adults',
  text:`A friendly, step-by-step course from the <b>Eritrean Community New Generation Association (ECNGA)</b>.<br><br>First you learn the <b>basics</b> of computers and the internet. Then you learn what <b>artificial intelligence</b> is and how to use it safely in everyday life.`,
  tipT:'😊 No experience needed', tip:`Go at your own pace. You cannot break anything by clicking here. Ask your instructor or helper whenever you like.`,
  art:() => scene('💻', ['🌍','✉️','🤖','🛡️','📱','⭐'], 130)});

slide(0, 'How to use this course', `Press the big green <b>Next</b> button to go on, and <b>Back</b> to go back.<br><br>Press <b>🔊 Read to me</b> to hear a page read out loud. Press <b>A+</b> to make the words bigger.`, ['👆','◀','▶','🔊','🔠'], `The arrow keys <b>◀ ▶</b> on the keyboard also move between pages.`, '⌨️ Keyboard shortcut');

slide(0, 'Your 3 sessions', `<b>Session 1:</b> Computer and internet basics, digital footprint, scams and security.<br><b>Session 2:</b> Understanding AI and the tools you can try.<br><b>Session 3:</b> Using AI in daily life, safely.<br><br>At the end you receive a <b>certificate</b>.`, ['🏆','1️⃣','2️⃣','3️⃣','📜','🎉'], `Each session ends with one <b>handout</b> you can fill in and print.`, '📄 Handouts');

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

/* ===== SESSION 2 ===== */
chap(2, `Artificial intelligence is already around you. Let us learn what it is, what tools exist, and how to talk to one.`, ['What is AI?','AI around you','AI tools','Types of AI','Your first prompt']);

slide(2, 'What is artificial intelligence?', `<b>Artificial intelligence (AI)</b> means computer programs that can do jobs that usually need human thinking: understanding speech, recognizing pictures, translating, writing.<br><br>AI learned from a very large number of examples.`, ['🤖','🧠','💬','🖼️','🌍','📚'], `Think of AI as a very well-read assistant. It is fast and helpful, but it can make mistakes with confidence. <b>You are the boss.</b>`, '🧠 Think of it like this');

slide(2, 'Normal software and AI', `A <b>calculator</b> follows fixed rules and always gives the same answer.<br><br><b>AI</b> finds patterns in many examples, so it can answer many kinds of questions and even <b>create</b> new text and pictures. That is called <b>generative AI</b>.`, ['🧮','🤖','✍️','🎨','🎬','🎙️'], `You ask in your own words. That request is called a <b>prompt</b>.`, '💬 What is a prompt?');

wslide(2, 'AI in your daily life', `You may use AI already. Tap each example: is it AI?`,
  W.sorter('AI or not?', [{n:'🤖 Uses AI',c:'#7c4dff'},{n:'⚙️ Normal rules',c:'#4f5578'}], [
    {t:'Your phone\'s voice assistant answering a question', b:0, why:'It understands your speech with AI.'},
    {t:'A pocket calculator', b:1, why:'It follows fixed rules.'},
    {t:'A map app choosing the fastest route today', b:0, why:'It predicts traffic with AI.'},
    {t:'Spam filter moving junk email away', b:0, why:'AI learns what spam looks like.'},
    {t:'A light switch', b:1, why:'No AI at all.'},
    {t:'A translator app turning speech into another language', b:0, why:'AI translates.'}]),
  `AI also helps in healthcare, banks, schools and shops.`, '🏥 Everywhere');

slide(2, 'How AI affects life', `<b>School:</b> tutoring, translation, practice.<br><b>Work:</b> drafting, scheduling, customer service.<br><b>Communication:</b> translating messages.<br><b>Health:</b> helps doctors read scans. People still decide.<br><b>Daily life:</b> reminders, directions, shopping help.`, ['🎓','💼','💬','🏥','🛒','📍'], `AI helps people. It should not replace your own judgment.`, '🤝 Helper, not boss');

wslide(2, 'Meet the AI assistants', `There is not just one AI. Match each tool to what it is generally known for. <i>Tools and features change, so your instructor will show what is available today.</i>`,
  W.match('Tool and strength', [['ChatGPT','General questions, writing, explaining'],['Google Gemini','Works with Google services'],['Microsoft Copilot','Everyday help in Windows and Microsoft apps'],['Claude','Writing and explaining, long documents'],['Perplexity','Research answers that show sources'],['NotebookLM','Learning from documents you give it']]),
  `You do not need to learn them all. Try one or two.`, '🧭 Start small');

wslide(2, 'Types of AI tools', `AI is more than chat. Match the job to the kind of tool.`,
  W.match('Job and tool type', [['Make a picture from words','Image generation'],['Turn speech into text','Voice and audio AI'],['Change English to another language','Translation AI'],['Draft a slide outline','Productivity AI'],['Find and summarize information','Research AI']]),
  `Others include video creation and AI-powered search.`, '🎬 There is more');

vslide(2, 'A weak prompt and a strong prompt', `The same assistant gives very different answers. The difference is <b>your instructions</b>.<ul><li><b>Weak:</b> short and vague. The answer is generic.</li><li><b>Strong:</b> says who it is for, what you want, and how it should look.</li><li>If the answer is not right, <b>reply and ask for a change</b>. It is a conversation.</li></ul>`,
  PH.ai([{u:1,t:'<b>Weak:</b> write about a meeting'},{t:'Meetings are gatherings where people discuss topics…'}]) + '<div style="height:12px"></div>' + PH.ai([{u:1,t:'<b>Strong:</b> Write a friendly 5-line email to my church team. Remind them the meeting is Saturday at 10 AM in the hall. Ask them to bring chairs.'},{t:'Hello team, a quick reminder that we meet this Saturday at 10 AM in the hall. Please bring a chair if you can. Thank you!'}]),
  `Check every answer yourself before you use it. AI can make mistakes.`, '✅ Always check', 'Made-up examples of a prompt and a reply');

wslide(2, 'Writing a good prompt', `A good prompt says <b>what you want</b>, <b>who it is for</b> and <b>how you want it</b>. Which prompt is better?`,
  W.sorter('Good or weak prompt?', [{n:'✅ Good prompt',c:'#23a455'},{n:'🤷 Too vague',c:'#e0344f'}], [
    {t:'"Tell me about taxes."', b:1, why:'Too broad. Say what you need.'},
    {t:'"Explain what a tax refund is in simple words, in 5 short points."', b:0, why:'Clear, simple and in a format.'},
    {t:'"Write email."', b:1, why:'Who is it to? What about?'},
    {t:'"Write a polite email to my landlord asking to fix a leaking sink. I am free on weekday evenings."', b:0, why:'Clear task, tone and details.'}]),
  `Follow-ups help: "Make it shorter", "Explain it more simply", "Give an example".`, '🔁 Follow-ups');

wslide(2, 'Try it yourself', `Open an AI assistant your instructor chose and do these steps.`,
  W.check('Your first conversation', ['Ask: <b>"What is artificial intelligence? Explain it like I am new to computers."</b>','Ask a follow-up: <b>"Give me two everyday examples."</b>','Ask: <b>"Make the explanation shorter."</b>','Ask for a message: <b>"Write a short thank-you note to a friend who helped me move."</b>','Never type a password, bank number or ID number.']),
  `If an AI answer looks wrong, ask again, or check a trusted website.`, '⚠️ Check it');

wslide(2, 'Session 2 quiz', `Show what you learned.`,
  W.quizset('🧠 Quick quiz', [
    {q:'What is a prompt?', o:['The question or instruction you type','A kind of password','A printer'], a:0, why:'It is what you ask the AI.'},
    {q:'Which tool is known for showing sources in research answers?', o:['Perplexity','A calculator','A spreadsheet'], a:0, why:'Perplexity is built for research with sources.'},
    {q:'Can AI make mistakes?', o:['Yes, so check important facts','No, never','Only on Mondays'], a:0, why:'Always check important facts.'},
    {q:'Which is NOT a kind of AI tool?', o:['Image generation','Translation','A light bulb'], a:2, why:'A light bulb has no AI.'}]));

add(Object.assign({ch:2}, handout(2, {ch:2, title:'Understanding AI and AI Tools',
  words:[['AI','Computer programs that do tasks needing human-like thinking'],['Generative AI','AI that creates text, pictures, audio or video'],['Prompt','What you type to ask AI'],['Assistant','A chat tool you can talk to']],
  remember:['A good prompt says what, who for and how.','Ask follow-ups to improve answers.','AI can be wrong. Check important facts.','Never type passwords, bank numbers or ID numbers.'],
  qs:['Where have you already used AI?','Write one prompt you would like to try.','Which kind of AI tool would help you most, and why?'],
  quiz:[{q:'Generative AI can…',o:['Create new text or pictures','Only add numbers','Charge a phone'],a:0},{q:'A weak prompt is…',o:['"Tell me about taxes."','"Explain taxes in 5 simple points."','A prompt with details'],a:0},{q:'Who is the boss?',o:['You','The AI','The Wi-Fi'],a:0}],
  hw:['Ask an AI assistant one question about something you want to know.','Try the follow-up "Explain it more simply."','Write down whether you trust the answer and why.']})));

/* ===== SESSION 3 ===== */
chap(3, `Now use AI for real jobs: messages, learning, daily life, creative ideas and work. And do it safely.`, ['Communication','Learning','Daily life','Creative','Work','Safety']);

slide(3, 'Communication with AI', `AI can <b>draft emails</b>, <b>fix grammar</b>, <b>translate</b> a message, and <b>explain a confusing letter</b> in simple words.<br><br>Always <b>read and change</b> the draft before you send it.`, ['✉️','✍️','🌍','📃','👀','✅'], `Example: "Write a polite email to my landlord asking to fix a leaking sink."`, '💬 Try this prompt');

slide(3, 'Learning with AI', `Ask AI to <b>explain</b> a topic, <b>summarize</b> an article, give you <b>new vocabulary</b>, or <b>practice English</b> with you one question at a time.`, ['📚','🧠','🗣️','📝','🎓','💬'], `Example: "Practice English with me. Ask one question at a time and correct my answers kindly."`, '🗣️ English practice');

slide(3, 'Everyday life with AI', `Plan a week of meals, make a shopping list, organize a schedule, compare two phone plans, or get ideas for a birthday.`, ['🛒','🗓️','🍽️','📱','🎂','💡'], `Example: "Make a weekly shopping list for a family of four on a budget."`, '🛍️ Try this prompt');

slide(3, 'Creative uses and work', `<b>Creative:</b> make a picture of a garden, brainstorm ideas, outline a presentation.<br><br><b>Work and career:</b> improve a resume (without adding anything untrue), understand a job posting, practice interview questions.`, ['🎨','🖼️','📊','💼','📄','🎤'], `Never claim skills or experience that are not yours. AI helps you say true things well.`, '✅ Stay honest');

wslide(3, 'Which tool for the job?', `Match each job to the best kind of AI tool.`,
  W.match('Job and tool', [['Understand a confusing letter','Assistant (Chat)'],['Check where a fact comes from','Research AI with sources'],['Learn from my own notes','Document AI (like NotebookLM)'],['Say "hello" in another language','Translation AI'],['Create a picture','Image generation']]),
  `Compare two tools for the same job. Different answers are a reason to check.`, '🔍 Compare');

wslide(3, 'AI safety: what is safe to type?', `Sort what you may type into an AI tool.`,
  W.sorter('Safe to type?', [{n:'✅ OK',c:'#23a455'},{n:'🚫 Never',c:'#e0344f'}], [
    {t:'A question about how interest rates work', b:0, why:'General questions are fine.'},
    {t:'My bank card number', b:1, why:'Never type card or bank numbers.'},
    {t:'A made-up sample letter for practice', b:0, why:'Made-up examples are safe.'},
    {t:'My password', b:1, why:'Passwords stay private.'},
    {t:'A photo of my passport or ID', b:1, why:'Never upload ID documents.'},
    {t:'My medical records or a private legal paper', b:1, why:'Do not upload confidential documents.'}]),
  `AI companies may keep what you type. Treat it like a public place.`, '🔒 Be careful');

wslide(3, 'AI safety: true or false', `Answer each one.`,
  W.tf('Safety rules', [
    {t:'AI answers are always correct.', a:false, why:'AI can be wrong with confidence.'},
    {t:'A voice on the phone sounding like my relative may still be a fake.', a:true, why:'Scammers can copy voices. Call back on a number you know.'},
    {t:'For health, legal and money decisions, a professional makes the final decision.', a:true, why:'AI can help you prepare questions.'},
    {t:'I should send an AI-written email without reading it.', a:false, why:'Always read and check first.'},
    {t:'Important facts should be checked on a trusted website.', a:true, why:'Use an official or trusted source.'}]));

wslide(3, 'Your real-life task', `Choose a real task (no private information) and finish this checklist with your helper nearby.`,
  W.check('My AI mission', ['I wrote a clear prompt (what, who for, how).','I read the answer and asked <b>one follow-up</b>.','I <b>checked one important fact</b> with a trusted source.','I decided what to <b>use or change</b>.','I did <b>not</b> type any private information.']),
  `Ideas: write an email to a school or landlord, understand a made-up bill, plan a week of meals, practice for an interview.`, '💡 Ideas');

wslide(3, 'Session 3 quiz', `One last quiz.`,
  W.quizset('🧠 Final quiz', [
    {q:'What should you do before sending an AI-written email?', o:['Read and edit it','Send it fast','Add private info'], a:0, why:'You are responsible for what you send.'},
    {q:'Who makes the final decision on health or money matters?', o:['A qualified professional (with you)','The AI','A stranger online'], a:0, why:'AI helps you prepare. People decide.'},
    {q:'What should you never type into an AI tool?', o:['A general question','A password or bank number','A made-up example'], a:1, why:'Keep private information out.'}]));

add(Object.assign({ch:3}, handout(3, {ch:3, title:'Using AI in Everyday Life, Safely',
  words:[['Draft','A first version you check and change'],['Summarize','Make something shorter'],['Verify','Check with a trusted source'],['Confidential','Private and not for sharing']],
  remember:['Read and change every AI draft.','Check important facts with a trusted source.','No passwords, bank cards, ID numbers or private documents.','Professionals decide health, legal and money matters.'],
  qs:['Write the task you chose, and the prompt you used.','What did you check, and where?','Which AI safety rule is most important for you?'],
  quiz:[{q:'It is OK to type…',o:['A general question','My password','My ID photo'],a:0},{q:'A voice on the phone sounds like a relative asking for money. Do you…',o:['Send money at once','Hang up and call them back on a known number','Share your PIN'],a:1},{q:'AI answers should be…',o:['Checked','Trusted always','Ignored always'],a:0}],
  hw:['Use AI once this week on a real task with no private information.','Write down the prompt, the answer you used and one thing you checked.','Tell a friend one AI safety rule.']})));

/* ===== FINISH ===== */
chap(4, `You finished the course! You can use a computer and the internet, you understand AI and you know how to use it safely.`, ['3 sessions','Certificate']);
add(certSlide(4, {line:'learning computer and internet basics, understanding artificial intelligence and using it <b>safely in everyday life</b>.', icons:['💻','🌍','🤖','✍️','🛡️']}));
