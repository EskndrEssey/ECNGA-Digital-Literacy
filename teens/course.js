/* Teenagers (upper middle school and high school): Digital Skills for Teens. No AI content in this course. */

/* ===== WELCOME ===== */
add({ch:0, lay:'hero', title:'Digital Skills for Teens',
  text:`A practical course from the <b>Eritrean Community New Generation Association (ECNGA)</b>.<br><br>Search smarter, protect yourself online, build documents and slides, and connect your digital skills to your <b>future</b>.`,
  tipT:'🎯 What you will get', tip:`Three short sessions, hands-on practice, three printable handouts and a certificate at the end.`,
  art:() => scene('🚀', ['🔎','🔐','📊','🎓','💬','⭐'], 130)});

slide(0, 'How to use this course', `Use <b>Next</b> and <b>Back</b>, or the arrow keys <b>◀ ▶</b>. Tap <b>☰ All slides</b> to jump anywhere.<br><br>Try every activity. They are short and they count more than reading.`, ['👆','◀','▶','🔊','🔠'], `Your name and handout answers are saved on this device, so you can come back later.`, '💾 Saved for you');

slide(0, 'Your 3 sessions', `<b>Session 1:</b> Search smarter, judge sources, stay organized.<br><b>Session 2:</b> Digital footprint, security and scams.<br><b>Session 3:</b> Productivity tools, social media smarts and your future.<br><br>Finish with a certificate.`, ['🏆','1️⃣','2️⃣','3️⃣','📜','🎉'], `Each session has one handout to fill in and print.`, '📄 Handouts');

/* ===== SESSION 1 ===== */
chap(1, `Googling is a skill. Learn to find better results, check who is behind a page, and keep your files in order.`, ['Search tricks','SIFT','Source check','Google Drive','File names']);

slide(1, 'Why searching is a skill', `Search engines <b>rank</b> pages. They do not prove that a page is true. Most people type a sentence and click the top result.<br><br>You will do better.`, ['🔎','📰','🧪','🎓','🌐','❓'], `A top result can be an <b>ad</b> or a page made to get clicks.`, '⚠️ Remember');

wslide(1, 'Four search tricks', `Tap to reveal each trick. Try them on a real search.`,
  W.steps('🔍 Search like a pro', ['<b>Quotes</b>: "climate change effects" finds that exact phrase.','<b>Minus</b>: jaguar speed <b>-car</b> removes results about cars.','<b>site:</b> <code>site:edu photosynthesis</code> shows only school pages. Try <code>site:gov</code> too.','<b>Date filter</b>: Tools, then Any time, then Past year for newer results.']),
  `Combine them: <code>"study techniques" site:edu</code>.`, '💡 Combine them');

wslide(1, 'Match the trick', `Match each search to what it does.`,
  W.match('Trick and result', [['"exact words"','Finds that exact phrase'],['jaguar -car','Removes a word'],['site:gov','Only government pages'],['Tools: Past year','Only newer results']]),
  `Try each one in your own browser after this slide.`, '🧪 Try it');

slide(1, 'SIFT: check before you trust', `<b>S</b>top: pause before you believe or share.<br><b>I</b>nvestigate the source: who runs it?<br><b>F</b>ind better coverage: do trusted sites agree?<br><b>T</b>race the claim: find the original study, photo or quote.`, ['🛑','🕵️','📚','🧭','✅','❌'], `Open a <b>new tab</b> to investigate. Do not rely on a site's own About page alone.`, '🕵️ Good habit');

wslide(1, 'Source check', `For each description, decide: is the source <b>reliable</b>, <b>biased</b> or <b>fake</b>?`,
  W.sorter('Rate the source', [{n:'✅ Reliable',c:'#23a455'},{n:'⚖️ Biased',c:'#e09b00'},{n:'🚫 Fake',c:'#e0344f'}], [
    {t:'A university health page with named authors and links to studies', b:0, why:'Named experts and sources are good signs.'},
    {t:'A site that only praises one product and hides who owns it', b:1, why:'Selling with no balance suggests bias.'},
    {t:'A shocking post with no author, no source and a fake news logo', b:2, why:'No source and a copied logo is a red flag.'},
    {t:'A government (.gov) weather service', b:0, why:'Official public agencies are usually reliable.'},
    {t:'A viral clip with no date, no place and "share before it is deleted!"', b:2, why:'Pressure to share fast is a trick.'}]),
  `Biased does not always mean wrong. It means you should look for other views.`, '⚖️ Bias');

