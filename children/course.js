/* Children (ages 7 to 11): Computer Basics for Kids. No AI content in this course. */

/* ===== WELCOME ===== */
add({ch:0, lay:'hero', title:'Computer Basics for Kids',
  text:`A fun course for ages 7 to 11, from the <b>Eritrean Community New Generation Association (ECNGA)</b>.<br><br>You will learn what a computer is, how it works, how to use one, how to <b>code</b>, and how to stay <b>safe and kind online</b>.`,
  tipT:'😊 No experience needed', tip:`Go at your own pace. You cannot break anything here. Every button in this course is safe to press.`,
  art:() => scene('🖥️', ['⌨️','🖱️','🌍','🛡️','⭐','😀'], 130)});

slide(0, 'How to use this course', `Press the big green <b>Next</b> button to go forward, and <b>Back</b> to go back.<br><br>Press <b>🔊 Read to me</b> to hear a slide out loud. Press <b>A+</b> for bigger words.`, ['👆','◀','▶','🔊','🔠'], `The arrow keys <b>◀ ▶</b> on the keyboard move between slides too.`, '⌨️ Keyboard shortcut');

slide(0, 'Your 4 sessions', `<b>Session 1:</b> Meet the computer.<br><b>Session 2:</b> The internet and finding answers.<br><b>Session 3:</b> Staying safe and kind online.<br><b>Session 4:</b> How computers think, and coding.<br><br>At the end you get a <b>certificate</b> with your name on it!`, ['🏆','1️⃣','2️⃣','3️⃣','4️⃣','📜'], `Each session ends with a <b>handout</b> you can fill in and print.`, '📄 Handouts');

/* ===== SESSION 1 ===== */
chap(1, `What is a computer? What are its parts? Let us learn to click, type and open things.`, ['Technology','Devices','The parts','Mouse','Typing','Apps and websites']);

slide(1, 'What is technology?', `<b>Technology</b> is a tool that people made to help them do something.<br><br>A pencil is technology. A bicycle is technology. A computer is technology too.`, ['💡','✏️','🚲','📱','🖥️','🚗'], `A computer is a <b>helper machine</b>. You tell it a job and it does it very fast.`, '🧠 Think of it like this');

wslide(1, 'Match the device', `Tap a device on the left, then tap what it is best for on the right.`,
  W.match('Match each one', [['🖥️ Computer','Big jobs and typing'],['📱 Phone','Calls and messages'],['📟 Tablet','Touch and draw'],['🎮 Game console','Playing games on the TV']]),
  `A computer, a tablet and a phone can all go on the internet.`, '🌟 Fun fact');

slide(1, 'The parts of a computer', `The <b>monitor</b> is the screen that shows pictures.<br>The <b>keyboard</b> has letter buttons for typing.<br>The <b>mouse</b> moves the arrow and clicks.<br>The <b>computer box</b> is the brain.`, ['🖥️','⌨️','🖱️','💻','🔊','🎧'], `A laptop has all of these parts in one small folding box.`, '💻 Laptops');

wslide(1, 'Which part does what?', `Match the part to its job.`,
  W.match('Parts and jobs', [['🖥️ Monitor','Shows the picture'],['⌨️ Keyboard','Types letters'],['🖱️ Mouse','Moves the arrow'],['🔊 Speakers','Make sound']]),
  `Say each part out loud as you match it.`, '🗣️ Try this');

wslide(1, 'Click practice', `The <b>left button</b> on the mouse means <b>choose</b>. Click the moving star <b>5 times</b>.<br><br>Hold the mouse gently. Do not lift it.`,
  W.target('⭐ Click the star!', 5, false), `Click gently, not hard. Nothing will break.`, '🖱️ Mouse tip');

wslide(1, 'Double-click practice', `A <b>double-click</b> is two quick clicks. We use it to <b>open</b> things.<br><br>Double-click the star <b>3 times</b>.`,
  W.target('⭐⭐ Double-click the star!', 3, true), `Too slow? Click, click, a bit faster. You can do it!`, '😊 Keep trying');

