/* Adults: Digital Foundations and AI. Written for learners with little or no computer experience. */

/* ===== WELCOME ===== */
add({ch:0, lay:'hero', title:'Digital Foundations and AI for Adults',
  text:`A friendly, step-by-step course from the <b>Eritrean Community New Generation Association (ECNGA)</b>.<br><br>First you learn the <b>basics</b> of computers and the internet. Then you learn what <b>artificial intelligence</b> is and how to use it safely in everyday life.`,
  tipT:'😊 No experience needed', tip:`Go at your own pace. You cannot break anything by clicking here. Ask your instructor or helper whenever you like.`,
  art:() => scene('💻', ['🌍','✉️','🤖','🛡️','📱','⭐'], 130)});

slide(0, 'How to use this course', `Press the big green <b>Next</b> button to go on, and <b>Back</b> to go back.<br><br>Press <b>🔊 Read to me</b> to hear a page read out loud. Press <b>A+</b> to make the words bigger.`, ['👆','◀','▶','🔊','🔠'], `The arrow keys <b>◀ ▶</b> on the keyboard also move between pages.`, '⌨️ Keyboard shortcut');

slide(0, 'Your 3 sessions', `<b>Session 1:</b> Computer and internet basics.<br><b>Session 2:</b> Understanding AI and the tools you can try.<br><b>Session 3:</b> Using AI in daily life, safely.<br><br>At the end you receive a <b>certificate</b>.`, ['🏆','1️⃣','2️⃣','3️⃣','📜','🎉'], `Each session ends with one <b>handout</b> you can fill in and print.`, '📄 Handouts');

/* ===== SESSION 1 ===== */
chap(1, `Let us start at the very beginning: the parts of a computer, how to use it, and how to use the internet safely.`, ['Computer parts','Mouse and keyboard','Desktop and files','The internet','Searching','Email','Staying safe']);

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

wslide(1, 'Session 1 quiz', `Show what you learned.`,
  W.quizset('🧠 Quick quiz', [
    {q:'What does a browser do?', o:['Lets you visit websites','Prints letters','Charges the phone'], a:0, why:'Chrome, Edge and Safari are browsers.'},
    {q:'How do you usually open an icon on the desktop?', o:['One click','Double-click','Shake the mouse'], a:1, why:'Double-click opens most icons.'},
    {q:'Which is a warning sign in an email?', o:['"Act now or lose your account!"','A friendly hello from a relative','A newsletter you signed up for'], a:0, why:'Urgency is a trick.'}]));

add(Object.assign({ch:1}, handout(1, {ch:1, title:'Computer and Internet Basics',
  words:[['Desktop','The main screen where icons live'],['File','A saved item such as a letter'],['Folder','Holds files together'],['Browser','A program for visiting websites'],['Search engine','Finds websites for you'],['Email','A message sent electronically']],
  remember:['One click chooses. Double-click opens.','To search: browser, search box, type, Enter.','Choose results that are not marked Ad.','If a message rushes you or asks for a password, do not click.'],
  qs:['Write one thing you want to learn to do on a computer.','Write the web address or name of one useful website you found.','What are two signs that an email may be unsafe?'],
  quiz:[{q:'A search engine is…',o:['A website that finds other websites','A kind of printer','A password'],a:0},{q:'A folder holds…',o:['Files','Electricity','Passwords'],a:0},{q:'Official US government sites usually end in…',o:['.gov','.fun','.xyz'],a:0}],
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

wslide(1, 'Spot the fake email', `Practice on a real-looking scam email. <b>Tap the underlined parts.</b>`,
  W.spot('Find the red flags', PH.email(`${fl(0,'Bank Security Team &lt;alerts@bank-verify.example&gt;')}`, `${fl(1,'Action required: account suspended')}`, `Dear customer,<br>Your account is suspended. ${fl(2,'Confirm your PIN and card number')} to restore access.<br><span class="btn">Restore access</span><br><small>${fl(3,'Sent to many people: no name used')}</small>`, {url:'bad', lock:false}), [
    ['Sender does not match.','The address is not from the bank\'s real website.'],
    ['Pressure.','"Suspended" is meant to make you rush.'],
    ['Asks for private details.','A bank never asks for your PIN or full card number by email.'],
    ['No personal name.','"Dear customer" is a sign of a mass message.']], {cap:'A made-up email for teaching.'}),
  `When unsure, call the number printed on your bank card.`, '☎️ Call the card number');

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