slide(1, 'Stay organized with Google Drive', `Make a folder for each class. Name files <code>Subject_Topic_Name_Date</code>, like <code>Biology_Lab_Maya_Dec2</code>.<br><br>Use <b>Share</b> and pick the right permission: Viewer, Commenter or Editor.`, ['📁','📝','📊','🔗','☁️','✅'], `Avoid "Anyone with the link can edit" unless you really need it.`, '🔐 Share carefully');

wslide(1, 'Session 1 quiz', `Show what you learned.`,
  W.quizset('🧠 Quick quiz', [
    {q:'Which trick limits results to school websites?', o:['site:edu','-edu','"edu"'], a:0, why:'site:edu shows pages ending in .edu.'},
    {q:'What does the minus sign do in a search?', o:['Adds a word','Removes a word','Makes it louder'], a:1, why:'It removes results with that word.'},
    {q:'What does the T in SIFT stand for?', o:['Trust','Trace the claim','Type'], a:1, why:'Find the original source of the claim.'},
    {q:'Which is the best file name?', o:['Untitled document','final2','Biology_Lab_Maya_Dec2'], a:2, why:'Clear names save time.'}]));

add(Object.assign({ch:1}, handout(1, {ch:1, title:'Search Smarter, Judge Sources, Get Organized',
  words:[['Quotes','Find an exact phrase'],['site:','Limit results to one kind of site'],['SIFT','Stop, Investigate, Find better coverage, Trace'],['Source','Where information comes from'],['Bias','A one-sided view']],
  remember:['Do not trust the top result just because it is first.','Open a new tab to check who runs a site.','Name files: Subject_Topic_Name_Date.','Share with Viewer unless others must edit.'],
  qs:['Write a search using two tricks for a topic from school.','Pick one source you found. Rate it Reliable, Biased or Fake and give one piece of evidence.','Why is "Untitled document" a problem?'],
  quiz:[{q:'What does site:gov do?',o:['Only shows government pages','Blocks government pages','Sorts by date'],a:0},{q:'The "F" in SIFT means…',o:['Find better coverage','Forward it','Fix the page'],a:0},{q:'Viewer can…',o:['Only read','Edit everything','Delete the account'],a:0}],
  hw:['Do a school research search with two search tricks.','Check three sources with SIFT and save them in a Drive folder.','Bring one source you rejected and say why.']})));

/* ===== SESSION 2 ===== */
chap(2, `Everything you post leaves a trace. Learn to protect your accounts and spot scams and fakes.`, ['Digital footprint','Passwords','2-step verification','Phishing','Fake media']);

slide(2, 'Your digital footprint', `Posts, comments, tags, photos and searches leave a trace called your <b>digital footprint</b>. It builds your <b>online reputation</b>.<br><br>Colleges, employers and friends may see it.`, ['👣','📸','💬','🔍','🏫','💼'], `Ask: <i>Would I be fine if a future boss or my grandmother saw this?</i>`, '🖊️ Permanent marker');

wslide(2, 'Footprint check', `Decide for each action: <b>good for your reputation</b> or <b>risky</b>.`,
  W.sorter('Footprint', [{n:'👍 Good',c:'#23a455'},{n:'⚠️ Risky',c:'#e0344f'}], [
    {t:'Posting a project you are proud of', b:0, why:'It shows your skills.'},
    {t:'Tagging your exact location live', b:1, why:'It tells strangers where you are.'},
    {t:'A joke that makes fun of someone', b:1, why:'It can hurt people and follow you.'},
    {t:'Setting your account to private and checking who sees posts', b:0, why:'Privacy settings protect you.'},
    {t:'Sharing a photo of your house number or school name', b:1, why:'Backgrounds can reveal where you live.'}]));