wslide(1, 'Typing practice', `The keyboard has <b>Space</b> (a gap between words), <b>Enter</b> (a new line), <b>Backspace</b> (rubs out a mistake) and <b>Shift</b> (capital letters).<br><br>Type your <b>first name</b> in the box!`,
  W.typer('✍️ Type your name', 'Click here and type', '👏 Great typing!'), `Do not hold a key down. It types a long row of letters. If you make a mistake, press <b>Backspace</b>.`, '⌨️ Typing tip');

wslide(1, 'App or website?', `An <b>app</b> lives on your device, like a drawing app. A <b>website</b> is a place you visit on the internet, like a library. Sort each one.`,
  W.sorter('Which is it?', [{n:'📱 App',c:'#2f80ed'},{n:'🌍 Website',c:'#ff8a00'}], [
    {t:'A drawing program on my tablet', b:0, why:'It lives on the tablet.'},
    {t:'A museum page you open in the browser', b:1, why:'You visit it online.'},
    {t:'A calculator on my phone', b:0, why:'It is an app on the phone.'},
    {t:'A page about animals on the internet', b:1, why:'You go to it with a browser.'}]),
  `Websites need the internet. Many apps work without it.`, '💡 Good to know');

wslide(1, 'Session 1 true or false', `Show what you remember!`,
  W.tf('True or false?', [
    {t:'A mouse is an animal that lives inside the computer.', a:false, why:'The mouse is a tool you hold.'},
    {t:'The keyboard helps us type words.', a:true, why:'Yes, it has the letters.'},
    {t:'A tablet is a kind of technology.', a:true, why:'Yes! So is a pencil.'},
    {t:'We double-click to open an app.', a:true, why:'Two quick clicks opens things.'},
    {t:'A pencil is not technology.', a:false, why:'A pencil is a tool people made. It is technology.'}]));

add(Object.assign({ch:1}, handout(1, {ch:1, title:'Meet the Computer',
  words:[['Technology','A tool people made to help them'],['Monitor','The screen'],['Keyboard','Letter buttons for typing'],['Mouse','Moves the arrow and clicks'],['App','A program on your device'],['Website','A place you visit on the internet']],
  remember:['Click once to choose.','Double-click to open.','Backspace rubs out a mistake.','You cannot break the computer by clicking.'],
  qs:['Name three pieces of technology you can find at home.','What is the mouse used for?','What is one thing you want to learn to do on a computer?'],
  quiz:[{q:'Which part shows the pictures?',o:['Monitor','Keyboard','Mouse'],a:0},{q:'How do you open an app?',o:['Double-click','Shout at it','Shake it'],a:0},{q:'Which key rubs out a mistake?',o:['Space','Backspace','Enter'],a:1}],
  hw:['Find three technology tools at home and draw or write them.','Ask a family member what they use a computer or phone for.','Practice typing your name on a computer or tablet.']})));

/* ===== SESSION 2 ===== */
chap(2, `The internet connects computers all over the world. Let us learn to use it to find answers.`, ['The internet','Browser','Search','Good websites','Checking facts']);

slide(2, 'What is the internet?', `The <b>internet</b> is millions of computers all over the world, <b>connected together</b>, so they can share messages, pictures and videos.<br><br>It is like a giant web!`, ['🌍','💻','📱','🏠','🏫','🏥'], `Think of it like roads between every computer. Websites are houses on the roads.`, '🛣️ Think of it like this');

slide(2, 'The browser', `A <b>browser</b> is the window we use to visit websites. Chrome, Edge and Safari are browsers.<br><br>A <b>search engine</b> is a helper that finds pages for us.`, ['🪟','🧭','🔎','🌐','🧩','⭐'], `The browser is the car. The search engine is the map.`, '🚗 Think of it like this');

wslide(2, 'How to search', `Follow the steps. Tap the button to see each one.`,
  W.steps('🔎 Searching in 4 steps', ['Open the <b>browser</b>.','Click the <b>search box</b>.','Type your question, like <b>how tall is a giraffe</b>.','Press <b>Enter</b> and read the answers.']),
  `If a result says <b>Ad</b>, it is selling something. Pick a result without that word.`, '⚠️ Careful');

vslide(2, 'Parts of a browser window', `Look at the picture. Every browser has the same parts.<ul><li>The <b>address bar</b> at the top shows the name of the website.</li><li>The <b>padlock</b> 🔒 means the connection is private. It does <b>not</b> mean the site is honest.</li><li>The <b>search box</b> is where you type what you want to find.</li><li>The <b>tabs</b> let you keep many pages open.</li></ul>`,
  PH.win('www.example-school.org', `<div style="font-size:1.4em;font-weight:800;margin-bottom:6px">Example School Library</div><div style="background:#f1f3f8;border-radius:999px;padding:8px 16px;margin:8px 0">🔍 Search for a book…</div><div class="btn">Search</div><div>📚 New books · 🧒 Kids corner · 📅 Events</div>`, {url:'good'}),
  `Always read the address bar before you type anything private.`, '🔎 Read the address', 'A browser window. This website is made up for teaching.');

vslide(2, 'A pop-up that wants you to click', `Sometimes a big box jumps onto the screen. It says you <b>won</b> something. It is trying to trick you.<ul><li>You did not enter a contest, so you cannot win one.</li><li>Do <b>not</b> click the big button.</li><li>Do <b>not</b> type your name, age or address.</li><li>Close it, or <b>tell a grown-up</b> right away.</li></ul>`,
  PH.win('www.free-prizes-now.example', `<div style="text-align:center;padding:6px"><div style="font-size:2em">🎉🎁🎉</div><div style="font-size:1.35em;font-weight:900;color:#e0344f">YOU WON A FREE TABLET!</div><div style="margin:6px 0">Click now. Only 2 minutes left!</div><div class="btn" style="background:#e0344f">CLAIM MY PRIZE</div></div>`, {url:'bad', lock:false}),
  `A good rule: if it is a surprise prize, it is a trick. Stop, close it, tell.`, '🛑 Stop, Close, Tell', 'A tricky pop-up (a teaching example)');

wslide(2, 'Good website or not?', `Some websites are great. Some are tricky. Sort each clue.`,
  W.sorter('What kind of clue is it?', [{n:'✅ Good website',c:'#23a455'},{n:'⚠️ Be careful',c:'#e53965'}], [
    {t:'Run by a museum, school or library', b:0, why:'Real groups are usually trustworthy.'},
    {t:'Pop-ups and lots of ads everywhere', b:1, why:'Too many ads is a warning sign.'},
    {t:'Other websites say the same thing', b:0, why:'When sites agree, it is more likely true.'},
    {t:'Asks for your name and address', b:1, why:'Never share private information.'},
    {t:'Says wild things like "Elephants can fly!"', b:1, why:'Wild claims need checking.'}]),
  `Always check an answer on a <b>second website</b>.`, '🕵️ Be a detective');

wslide(2, 'Fact detective', `Is it a fact or a trick? Decide.`,
  W.tf('Fact or trick?', [
    {t:'The internet is one giant computer.', a:false, why:'It is many computers connected together.'},
    {t:'If a website says it, it must be true.', a:false, why:'Not everything online is true.'},
    {t:'A browser lets us look at websites.', a:true, why:'Yes! It is our window.'},
    {t:'It is smart to check an answer on a second website.', a:true, why:'Yes. That is how detectives do it.'}]));

wslide(2, 'Session 2 quiz', `Pick the best answer.`,
  W.quizset('🧠 Quick quiz', [
    {q:'What do you use to visit websites?', o:['A browser','A keyboard','A speaker'], a:0, why:'The browser is the window to the internet.'},
    {q:'Which is a good clue for a good website?', o:['It has lots of pop-ups','A real group runs it','It asks for your address'], a:1, why:'Real groups like museums and libraries are a good clue.'},
    {q:'What should you do with a surprising fact?', o:['Believe it at once','Check a second website','Ignore it forever'], a:1, why:'Checking is a detective habit.'}]));