slide(2, 'Two kinds of footprint', `Your footprint has two parts. Most people only think about the first.<ul><li><b>Active footprint:</b> things <b>you choose</b> to share. Posts, comments, photos, videos, messages you send, reviews, forms you fill in, accounts you create.</li><li><b>Passive footprint:</b> things collected <b>about you</b> while you use apps and sites. Your location, what you search and watch, how long you look at a video, what you buy, the device you use.</li><li>You control the active part by <b>thinking before you post</b>. You manage the passive part with <b>settings and permissions</b>.</li></ul>`, ['👣','✍️','📍','🔍','🛒','📱'], `Free apps are not really free. Often the payment is information about you.`, '💡 Who pays?');

wslide(2, 'Active or passive?', `Is the footprint made by <b>what you share</b> or by <b>what is collected</b>?`,
  W.sorter('Active or passive footprint?', [{n:'✍️ Active (I shared it)',c:'#2f80ed'},{n:'📡 Passive (collected)',c:'#7c4dff'}], [
    {t:'You post a photo from the football game', b:0, why:'You chose to share it.'},
    {t:'An app records your location every hour in the background', b:1, why:'You did not post it. It was collected.'},
    {t:'You comment on a friend\'s video', b:0, why:'A comment is something you chose to say.'},
    {t:'A website remembers which shoes you looked at and shows you ads for them', b:1, why:'Cookies track your clicks without a post.'},
    {t:'You sign up for a game with your email and birthday', b:0, why:'You filled in the details.'},
    {t:'A video app notes that you watch cooking videos until the end', b:1, why:'Watch time is collected to guess what you like.'}]),
  `Both kinds can be seen by companies. Some of the active kind can be seen by anyone.`, '👀 Who sees it?');

vslide(2, 'What a search about you can show', `Anyone can type your name into a search engine: a coach, a college officer, a future boss, or a stranger.<ul><li>Old posts and comments can appear years later.</li><li>Photos where a friend <b>tagged</b> you appear even if you did not post them.</li><li>Sports rosters and school pages show your name and team.</li><li>"People search" sites collect and sell details like your age and town.</li></ul>`,
  PH.results('Jordan P. Lincoln High', [['Jordan P. | Lincoln High Soccer Roster','www.lincoln-high.example › soccer','#14 Jordan P., sophomore, midfielder. Practice every Tuesday.'],['Jordan P. on social media: "this teacher is the worst lol"','www.social-example.com › posts','Posted 2 years ago · Public · 14 comments'],['Jordan P., age 16: address, phone, relatives','www.people-finder.example','Free results. Updated this week.'],['Photos: Jordan P. tagged at the weekend party','www.social-example.com › photos','Tagged by a friend · Public']]),
  `This is a made-up example. Try searching your own name once in a while. What do you find?`, '🔎 Search yourself', 'Made-up person and websites');

wslide(2, 'A post that shares too much', `This post looks harmless. It is not. <b>Tap the underlined parts</b> to find four problems.`,
  W.spot('Find the risks', PH.post('Jordan P.', `${fl(0,'Home alone all weekend')} 😎 parents are in Seattle ${fl(1,'until Sunday night')}. Anyone want to come over? Party at my place!`, `${fl(2,'📍 Maple Street, Lincoln High area')} · ${fl(3,'🌍 Public')}`, {tag:'RISKY EXAMPLE', app:'Social app'}), [
    ['It says nobody is home.','Strangers can read this. A teen alone is a risk for burglary or worse.'],
    ['Exact dates.','"Until Sunday night" tells people when it is safe to come.'],
    ['A location.','A street plus a school shows where you live and where you are.'],
    ['Public.','Public means anyone, not just friends. Check the audience before you post.']], {cap:'Made-up post for teaching. Tap the underlined parts.'}),
  `Post after the event, not during. And keep your home address private.`, '⏰ Post later');

wslide(2, 'What could go wrong?', `Match each situation to what can happen next.`,
  W.match('Situation and result', [['A rude joke posted at 13','It is found when you apply for a team, job or scholarship'],['Your birthday, pet name and school in your bio','Someone guesses your password or answers your security questions'],['A photo of your plane ticket','The barcode shows your name and booking details'],['A screenshot of a private group chat','It is shared with people it was never meant for'],['Accepting a request from a stranger','They see your posts and pretend to be your friend']]),
  `Deleting a post does not always remove it. Someone may have already saved or screenshotted it.`, '📸 Screenshots last');