add(Object.assign({ch:2}, handout(2, {ch:2, title:'The Internet and Finding Answers',
  words:[['Internet','Millions of computers connected together'],['Browser','The window we use to visit websites'],['Search engine','A helper that finds pages'],['Website','A place on the internet'],['Ad','A message that wants to sell you something']],
  remember:['Open the browser, type your question, press Enter.','Check answers on two websites.','Good clues: real group, easy to read, others agree.','Be careful: lots of ads, asks for your name, wild claims.'],
  qs:['Write a question you want to look up.','What website did you use and did a second website agree?','Write one clue that a website is not a good one.'],
  quiz:[{q:'What does a search engine do?',o:['Finds pages for us','Makes the Wi-Fi','Prints pages'],a:0},{q:'What does the word Ad mean?',o:['A fact','Something that wants to sell you something','A game'],a:1},{q:'How can you check an answer?',o:['Ask the same site again','Find a second website','Guess'],a:1}],
  hw:['With a grown-up, look up one question you wonder about.','Write the answer and where you found it.','Ask the grown-up if the website is a good one.']})));

/* ===== SESSION 3 ===== */
chap(3, `The internet is mostly wonderful. A few simple habits keep you safe, and keep you kind.`, ['Private information','Passwords','Stop, Close, Tell','Be kind']);

wslide(3, 'Traffic light: what can I share?', `Think of a traffic light. <b>Green</b> is OK to share. <b>Yellow</b> means ask a grown-up first. <b>Red</b> means never share online.`,
  W.sorter('Which color?', [{n:'🟢 Green: OK',c:'#23a455'},{n:'🟡 Yellow: Ask first',c:'#e09b00'},{n:'🔴 Red: Never',c:'#e0344f'}], [
    {t:'My favorite color', b:0, why:'A favorite color is safe to share.'},
    {t:'My home address', b:2, why:'Never share where you live.'},
    {t:'A photo of me', b:1, why:'Ask a grown-up before sharing photos.'},
    {t:'My password', b:2, why:'Only a parent or guardian can know it.'},
    {t:'My favorite animal', b:0, why:'Safe and fun!'},
    {t:'The name of my school', b:2, why:'It tells strangers where to find you.'},
    {t:'My phone number', b:2, why:'Keep it private.'}]),
  `<b>Private information</b> tells a stranger who you are or where to find you.`, '🔒 Private means private');

wslide(3, 'Make a strong password', `A password is the <b>secret key</b> to your treasure box. Follow the recipe.`,
  W.steps('🔑 Password recipe', ['Pick <b>three silly words</b>, like PurpleDinosaur-Eats-Pizza.','Add a <b>number</b> at the end.','Do <b>not</b> use your name, birthday or pet.','Tell <b>only</b> a parent or guardian.']),
  `Use a different password for different places.`, '🧩 Tip');

wslide(3, 'Stop, Close, Tell', `If a pop-up says <b>"You won a prize!"</b> or something online feels wrong, do the three steps. Tap each one.`,
  W.check('If something feels wrong…', ['<b>STOP</b>. Do not click or type anything.','<b>CLOSE</b> the page or app.','<b>TELL</b> a grown-up you trust.']),
  `You are never in trouble for telling. Telling is the smart thing to do.`, '💪 You are brave');

wslide(3, 'Safe or scam?', `Sort each message. Is it safe, or is it a trick?`,
  W.sorter('Safe or scam?', [{n:'✅ Safe',c:'#23a455'},{n:'🚫 Scam or trick',c:'#e53965'},{n:'🙋 Ask a grown-up',c:'#e09b00'}], [
    {t:'"You won a free tablet! Click here NOW!"', b:1, why:'Real prizes do not just appear.'},
    {t:'Your teacher shares a library website', b:0, why:'A teacher you know is trustworthy.'},
    {t:'A game chat asks, "What is your address?"', b:1, why:'Never share your address.'},
    {t:'A new app asks to be downloaded', b:2, why:'Always ask before downloading.'}]));

wslide(3, 'Be kind online', `The rule: if you would not say it <b>face to face</b>, do not type it.<br><br>If someone is unkind to you: <b>Stop, Close, Tell</b>. Do not reply.`,
  W.tf('Kind or unkind?', [
    {t:'Saying "Great job!" to a friend online is kind.', a:true, why:'Kind words feel good.'},
    {t:'It is fine to be mean online because nobody sees you.', a:false, why:'Real people read it and feel it.'},
    {t:'If someone is unkind, I tell a grown-up.', a:true, why:'Telling helps.'},
    {t:'I should reply to unkind messages with unkind words.', a:false, why:'Do not reply. Stop, Close, Tell.'}]),
  `Kindness online is just like kindness in real life.`, '❤️ Remember');