vslide(2, 'Your privacy settings', `Settings decide who sees what. Check them on every app you use.<ul><li><b>Account:</b> choose <b>Private</b> so only approved people see your posts.</li><li><b>Tags:</b> choose to <b>review</b> tags before they show on your page.</li><li><b>Location:</b> allow it only <b>while using</b> the app, or never.</li><li><b>Ads:</b> turn off personalised ads to reduce tracking.</li></ul>`,
  PH.phones(PH.settings('Privacy settings', [['Private account','ON','Only approved followers',' #1fa85a'],['Review tags before they appear','ON','',' #1fa85a'],['Share location','While using','','#e09b00'],['Personalised ads','OFF','','#777'],['Show activity status','OFF','','#777']], {tag:'GOOD EXAMPLE', ok:1})),
  `Names and menus differ in each app. Look for Privacy, Settings, or Security.`, '⚙️ Look for Settings', 'Example settings screen');

wslide(2, 'Clean up your footprint', `You cannot erase everything, but you can make it smaller and safer. Reveal each step.`,
  W.steps('🧹 Footprint clean-up', ['<b>Search your name</b> and your usernames. Write down what you find.','<b>Delete or hide</b> old posts that you would not want a future boss to read.','<b>Remove tags</b> from photos you dislike. Ask friends to take posts down.','<b>Check privacy settings</b> in every app. Set accounts to private.','<b>Delete accounts</b> you no longer use. Old accounts are easy to hack.','<b>Use a separate email</b> for games and sign-ups, not your main one.']),
  `Do this once every few months. It takes 15 minutes.`, '📅 Make it a habit');

wslide(2, 'Before you post: four questions', `Tap each question as you think it through. If any answer is "no", wait.`,
  W.check('Pause before you post', ['<b>Is it kind?</b> Would the person feel hurt if they saw it?','<b>Is it private?</b> Does it show my address, school, plans or someone else\'s secrets?','<b>Could it hurt me later?</b> Would a coach, college or boss be fine with it in five years?','<b>Would I say it face to face?</b> If not, do not post it.']),
  `Posts are like permanent marker. You can wipe the surface, but a mark often stays.`, '🖊️ Permanent marker');

slide(2, 'Talk about it', `Discuss in pairs, then share with the class.<ul><li>What is one thing about you that a stranger could learn online in two minutes?</li><li>Has a friend ever posted a photo of you that you did not like? What did you do?</li><li>What is the difference between <b>private</b> and <b>public</b>? Which do you use?</li><li>If a company collects data about you, what do they get? What do you get?</li></ul>`, ['💬','🧑‍🤝‍🧑','🤔','🔒','🌍','🎤'], `There are no wrong answers. The goal is to notice your own habits.`, '🗣️ Class discussion');

wslide(2, 'Footprint quiz', `Check what you learned about your footprint.`,
  W.quizset('🧠 Footprint quiz', [
    {q:'Which is part of your PASSIVE footprint?', o:['An app saving your location','A photo you post','A comment you write'], a:0, why:'Passive means collected without you posting.'},
    {q:'A friend tags you in a photo. What is the best step?', o:['Review it and ask to remove it if needed','Ignore it','Post more photos'], a:0, why:'Tags add to your footprint even if you did not post.'},
    {q:'Which post is the riskiest?', o:['"Home alone until Sunday" with a location','A picture of your art project','A thank-you to your coach'], a:0, why:'It tells strangers when and where you are alone.'},
    {q:'What does deleting a post guarantee?', o:['Nothing. It may already be saved','It is gone forever','Nobody saw it'], a:0, why:'Screenshots and copies can exist.'}]));

wslide(2, 'Strong passwords', `Long beats complicated. A passphrase of <b>four random words</b>, like <code>river-lamp-kite-orange</code>, is strong and easy to remember.<br><br>Use a <b>different password for every account</b>, and a password manager.`,
  W.sorter('Strong or weak?', [{n:'💪 Strong',c:'#23a455'},{n:'🥀 Weak',c:'#e0344f'}], [
    {t:'P@ssw0rd', b:1, why:'A famous pattern with swapped letters is weak.'},
    {t:'river-lamp-kite-orange', b:0, why:'Four random words is long and strong.'},
    {t:'your birthday 05052008', b:1, why:'Birthdays are easy to guess.'},
    {t:'Using the same password for email and games', b:1, why:'If one leaks, they all fall.'},
    {t:'tiger-cloud-pencil-seven-drum', b:0, why:'Long and random.'}]),
  `Never use your real passwords in class activities.`, '🔑 Tip');