wslide(3, 'Session 3 quiz', `Show what you know about staying safe.`,
  W.quizset('🧠 Safety quiz', [
    {q:'Which one is private?', o:['My favorite color','My home address','My favorite animal'], a:1, why:'Addresses are always private.'},
    {q:'What are the three steps if something feels wrong?', o:['Stop, Close, Tell','Click, Share, Smile','Run, Hide, Wait'], a:0, why:'Stop, Close, Tell.'},
    {q:'Who can know your password?', o:['All my friends','A parent or guardian','Anyone who asks'], a:1, why:'Only a parent or guardian.'},
    {q:'A pop-up says you won a prize. What now?', o:['Click it fast','Stop, Close, Tell','Give your address'], a:1, why:'Pop-up prizes are tricks.'}]));

add(Object.assign({ch:3}, handout(3, {ch:3, title:'Staying Safe and Kind Online',
  words:[['Private information','Things that tell a stranger who you are or where you live'],['Password','A secret key to your account'],['Pop-up','A box that jumps onto the screen'],['Scam','A trick to get something from you']],
  remember:['Green: OK to share. Yellow: ask a grown-up. Red: never share.','Stop, Close, Tell.','Only a parent or guardian knows your password.','If I would not say it face to face, I do not type it.'],
  qs:['Write three things that are red and never shared.','Write your family\'s three safety rules for the computer.','What will you do if a message feels wrong?'],
  quiz:[{q:'Is your address green, yellow or red?',o:['Green','Yellow','Red'],a:2},{q:'What do you do if someone is unkind online?',o:['Reply the same way','Stop, Close, Tell','Ignore and keep playing'],a:1},{q:'A strong password is…',o:['Your name','Long and silly','1234'],a:1}],
  hw:['Make a Family Safety Rules poster with a grown-up.','Hang it near the family computer.','Teach one safety rule to someone at home.']})));

/* ===== SESSION 4: HOW COMPUTERS THINK, AND CODING ===== */
chap(4, `How does a computer really work? How did the internet begin? What is coding? Let us find out, and write our first programs.`, ['How it works','Binary','Internet history','What is coding','Robot game','Bugs','Computers help']);

slide(4, 'How a computer works', `A computer is a very fast helper that <b>follows instructions</b>.<br>It has four jobs:<br><b>1. Input:</b> it takes in what you type, click or say.<br><b>2. Process:</b> its brain, the CPU, thinks about it.<br><b>3. Output:</b> it shows the answer on the screen or speaker.<br><b>4. Store:</b> it saves your work to use later.`, ['🖥️','⌨️','🧠','🔊','💾','📥'], `A computer cannot think by itself. It only does what people told it to do.`, '🧠 Big idea');

wslide(4, 'Follow a key press', `What happens when you press the letter <b>A</b>? Tap to see each step.`,
  W.steps('🔑 A letter takes a trip', ['You press the <b>A</b> key. That is <b>input</b>.','The keyboard sends a tiny signal to the computer.','The <b>CPU</b> (the brain) works out which letter it was. That is <b>processing</b>.','The monitor shows <b>A</b> on the screen. That is <b>output</b>.','Save it, and the computer <b>stores</b> your work.']),
  `All of this happens in a tiny fraction of a second.`, '⚡ Super fast');

wslide(4, 'Input, process, output or store?', `Sort each one into the right job.`,
  W.sorter('Which job is it?', [{n:'📥 Input',c:'#2f80ed'},{n:'🧠 Process',c:'#7c4dff'},{n:'📤 Output',c:'#ff8a00'},{n:'💾 Store',c:'#23a455'}], [
    {t:'Typing on the keyboard', b:0, why:'You send something in.'},
    {t:'The CPU working out an answer', b:1, why:'Thinking is processing.'},
    {t:'A picture showing on the monitor', b:2, why:'The computer shows you something.'},
    {t:'Saving a drawing on the hard drive', b:3, why:'Saving keeps it for later.'},
    {t:'Clicking the mouse', b:0, why:'A click is input.'},
    {t:'Music from the speakers', b:2, why:'Sound is output.'}]),
  `Phones and tablets do the same four jobs.`, '📱 Same idea');

slide(4, 'Computers only know 0 and 1', `Inside, a computer is made of tiny switches. A switch is either <b>on</b> or <b>off</b>.<br><b>On</b> is written as <b>1</b>. <b>Off</b> is written as <b>0</b>.<br>This way of counting with only 0 and 1 is called <b>binary</b>.<br>Every picture, song and game is made of 0s and 1s!`, ['💡','1️⃣','0️⃣','🎵','🖼️','🎮'], `Binary means "two". There are only two numbers to use.`, '💡 Light switch idea');

slide(4, 'How binary counting works', `We use <b>lamps</b>. Each lamp has a value: <b>8, 4, 2, 1</b>.<br>Lamp on = 1. Lamp off = 0.<br>Add up the lamps that are on.<br>Example: lamps <b>4</b> and <b>1</b> on = 4 + 1 = <b>5</b>. In binary that is <b>0101</b>.`, ['8️⃣','4️⃣','2️⃣','1️⃣','➕','🔢'], `The numbers double each time: 1, 2, 4, 8, and so on.`, '✖️ Doubling');

wslide(4, 'Be a computer: binary lamps', `Tap the lamps to turn them on. Make each number in the challenge.`,
  W.bits('💡 Make the number', [3, 5, 9, 12, 15]),
  `Try making your age! The biggest number you can make with 4 lamps is 15.`, '🎯 Try this', 'spotl');

wslide(4, 'Binary quiz', `Show what you know about 0 and 1.`,
  W.quizset('🔢 Binary quiz', [
    {q:'What two digits does a computer use?', o:['0 and 1','1 and 2','5 and 10'], a:0, why:'Binary uses only 0 and 1.'},
    {q:'What does 1 mean?', o:['Off','On','Broken'], a:1, why:'1 is on, 0 is off.'},
    {q:'Lamps 2 and 1 are on. What number is that?', o:['2','3','4'], a:1, why:'2 + 1 = 3.'},
    {q:'Which lamps make 6?', o:['4 and 2','8 and 1','2 and 1'], a:0, why:'4 + 2 = 6.'}]));

slide(4, 'Internet and web: what is the difference?', `The <b>internet</b> is the huge network of computers all joined together. Think of it as the <b>roads</b>.<br>The <b>World Wide Web</b> is the websites you visit. Think of it as the <b>places</b> on those roads.<br>Email and video calls also travel on the internet.`, ['🛣️','🌍','🏠','✉️','📞','💻'], `You can use the internet without the web, for example when you send an email.`, '🗺️ Roads and places');

wslide(4, 'The story of the internet', `Tap to see how the internet grew, one step at a time.`,
  W.steps('🕰️ A short history', ['<b>1960s:</b> Scientists in the USA joined a few big computers together so they could share information. This network was called <b>ARPANET</b>.','<b>1969:</b> The first message was sent from one computer to another. It was meant to say "LOGIN", but the first two letters, <b>LO</b>, got through before the computer stopped.','<b>1971:</b> The first email was sent, and the <b>@</b> sign was chosen for addresses.','<b>1983:</b> Networks agreed on shared rules to talk to each other. This is when the <b>internet</b> as we know it began.','<b>1989 to 1991:</b> Tim Berners-Lee invented the <b>World Wide Web</b>. The first website went online in 1991.','<b>Today:</b> Billions of people use the internet on computers, tablets and phones.']),
  `Before the internet, people looked things up in books and sent letters by post.`, '📚 Long ago', 'spotl');

wslide(4, 'Internet history: true or false?', `What do you remember?`,
  W.tf('True or false?', [
    {t:'The internet was invented by one child in a school.', a:false, why:'Many scientists built it over many years.'},
    {t:'The first email used the @ sign.', a:true, why:'Yes, from 1971.'},
    {t:'The web is the same thing as the internet.', a:false, why:'The web runs on the internet, like places on roads.'},
    {t:'Tim Berners-Lee invented the World Wide Web.', a:true, why:'He did, in about 1989.'},
    {t:'The internet only started a few years ago.', a:false, why:'It has been growing for more than 50 years.'}]));