vslide(2, 'What 2-step verification looks like', `After you type your password, the site sends a <b>one-time code</b> to your phone. You type it to prove it is you.<ul><li>The code works <b>once</b> and for a few minutes.</li><li>A thief with your password still cannot get in.</li><li><b>Never</b> read the code to anyone who calls or messages you. Real companies never ask.</li></ul>`,
  PH.phones(PH.sms('MySchool', [{t:'Your code is <b>482 917</b>. It expires in 10 minutes. Do not share it with anyone.'}], {tag:'REAL EXAMPLE', ok:1, when:'Text message · Now'})),
  `If you get a code you did not ask for, someone may be trying to enter your account. Change your password.`, '⚠️ Unexpected code?', 'A made-up code message');

wslide(2, 'Turn on 2-step verification', `<b>2FA</b> means that even if someone steals your password, they still need a second step, like a code from your phone. Turn it on for your <b>email first</b>.`,
  W.steps('🔐 2-step verification', ['Open your account and tap <b>Settings</b>, then <b>Security</b>.','Choose <b>2-Step Verification</b>.','Pick an <b>authenticator app</b> or a text code.','Save the <b>backup codes</b> somewhere safe, with a trusted adult if needed.']),
  `Never give a verification code to anyone, even if they say they are from the company.`, '⚠️ Never share codes');

wslide(2, 'Anatomy of a phishing email', `Phishing emails copy real companies. <b>Tap the underlined parts</b> to find the red flags.`,
  W.spot('Find the red flags', PH.email(`${fl(0,'support@acc0unt-secure.example')}`, `${fl(1,'URGENT: your account will be closed')}`, `Dear user,<br>We noticed a problem. ${fl(2,'Verify your password within 24 hours')} or lose access.<br><span class="btn">Verify now</span><br><small>${fl(3,'http://secure-login.account-check.example/verify')}</small>`, {url:'bad', lock:false}), [
    ['A fake sender.','Look closely: "acc0unt" uses a zero. Real senders use the real company name.'],
    ['Panic words.','Urgent, closed, locked. Scammers want you to act before you think.'],
    ['Asks for a password.','No real company asks you to send or confirm a password by email.'],
    ['A strange link.','The address does not match the company. Hover over a link to see where it goes.']], {cap:'A made-up phishing email for teaching.'}),
  `Do not click. Open the real app or website yourself and check from there.`, '🎣 Do not bite');

vslide(2, 'Look-alike web addresses', `Fake sites copy the look of real ones. The <b>address</b> is where they slip up.<ul><li>Letters swapped: <b>g00gle</b> or <b>paypa1</b>.</li><li>Extra words: <b>google-login-help.example</b>.</li><li>The real name must come <b>right before</b> the ending (.com, .org, .gov).</li><li>The padlock only means the line is private. A scam site can have one too.</li></ul>`,
  PH.win('www.myschool-portal.example', `<b>✅ Real:</b> the name of the real site ends right before <b>.example</b>`, {url:'good'}) + '<div style="height:14px"></div>' + PH.win('www.myschool-portal.login-check.example', `<b>🚩 Fake:</b> the real name is hiding at the front. The site actually ends in <b>login-check.example</b>`, {url:'bad', lock:false}),
  `Type the address yourself or use a bookmark you saved.`, '🔖 Use bookmarks', 'Compare the two address bars');

wslide(2, 'Phish or real?', `Phishing messages try to trick you into giving a password, a code or money. Read each one and decide.`,
  W.sorter('Phish or real?', [{n:'🎣 Phish',c:'#e0344f'},{n:'✅ Looks real',c:'#23a455'}], [
    {t:'"Your account will be closed in 1 hour! Click now!" from support@paypa1.com', b:0, why:'Urgency and a look-alike address are red flags.'},
    {t:'Your teacher shares a class link in the official class page', b:1, why:'You expected it and it came from the real class page.'},
    {t:'"You won a gift card! Send your login to claim."', b:0, why:'Real prizes never ask for your login.'},
    {t:'A text: "Give us the 6-digit code we just sent you."', b:0, why:'Anyone asking for the code is a scammer.'},
    {t:'An order email for something you really ordered, with no links needed', b:1, why:'You expected it, and it needs no action.'}]),
  `Red flags: urgency, threats, unknown sender, link that does not match, asks for passwords, codes, gift cards.`, '🚩 Red flags');

slide(2, 'Fake photos, clips and claims', `Photos, videos and audio can be edited or taken out of context. Clues: odd hands or text, mismatched shadows, no source, a shocking claim.<br><br>Clues are not proof. <b>Trace the source</b> and try a <b>reverse image search</b>.`, ['🖼️','🎬','🎙️','🔍','⚠️','🕵️'], `If it makes you very angry or very excited, pause before you share.`, '🛑 Pause');

wslide(2, 'Session 2 quiz', `Show what you learned.`,
  W.quizset('🧠 Quick quiz', [
    {q:'What is a digital footprint?', o:['A trace of what you do online','A shoe size','A virus'], a:0, why:'Posts, searches and tags leave a trace.'},
    {q:'Why is a long passphrase better than P@ssw0rd?', o:['It is longer and random','It is shorter','It has symbols'], a:0, why:'Length and randomness matter most.'},
    {q:'What does 2FA add?', o:['A second step to log in','A faster login','More ads'], a:0, why:'A thief also needs your second step.'},
    {q:'What should you do before sharing a shocking video?', o:['Share it fast','Trace the source','Delete your account'], a:1, why:'Find the original source first.'}]));

add(Object.assign({ch:2}, handout(2, {ch:2, title:'Footprint, Security and Scams',
  words:[['Digital footprint','The trace you leave online'],['Phishing','A message that tricks you into giving info'],['2FA','A second step to prove it is you'],['Passphrase','Several random words used as a password'],['Reverse image search','Search using a picture']],
  remember:['Post as if it is written in permanent marker.','Use a different long passphrase for each account.','Turn on 2FA for your email first.','Never share a verification code.'],
  qs:['Write a four-word passphrase idea (not your real one).','List two red flags you saw in a phishing message.','What would you do if a friend sends a shocking video?'],
  quiz:[{q:'Which is the strongest?',o:['password123','river-lamp-kite-orange','Maya2008'],a:1},{q:'A message says "Act now or lose your account!" This is…',o:['A red flag','Always real','A game'],a:0},{q:'You should share a 2FA code with…',o:['Support staff who call you','Nobody','Friends'],a:1}],
  hw:['Do a privacy checkup on one account and list three settings you checked.','Help a family member find 2FA on their email.','Bring one scam message you have seen (remove personal details).']})));

/* ===== SESSION 3 ===== */
chap(3, `Use digital tools to make your work shine, think before you share on social media, and look at your future.`, ['Slides','Sheets','Sharing','Social media','Careers']);

slide(3, 'Make a clear presentation', `In Google Slides: one idea per slide, about six words per line, and a picture or chart instead of a paragraph.<br><br>Add the <b>credit</b> for any image at the bottom, like "Image: source name".`, ['📊','🖼️','🎯','✏️','👏','⭐'], `Press <b>Present</b> to practice before the real thing.`, '🎤 Present');

wslide(3, 'Sheets formulas', `A <b>formula</b> in Google Sheets starts with <b>=</b>. It does the math for you. Reveal each one.`,
  W.steps('🧮 Three spreadsheet moves', ['Type your data in columns: Day, Hours studied, Quiz score.','Click an empty cell and type <code>=SUM(B2:B6)</code> to add the numbers.','Type <code>=AVERAGE(C2:C6)</code> to find the average.','Select the data, click <b>Insert, Chart</b>, and pick a column chart.']),
  `Change a number and watch the formula update by itself.`, '✨ Magic');

wslide(3, 'Formula quick check', `Which formula does the job?`,
  W.match('Match the job', [['Add up B2 to B6','=SUM(B2:B6)'],['Find the average of C2 to C6','=AVERAGE(C2:C6)'],['Make a picture of the data','Insert, Chart'],['Every formula starts with','=']]),
  `Spreadsheets save time on homework, budgets and clubs.`, '📊 Real life');