slide(4, 'What is coding?', `<b>Coding</b> means writing <b>instructions</b> for a computer.<br>A list of instructions is called a <b>program</b>. The people who write them are <b>programmers</b>.<br>Computers cannot guess. They do <b>exactly</b> what the instructions say, in order.<br>So we must make our instructions clear and in the right order.`, ['💻','📝','🤖','➡️','🧩','✅'], `A recipe is like a program. Follow the steps in order and you get a cake.`, '🍰 Like a recipe');

wslide(4, 'Put the instructions in order', `Computers follow steps in order. Which step comes first?`,
  W.quizset('🍞 Make toast', [
    {q:'Which step comes FIRST to make toast?', o:['Spread the butter','Put bread in the toaster','Eat the toast'], a:1, why:'You need bread in the toaster first.'},
    {q:'Which step comes LAST?', o:['Eat the toast','Push the lever down','Take out the bread'], a:0, why:'You eat it at the end!'},
    {q:'What happens if the steps are in the wrong order?', o:['Nothing, it still works','The job goes wrong','The toaster gets happy'], a:1, why:'Order matters. A computer does the steps exactly in order.'}]),
  `This is why coders must be careful and patient.`, '🧘 Be patient');

wslide(4, 'Robot game 1: reach the star', `Build a program with the arrow buttons. Tap <b>Run</b> to see the robot follow your instructions. Help the robot reach the star.`,
  W.robot('🤖 Robot game 1', {goalText:'Goal: move the robot to the ⭐', start:[0,2], goal:[4,2]}), `A program is just a list of steps. The robot does them one by one.`, '🤖 Your first program');

wslide(4, 'Robot game 2: turn the corner', `This time the star is in a different place. Plan before you press Run.`,
  W.robot('🤖 Robot game 2', {goalText:'Goal: reach the ⭐ in the bottom right', start:[0,0], goal:[3,3]}), `Count the squares first. Then add one arrow for each square.`, '🔢 Count first');

wslide(4, 'Robot game 3: walls', `Walls 🧱 block the robot. Find a path around them.`,
  W.robot('🤖 Robot game 3', {goalText:'Goal: reach the ⭐ without hitting walls', start:[0,4], goal:[4,0], walls:[[1,3],[1,4],[3,0],[3,1]]}), `If the robot bumps a wall it stays still. Look for a way around.`, '🧱 Plan a path');

slide(4, 'Loops: repeat instead of writing again', `Writing the same step again and again is slow. A <b>loop</b> repeats a step for you.<br>Instead of ➡️ ➡️ ➡️ ➡️ we can write ➡️ and then <b>🔁 ×4</b>.<br>Coders use loops to save time, and computers never get bored of repeating!`, ['🔁','➡️','4️⃣','⏱️','🎵','⭐'], `Songs have loops too. The chorus repeats.`, '🎶 Loops in songs');

wslide(4, 'Robot game 4: use a loop', `You only get <b>2 blocks</b>. Use a ➡️ and a 🔁 repeat block.`,
  W.robot('🤖 Robot game 4', {goalText:'Goal: reach the ⭐ using only 2 blocks', start:[0,2], goal:[4,2], loops:true, limit:2}), `Try ➡️ then 🔁 ×4. The robot moves one step, then repeats that step.`, '🔁 Loop power');

wslide(4, 'Robot game 5: two loops', `Now use <b>4 blocks</b>. Go across and then down.`,
  W.robot('🤖 Robot game 5', {goalText:'Goal: reach the ⭐ in the bottom right corner with 4 blocks', start:[0,0], goal:[4,4], loops:true, limit:4}), `Great coders think: what will I repeat?`, '🌟 Think like a coder');

slide(4, 'Bugs: when the program goes wrong', `A mistake in a program is called a <b>bug</b>.<br>Finding and fixing a bug is called <b>debugging</b>.<br>Every coder makes bugs, even the best ones. It is a normal part of coding.<br>When something goes wrong: stay calm, look at each step, find the mistake and fix it.`, ['🐛','🔍','🔧','✅','😊','💪'], `The word "bug" got famous in 1947, when a real moth was found stuck inside an early computer.`, '🪲 Fun fact');