wslide(3, 'Share the right way', `Pick the right sharing permission for each situation.`,
  W.sorter('Which permission?', [{n:'👀 Viewer',c:'#2f80ed'},{n:'💬 Commenter',c:'#e09b00'},{n:'✏️ Editor',c:'#23a455'}], [
    {t:'Turning in an essay for a teacher to read', b:0, why:'They only need to read it.'},
    {t:'A teacher giving feedback on a draft', b:1, why:'Comments without changing your text.'},
    {t:'A group project where everyone adds slides', b:2, why:'Everyone needs to change it.'},
    {t:'A family member just checking your schedule', b:0, why:'Read only is enough.'}]));

wslide(3, 'Social media smarts', `What you share builds your reputation, and not everything you see is true. Answer true or false.`,
  W.tf('Social media check', [
    {t:'A private account means nothing can ever be shared.', a:false, why:'Friends can screenshot and share.'},
    {t:'Before sharing a shocking post, I should check the source.', a:true, why:'Use SIFT.'},
    {t:'A photo background cannot reveal where I live.', a:false, why:'Signs, houses and uniforms can.'},
    {t:'Reporting and blocking unkind accounts is a smart move.', a:true, why:'Tell a trusted adult too.'},
    {t:'Setting a time limit for apps can help me focus.', a:true, why:'Apps are designed to hold attention.'}]));

wslide(3, 'Session 3 quiz', `One last quiz before the finish.`,
  W.quizset('🧠 Quick quiz', [
    {q:'What symbol starts a formula in Sheets?', o:['=','#','@'], a:0, why:'Every formula starts with =.'},
    {q:'Which permission lets people change your file?', o:['Viewer','Commenter','Editor'], a:2, why:'Editor can change the file.'},
    {q:'Why credit an image on your slide?', o:['It is honest and respectful','It looks longer','It is required by Wi-Fi'], a:0, why:'Giving credit is honest.'}]));

/* closing: careers, taught at the end of the last session */
wslide(3, 'Careers and digital skills', `Match each career to a digital skill it uses every day. Almost every job has one.`,
  W.match('Career and skill', [['🩺 Nurse','Records and scheduling software'],['⚡ Electrician','Phone apps, quotes and photos'],['📦 Logistics coordinator','Spreadsheets and tracking'],['🎨 Graphic designer','Design software and file sharing'],['🍳 Small business owner','Online payments and social media']]),
  `Pick one career you like and one digital skill to practice next month.`, '🚀 Your turn');

slide(3, 'Your next step', `You do not need to know everything. Pick <b>one skill</b> from these three sessions and practice it for 10 minutes a day this week.<br><br>Small steps add up to big skills.`, ['🚀','🎓','💼','🛠️','📈','🌟'], `Write your chosen skill on Handout 3.`, '✍️ Write it down');

add(Object.assign({ch:3}, handout(3, {ch:3, title:'Productivity, Social Media and Future Skills',
  words:[['Formula','An instruction in a cell, starts with ='],['SUM','Adds numbers together'],['AVERAGE','Finds the middle value'],['Permission','Who can read, comment or edit'],['Reputation','What others think about you']],
  remember:['One idea per slide. About six words per line.','Credit your images.','Share with the lowest permission that works.','Pause before you share anything shocking.'],
  qs:['Name one career you like and two digital skills it uses.','What is one social media habit you will change or keep?','Which skill from these sessions will you practice next month?'],
  quiz:[{q:'=SUM(B2:B6) does what?',o:['Adds B2 to B6','Deletes B2 to B6','Sorts B2 to B6'],a:0},{q:'A teacher giving feedback needs which permission?',o:['Commenter','Owner','None'],a:0},{q:'Before sharing a shocking post you should…',o:['Check the source','Post at once','Delete it'],a:0}],
  hw:['Make one real Slides or Sheets project and share it with the right permission.','Practice your chosen skill for 10 minutes a day.','Bring your project to show the class.']})));

/* ===== FINISH ===== */
chap(4, `You finished the course! You can search smarter, stay safe, build with digital tools and see where those skills can take you.`, ['3 sessions','Certificate']);
add(certSlide(4, {line:'learning to search smarter, stay safe online, build with digital tools and plan for the <b>future</b>.', icons:['🔎','🔐','📊','🚀','🎓']}));