wslide(4, 'Find the bug', `Each program has one mistake. Find it.`,
  W.quizset('🐛 Be a bug hunter', [
    {q:'Goal: make a sandwich. Steps: 1 Eat. 2 Put cheese on bread. 3 Get bread. Where is the bug?', o:['Step 1 is in the wrong place','Step 2 is fine','There is no bug'], a:0, why:'Eating must come last.'},
    {q:'The robot must go right 3 times. The program says ➡️ ➡️ ⬅️. What is the bug?', o:['The third arrow goes the wrong way','There are too many arrows','The robot is broken'], a:0, why:'⬅️ takes the robot backward.'},
    {q:'A coder finds a bug. What should they do?', o:['Give up','Find the mistake and fix it','Hide it'], a:1, why:'Fixing bugs is called debugging.'}]));

slide(4, 'Coding is everywhere', `Code is hidden inside many things around you.<br>Traffic lights, video games, microwaves, school websites, washing machines and phones all run on programs.<br>Someone wrote the instructions that make them work. That someone could be you one day.`, ['🚦','🎮','📱','🌐','🚗','🔧'], `Many jobs use code: games, hospitals, banks, farms, space travel.`, '🚀 Future jobs');

wslide(4, 'Does a program run it?', `Some things need code. Some do not. Sort them.`,
  W.sorter('Code or no code?', [{n:'💻 Runs on code',c:'#2f80ed'},{n:'🪵 No code',c:'#ff8a00'}], [
    {t:'A video game', b:0, why:'Games are programs.'},
    {t:'A wooden spoon', b:1, why:'It has no computer inside.'},
    {t:'A traffic light that changes by itself', b:0, why:'A small computer follows a program.'},
    {t:'A paper book', b:1, why:'It does not need a program.'},
    {t:'A phone app', b:0, why:'Apps are programs.'}]),
  `Look around. How many things around you run on code?`, '👀 Look around');

slide(4, 'How computers help people', `Computers do jobs that are hard, slow or dangerous for people.<br><b>Health:</b> doctors see inside the body with scans.<br><b>School:</b> we learn and find answers fast.<br><b>Farms:</b> farmers check the weather and crops.<br><b>Families:</b> video calls connect people far away.<br><b>Cities:</b> traffic lights and maps help us travel safely.`, ['🏥','🏫','🌾','📞','🚌','🌍'], `Computers are tools. People decide how to use them well.`, '🤝 People and computers');

wslide(4, 'Match the helper', `Match each place to how computers help there.`,
  W.match('Computers help here', [['🏥 Hospital','Scans show doctors inside the body'],['🌾 Farm','Weather information helps crops grow'],['📞 Far-away family','Video calls let you see them'],['🚦 City roads','Traffic lights keep cars safe']]),
  `Ask a grown-up: how does a computer help in your family?`, '🗣️ Ask at home');

wslide(4, 'Session 4 quiz', `Show what you learned about how computers think and code.`,
  W.quizset('🧠 Coding quiz', [
    {q:'What are the four jobs of a computer?', o:['Input, process, output, store','Run, jump, swim, hide','Open, close, push, pull'], a:0, why:'Input, process, output and store.'},
    {q:'What is binary?', o:['Counting with only 0 and 1','A kind of mouse','A web page'], a:0, why:'Binary uses only 0 and 1.'},
    {q:'What is the World Wide Web?', o:['The websites we visit','The wires under the street','A computer game'], a:0, why:'The web is the places we visit on the internet.'},
    {q:'What is a program?', o:['A list of instructions for a computer','A TV show','A computer box'], a:0, why:'A program is a list of instructions.'},
    {q:'What is a bug?', o:['A mistake in a program','A small insect only','A new computer'], a:0, why:'A bug is a mistake. Fixing it is debugging.'},
    {q:'What does a loop do?', o:['Repeats steps','Stops the computer','Deletes your work'], a:0, why:'A loop repeats steps for you.'}]));

/* ===== FINISH ===== */
chap(5, `You finished the course! You learned to use a computer, how it works, how the internet began, how to code, and how to stay safe and kind online.`, ['4 sessions','Certificate']);
add(certSlide(5, {line:'learning how computers work, how to <b>code</b>, and how to stay safe and kind online.', icons:['💡','🖥️','🤖','🌍','🛡️']}));
