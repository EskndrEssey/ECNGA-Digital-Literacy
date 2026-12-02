/* Seniors: Smartphone Skills. Phone-first, with separate iPhone and Android (including Samsung) steps. */

/* ===== WELCOME ===== */
add({ch:0, lay:'hero', title:'Smartphone Skills for Seniors',
  text:`A calm, step-by-step course from the <b>Eritrean Community New Generation Association (ECNGA)</b>.<br><br>Learn to call, text, video chat, take photos, find your way, and stay <b>safe from scams</b>, on your own phone.`,
  tipT:'😊 Take your time', tip:`There is no hurry. You cannot break your phone by tapping gently. Ask your helper any time.`,
  art:() => scene('📱', ['📞','💬','📷','🗺️','🛡️','👨‍👩‍👧'], 130)});

slide(0, 'How to use this course', `Press the big green <b>Next</b> button to go on, and <b>Back</b> to go back.<br><br>Press <b>🔊 Read to me</b> to hear a page read out loud. Press <b>A+</b> to make the words bigger.`, ['👆','◀','▶','🔊','🔠'], `You can follow along on your own phone while you read each page.`, '📱 Use your phone');

slide(0, 'Is your phone an iPhone or Android?', `Phones look a little different.<br><br>An <b>iPhone</b> is made by Apple.<br>An <b>Android</b> phone, such as a <b>Samsung</b>, is made by other companies.<br><br>Where steps differ, this course shows <b>both</b>. Tap your tab.`, ['🍎','🤖','📱','📲','👍','❓'], `Not sure? Ask your helper. They will tell you in a few seconds.`, '🙋 Ask your helper');

slide(0, 'Your 3 sessions', `<b>Session 1:</b> Phone basics.<br><b>Session 2:</b> Messages, photos and everyday apps.<br><b>Session 3:</b> Staying safe and independent.<br><br>At the end you receive a <b>certificate</b>.`, ['🏆','1️⃣','2️⃣','3️⃣','📜','🎉'], `Each session ends with one <b>handout</b> you can fill in and print.`, '📄 Handouts');

/* ===== SESSION 1 ===== */
chap(1, `Touch, swipe, call, save a contact, send a text, make words bigger and connect to Wi-Fi.`, ['Touch','Calls','Contacts','Texts','Bigger text','Wi-Fi and data']);

slide(1, 'Your phone: buttons and screen', `The screen is the main control. On the side there is a <b>power button</b> and <b>volume buttons</b>.<br><br>Press the power button to wake the screen. Then unlock with your <b>face</b>, <b>fingerprint</b> or <b>code</b>.`, ['📱','🔘','🔊','🔓','👆','⚡'], `Touch gently, like touching paper. You do not need to press hard.`, '👆 Gentle touch');

vslide(1, 'Your home screen', `This is the first thing you see after you unlock the phone. Every phone has the same parts.<ul><li><b>The top strip</b> shows the time, the signal bars and the battery.</li><li><b>Icons</b> are small pictures. Each one opens an <b>app</b> (a program).</li><li><b>The bottom row</b> holds your most-used apps: Phone, Messages, Internet and Camera.</li><li>Tap an icon <b>once</b> to open the app. To leave an app, go Home.</li></ul>`,
  PH.phones(PH.home([['📞','Phone'],['💬','Messages'],['📷','Camera'],['🖼️','Photos'],['🗺️','Maps'],['▶️','YouTube'],['⚙️','Settings'],['🕒','Clock'],['💚','WhatsApp'],['📅','Calendar'],['🔦','Torch'],['🛒','Store']])),
  `Your phone may show different pictures. The jobs are the same.`, '👀 Look at your own phone', 'Example home screen');

wslide(1, 'Touch words', `Match each touch word to what you do.`,
  W.match('Touch and action', [['Tap','Touch quickly once'],['Swipe','Slide your finger lightly'],['Scroll','Slide up or down to move a page'],['Pinch','Two fingers together or apart to zoom']]),
  `Use the pad of your finger, not your fingernail.`, '👆 Tip');

wslide(1, 'Go back to the home screen', `If you get lost, go Home. Pick your phone.`,
  W.dual('🏠 Back to the home screen', {label:'🍎 iPhone', steps:['Put your finger at the <b>bottom edge</b> of the screen.','Swipe <b>up</b> a short way.','You are on the home screen.']}, {label:'🤖 Android / Samsung', steps:['Tap the <b>Home button</b> (a circle or line at the bottom).','Or swipe <b>up</b> from the bottom edge.','Tap the <b>Back arrow</b> to go back one step.']}),
  `Home is a safe place. You can always get back to it.`, '🏠 Always works');

wslide(1, 'Make a phone call', `Open the green <b>Phone</b> app, use the keypad, and press the green button. Reveal each step.`,
  W.steps('📞 Calling', ['Tap the <b>Phone</b> app.','Tap <b>Keypad</b> and type the number.','Tap the <b>green call button</b>.','Press the <b>red button</b> to end the call.','To <b>answer</b> a call, tap or slide the green button.']),
  `Speak clearly. Hold the phone so the microphone is near your mouth.`, '🗣️ Tip');

wslide(1, 'Save a contact', `Saving a name means you can call with one tap. Pick your phone.`,
  W.dual('📇 Save a contact', {label:'🍎 iPhone', steps:['Open <b>Phone</b>, tap <b>Contacts</b>.','Tap the <b>+</b> (plus) at the top.','Type the <b>name</b> and the <b>number</b>.','Tap <b>Done</b>.']}, {label:'🤖 Android / Samsung', steps:['Open <b>Phone</b> or <b>Contacts</b>.','Tap the <b>+</b> (plus) or <b>Create contact</b>.','Type the <b>name</b> and the <b>number</b>.','Tap <b>Save</b>.']}),
  `Save your family and your doctor first.`, '👨‍👩‍👧 Start with family');

wslide(1, 'Send a text message', `Reveal each step and send your helper a message.`,
  W.steps('💬 Texting', ['Open <b>Messages</b>.','Tap the <b>new message</b> button (a pencil or plus).','Type the name or number in <b>To</b>.','Tap the message box and type: <b>Hello! This is my first text.</b>','Tap the <b>arrow</b> to send.']),
  `You can tap the <b>microphone</b> on the keyboard and speak instead of typing.`, '🎤 Speak instead');

wslide(1, 'Make text bigger, set volume', `Make your phone easy to see and hear. Pick your phone.`,
  W.dual('🔠 Bigger text and louder sound', {label:'🍎 iPhone', steps:['Open <b>Settings</b>.','Tap <b>Display &amp; Brightness</b>, then <b>Text Size</b>. Slide to make words bigger.','Turn on <b>Bold Text</b> if you like.','Press the <b>volume buttons</b> on the left side to change volume.']}, {label:'🤖 Android / Samsung', steps:['Open <b>Settings</b>.','Tap <b>Display</b>, then <b>Font size and style</b>. Slide to make words bigger.','Try <b>Screen zoom</b> for larger icons.','Press the <b>volume buttons</b> on the side to change volume.']}),
  `Brightness is in the same Display settings.`, '🌞 Brightness too');

wslide(1, 'Connect to Wi-Fi', `Wi-Fi is the internet at home or in a cafe. It does not use your phone plan's data. Pick your phone.`,
  W.dual('📶 Connect to Wi-Fi', {label:'🍎 iPhone', steps:['Open <b>Settings</b>, tap <b>Wi-Fi</b>.','Tap the network name.','Type the <b>password</b>.','Tap <b>Join</b>. A Wi-Fi sign appears at the top.']}, {label:'🤖 Android / Samsung', steps:['Open <b>Settings</b>, tap <b>Connections</b> (or <b>Network &amp; internet</b>), then <b>Wi-Fi</b>.','Tap the network name.','Type the <b>password</b>.','Tap <b>Connect</b>. A Wi-Fi sign appears at the top.']}),
  `<b>Mobile data</b> is the internet from your phone plan. It counts against your plan. Use Wi-Fi when you can.`, '📊 Wi-Fi or data?');

slide(1, 'Charging and caring for your phone', `Charge your phone at night or when the battery is low. Keep it away from <b>heat</b> (like a hot car) and <b>water</b>.<br><br>Do not let the battery stay at zero.`, ['🔋','🔌','🌡️','💧','📱','✅'], `A battery picture at the top of the screen shows how much charge is left.`, '🔋 Battery tip');

wslide(1, 'Session 1 quiz', `Show what you learned.`,
  W.quizset('🧠 Quick quiz', [
    {q:'What is a swipe?', o:['Sliding your finger lightly','Hitting the screen','Shaking the phone'], a:0, why:'A swipe is a light slide.'},
    {q:'Which uses your phone plan data?', o:['Wi-Fi','Mobile data','Charging'], a:1, why:'Mobile data uses your plan.'},
    {q:'What does the red button do in the Phone app?', o:['Ends the call','Starts a call','Turns up the volume'], a:0, why:'Red ends the call.'}]));

add(Object.assign({ch:1}, handout(1, {ch:1, title:'Phone Basics',
  words:[['Tap','Touch quickly once'],['Swipe','Slide your finger lightly'],['Scroll','Slide up and down'],['Wi-Fi','Internet from a router at home or a cafe'],['Mobile data','Internet from your phone plan'],['Contact','A saved name and number']],
  remember:['Touch gently. You cannot break the phone by tapping.','Home: iPhone swipe up from the bottom. Android tap Home or swipe up.','Call: Phone, keypad, number, green button.','Use Wi-Fi when you can to save data.'],
  qs:['Who are the first three people you will save as contacts?','Which setting did you change to see your phone better?','What do you most want to do with your phone?'],
  quiz:[{q:'To end a call, press…',o:['The red button','The green button','The camera'],a:0},{q:'Wi-Fi is…',o:['Internet from a router','A phone brand','A game'],a:0},{q:'To make text bigger, go to…',o:['Settings, Display','Photos','Calendar'],a:0}],
  hw:['Call and text one family member every day this week.','Make the text a size that is easy for you.','Write one question for Session 2.']})));

/* ===== SESSION 2 ===== */
chap(2, `WhatsApp, photos, videos, searching by voice, YouTube, maps and downloading apps.`, ['WhatsApp','Photos','Search','YouTube','Maps','Apps']);

wslide(2, 'WhatsApp: messages and voice notes', `WhatsApp is a free app that uses Wi-Fi or data to send messages, voice notes, photos and video calls to people who also have WhatsApp.`,
  W.steps('💬 Using WhatsApp', ['Tap the green <b>WhatsApp</b> icon.','Tap <b>Chats</b>, then the <b>new chat</b> button. Choose a person.','Type in the box and tap the <b>send arrow</b>.','<b>Voice note:</b> touch and hold the <b>microphone</b>, speak, then let go.']),
  `Slide your finger left while holding the microphone to cancel a voice note.`, '🎤 Voice note tip');

vslide(2, 'What a WhatsApp chat looks like', `A chat is a conversation with one person or a group, like a family.<ul><li><b>Your messages</b> are on the right. <b>Their messages</b> are on the left.</li><li>One grey tick means <b>sent</b>. Two ticks mean <b>delivered</b>. Two blue ticks mean <b>read</b>.</li><li>The <b>microphone</b> next to the box records a voice note.</li><li>The <b>📞 and 📹 icons</b> at the top start a call or a video call.</li></ul>`,
  PH.phones(PH.chat('Daughter 💛', [{t:'Hi Mama, are you free to talk tonight?'},{t:'Yes! After dinner. 😊 ✓✓', me:1},{t:'🎤 Voice note 0:12'},{t:'Perfect, I will video call you at 7. ✓✓', me:1}], {sub:'online', when:'Today'})),
  `Voice notes are good when typing is slow. Just talk.`, '🎤 Try it', 'Example chat. Names are made up.');

wslide(2, 'WhatsApp video call', `See your family while you talk. Reveal each step.`,
  W.steps('📹 Video call', ['Open the chat with the person.','Tap the <b>video camera</b> icon at the top.','Hold the phone at <b>eye level</b>. Keep your finger off the camera.','Tap the <b>red button</b> to end.']),
  `If the picture freezes, check that you are on Wi-Fi.`, '📶 Check Wi-Fi');

wslide(2, 'Take and find photos', `Take a photo, then find it again. Pick your phone.`,
  W.dual('📷 Photos', {label:'🍎 iPhone', steps:['Open <b>Camera</b>. Tap the <b>white circle</b> to take a photo.','Switch to <b>Video</b> to record.','Tap the arrows to switch front and back cameras.','Find photos in the <b>Photos</b> app.']}, {label:'🤖 Android / Samsung', steps:['Open <b>Camera</b>. Tap the <b>white circle</b> to take a photo.','Choose <b>Video</b> to record.','Tap the arrows to switch front and back cameras.','Find photos in <b>Gallery</b> or <b>Google Photos</b>.']}),
  `Deleted photos stay in <b>Recently Deleted</b> (iPhone) or <b>Trash</b> (Android) for a while.`, '🗑️ Not gone at once');

wslide(2, 'Share a photo', `Sharing a photo with family is easy.`,
  W.steps('📤 Share a photo', ['Open the photo.','Tap the <b>share</b> icon. On iPhone it is a box with an arrow. On Android it is connected dots.','Choose <b>WhatsApp</b>.','Choose the person, then tap <b>send</b>.']),
  `Check the person\'s name before you send.`, '✅ Check the name');

wslide(2, 'Search with your voice', `You can speak to your phone instead of typing. Pick your phone.`,
  W.dual('🎤 Voice search', {label:'🍎 iPhone', steps:['Say <b>"Hey Siri"</b> or hold the side button.','Ask: <b>"What is the weather today?"</b>','Or open <b>Safari</b> and tap the microphone.']}, {label:'🤖 Android / Samsung', steps:['Say <b>"Hey Google"</b> or hold the Home or side button.','Ask: <b>"What is the weather today?"</b>','Or open <b>Chrome</b> and tap the microphone.']}),
  `If it does not hear you, speak slowly and a little louder.`, '🗣️ Speak clearly');

wslide(2, 'YouTube and Maps', `Match each app to its job.`,
  W.match('App and job', [['▶️ YouTube','Watch videos on any subject'],['🗺️ Maps','Find a place and directions'],['💬 WhatsApp','Free messages and video calls'],['📷 Camera','Take photos and videos']]),
  `In YouTube, tap the magnifying glass and say or type what you want to see.`, '🔎 Search in YouTube');

vslide(2, 'What Maps looks like', `Maps shows where you are and how to reach a place.<ul><li>The <b>blue dot</b> is you.</li><li>The <b>red pin</b> is the place you want to reach.</li><li>The <b>blue line</b> is the route to follow.</li><li>The box at the bottom tells you the <b>time</b> and <b>distance</b>.</li></ul>`,
  PH.phones(PH.maps()), `You can ask for walking, bus or car directions.`, '🚌 Other ways to travel', 'Example map');

wslide(2, 'Using Maps', `Find a place and get directions.`,
  W.steps('🗺️ Maps in 4 steps', ['Open <b>Maps</b>.','Tap the <b>search box</b> and type a place, like <b>Everett Public Library</b>.','Tap <b>Directions</b>. Choose the car or the walking person.','The <b>blue dot</b> is you. Follow the line.']),
  `Maps uses your location. That is useful, so say yes for Maps only.`, '📍 Location');

wslide(2, 'Download an app safely', `Apps come from the <b>App Store</b> (iPhone) or <b>Play Store</b> (Android). Pick your phone.`,
  W.dual('⬇️ Download an app', {label:'🍎 iPhone', steps:['Open the <b>App Store</b>.','Tap <b>Search</b> and type the app name.','Check the maker\'s name and the reviews.','Tap <b>Get</b>, then <b>Open</b>.']}, {label:'🤖 Android / Samsung', steps:['Open the <b>Play Store</b>.','Tap the search box and type the app name.','Check the maker\'s name and the reviews.','Tap <b>Install</b>, then <b>Open</b>.']}),
  `Never download an app because a text or phone call told you to.`, '🛑 Be careful');

wslide(2, 'Notifications', `A <b>notification</b> is a message from an app that appears on the screen. Which ones should you worry about?`,
  W.sorter('Notification: fine or suspicious?', [{n:'✅ Fine',c:'#23a455'},{n:'⚠️ Suspicious',c:'#e0344f'}], [
    {t:'A WhatsApp message from your daughter', b:0, why:'It is from someone you know.'},
    {t:'"Your phone has a virus! Tap here!"', b:1, why:'This is a trick pop-up.'},
    {t:'A reminder from your calendar', b:0, why:'You set it up.'},
    {t:'"You won a prize, tap now!"', b:1, why:'Prizes you did not enter for are tricks.'}]),
  `You can switch off notifications you do not need in Settings.`, '🔕 Quiet');

wslide(2, 'Session 2 quiz', `Show what you learned.`,
  W.quizset('🧠 Quick quiz', [
    {q:'How do you send a voice note?', o:['Touch and hold the microphone','Shake the phone','Press the volume button'], a:0, why:'Hold the microphone, speak, then let go.'},
    {q:'Where do you get new apps on an iPhone?', o:['The App Store','The Camera','Settings'], a:0, why:'iPhone apps come from the App Store.'},
    {q:'What is the blue dot on Maps?', o:['You','A shop','A warning'], a:0, why:'The blue dot is your location.'}]));

add(Object.assign({ch:2}, handout(2, {ch:2, title:'Messages, Photos and Everyday Apps',
  words:[['WhatsApp','A free app for messages and calls'],['Voice note','A spoken message you send'],['Gallery / Photos','Where pictures are stored'],['App Store / Play Store','Where you download apps'],['Notification','A message from an app']],
  remember:['Hold the microphone to record a voice note.','Video call: tap the camera icon in the chat.','Check the maker\'s name before you download an app.','Do not tap suspicious pop-ups or prizes.'],
  qs:['Which family member will you video call first?','Write one place you want directions to in Maps.','What topic will you search for in YouTube?'],
  quiz:[{q:'Where are photos stored?',o:['Photos or Gallery','Phone app','Clock'],a:0},{q:'How do you end a video call?',o:['Tap the red button','Close your eyes','Turn up volume'],a:0},{q:'Should you download an app because a text told you to?',o:['No','Yes, at once','Only on Fridays'],a:0}],
  hw:['Video call a family member on WhatsApp.','Send them a photo you took.','Watch one YouTube video that interests you.']})));

/* ===== SESSION 3 ===== */
chap(3, `Scams are common, and you are smart to learn about them. Learn the three words that protect you: Stop, Check, Call.`, ['Scam signs','Stop, Check, Call','Passwords and locks','Updates and permissions','When things go wrong']);

slide(3, 'Why scammers call and text', `Scammers pretend to be a bank, a government office, a relative or a prize company. They want your <b>money</b>, <b>passwords</b> or <b>codes</b>.<br><br>This happens to many careful people. It is <b>not your fault</b>.`, ['📞','💬','🎭','💵','🔐','🛡️'], `Real banks and government offices never ask for passwords or codes by phone or text.`, '🏦 Remember');

wslide(3, 'Scam text: the package', `Read this text. It looks real, but it is a scam. <b>Tap the underlined parts</b> to find the red flags.`,
  W.spot('Find the red flags', PH.sms('+1 (555) 013 2299', [{t:`${fl(0,'DELIVERY NOTICE')}: Your package could not be delivered. ${fl(1,'Pay a $1.99 fee')} at <u>${fl(2,'post-redeliver-help.com/pay')}</u> ${fl(3,'within 12 hours')} or it will be returned.`}], {tag:'SCAM EXAMPLE', when:'Text message · Today 2:07 PM'}), [
    ['No name.','It does not say who it is from, only a phone number you do not know.'],
    ['A small fee.','The fee is tiny so you do not worry. The real aim is your card number.'],
    ['A strange link.','Real companies use their own address. This one is made up to look official.'],
    ['A hurry.','"12 hours" is meant to stop you from thinking.']]),
  `A real delivery company has your tracking number. Open the company app yourself, never the link.`, '📦 Check safely');

wslide(3, 'Scam text: your bank', `Scammers copy the look of a bank. <b>Tap the underlined parts.</b>`,
  W.spot('Find the red flags', PH.sms('88224', [{t:`${fl(0,'ALERT')}: ${fl(1,'Unusual sign-in')} on your account. Reply with the ${fl(2,'6-digit code')} we sent you to confirm it was you, or your account will be ${fl(3,'locked')}.`}], {tag:'SCAM EXAMPLE', when:'Text message · Today 10:15 AM'}), [
    ['Scary words.','"Alert" and "unusual sign-in" are made to frighten you.'],
    ['It never says which bank.','Your real bank uses your name and the name of the bank.'],
    ['It asks for a code.','A code is the key to your account. Banks never ask you to read it back.'],
    ['A threat.','"Locked" is a pressure tactic.']]),
  `The code is sent to <b>you</b>. If someone asks for it, they are trying to enter your account right now.`, '🔑 Never share a code');

wslide(3, 'Scam on WhatsApp: "Hi Grandma"', `This one hurts because it uses love. <b>Tap the underlined parts.</b>`,
  W.spot('Find the red flags', PH.chat('+1 (555) 014 7731', [{t:`Hi ${fl(0,'Grandma')}, ${fl(1,'it is me, I got a new number')}. Please save it. 😊`},{t:`I am in trouble. I need ${fl(2,'$800 today')} for a bill. ${fl(3,'Please do not tell Mom or Dad.')}`},{t:`You can pay with ${fl(4,'gift cards')}, it is fastest.`}], {tag:'SCAM EXAMPLE', sub:'not in your contacts'}), [
    ['No real name.','The scammer lets YOU guess who they are, then pretends to be that child.'],
    ['"New number".','This explains why the number is unknown. Call the old number you already have.'],
    ['Money, fast.','A real family emergency still gives you time to check.'],
    ['A secret.','Scammers want to stop you from asking family. Always ask family.'],
    ['Gift cards.','No real bill is paid with gift cards. Only scammers ask for them.']]),
  `A good test: ask a question only the real person would know, or call them on the number you already have.`, '🧪 Test them');

vslide(3, 'Scam phone call', `Scammers can make any name appear on your screen. This is called <b>spoofing</b>. A caller may say things like these:<ul><li>"This is the government. There is a problem with your tax or your benefits."</li><li>"Your bank card was used in another state."</li><li>"Your computer has a virus. I am from technical support."</li><li>"Do not hang up. Do not tell anyone."</li></ul><b>Real offices send letters first and never demand payment on the phone.</b>`,
  PH.phones(PH.call('Government Office', 'mobile', {icon:'🏛️', tag:'SCAM EXAMPLE'}), PH.call('Your Bank', 'Fraud Department', {icon:'🏦', tag:'SCAM EXAMPLE'})),
  `You can simply hang up. Then call the real number from your card, your bill or the official website.`, '☎️ Hang up and call back', 'The name on the screen can be faked');

vslide(3, 'Scary pop-up warnings', `Sometimes a box appears while you read a website. It says your phone has a virus and gives a number to call.<ul><li>It is an <b>advertisement made to scare you</b>. Your phone has not been scanned.</li><li>A real warning never gives you a phone number to call.</li><li>Do not tap the button. Do not call the number.</li><li><b>Close it:</b> tap the X, or close the browser and open it again.</li></ul>`,
  PH.phones(PH.pop('⚠️ VIRUS DETECTED!', 'Your phone is damaged. Call <b>1-800-555-0142</b> now.', 'CLEAN NOW', {tag:'SCAM EXAMPLE'})),
  `If you tapped it, do not enter anything. Tell your helper.`, '🙋 Tell a helper', 'Fake pop-up warning');

slide(3, 'How scammers want to be paid', `Look at the way they ask for money. It tells you a lot.<ul><li><b>Gift cards</b> (Google Play, Apple, store cards): no real office accepts them.</li><li><b>Wire transfers</b> or <b>money apps</b> to a stranger.</li><li><b>Cryptocurrency</b> or a Bitcoin machine.</li><li><b>Cash</b> by mail or handed to a "courier" at your door.</li></ul>These ways are hard to trace and hard to take back. That is why scammers choose them.`, ['🎁','💸','🪙','✉️','🚪','🛑'], `If anyone asks you to pay in one of these ways, stop. It is a scam.`, '🛑 Rule of thumb');

wslide(3, 'Real or scam?', `Look at each message or call. What would you do?`,
  W.sorter('Real or scam?', [{n:'🚫 Scam',c:'#e0344f'},{n:'✅ Probably real',c:'#23a455'},{n:'🙋 Ask my helper',c:'#e09b00'}], [
    {t:'Text: "Your bank account is locked! Tap this link to fix it now."', b:0, why:'Urgent threats plus a link are a classic scam.'},
    {t:'Phone call: "Pay your fine with gift cards or you will be arrested."', b:0, why:'Real officials never ask for gift cards.'},
    {t:'Your pharmacy sends a pickup reminder you signed up for', b:1, why:'You expected it and it asks for nothing.'},
    {t:'Text: "Hi Grandma, I am in trouble, send money, do not tell Mom."', b:0, why:'A secret request for money is a scam. Call your grandchild on their real number.'},
    {t:'A message from an unknown number with a strange link and no name', b:2, why:'Do not tap the link. Ask a helper.'}]),
  `<b>Warning signs:</b> hurry, threats, prizes, gift cards, secrets, a link, a request for a password or code.`, '🚩 Warning signs');

wslide(3, 'Stop. Check. Call.', `This is the plan for any message or call you are not sure about. Tap each step as you learn it.`,
  W.check('The 3-word plan', ['<b>STOP.</b> Do not reply, do not tap links, do not give any code.','<b>CHECK.</b> Does it hurry or scare me? Does it ask for money or a code?','<b>CALL.</b> Call the real number from my bank card or the official website, or call my family member on the number I already have.']),
  `It is polite to hang up. A real caller will understand.`, '☎️ You can hang up');

wslide(3, 'Block and report', `You can stop a number from bothering you. Pick your phone.`,
  W.dual('🚫 Block a number', {label:'🍎 iPhone', steps:['Open the <b>Messages</b> or <b>Phone</b> app.','Tap the person or number, then the <b>(i)</b>.','Tap <b>Block this Caller</b>.','In Messages, tap <b>Report Junk</b> under a message.']}, {label:'🤖 Android / Samsung', steps:['Open the <b>Messages</b> or <b>Phone</b> app.','Press the message or number and choose the <b>three dots</b>.','Tap <b>Block</b> or <b>Block and report spam</b>.','Delete the message.']}),
  `Report scams at <b>reportfraud.ftc.gov</b>. Your report helps other people.`, '📣 Report it');

wslide(3, 'Passwords and codes', `Never share a <b>password</b>, <b>PIN</b> or the <b>code sent by text</b>. A code is a one-time key to your account.<br><br>Use a long password you can remember, like three words and a number.`,
  W.tf('Passwords and codes', [
    {t:'A bank may call and ask for the code that was just texted to me.', a:false, why:'Never share codes with anyone.'},
    {t:'A long password made of three words and a number is good.', a:true, why:'Length makes it strong.'},
    {t:'I should use my birthday as my PIN.', a:false, why:'Birthdays are easy to guess.'},
    {t:'It is safe to write my passwords in a notebook kept at home.', a:true, why:'A notebook in a safe place is better than reusing one password.'}]),
  `Tell one family member you trust where your notebook is.`, '📓 A notebook is OK');

wslide(3, 'Lock your screen and update', `Set a screen lock, and update your phone and apps. Pick your phone.`,
  W.dual('🔒 Lock and update', {label:'🍎 iPhone', steps:['<b>Lock:</b> Settings, <b>Face ID &amp; Passcode</b>, set a passcode of six digits or more.','<b>Update phone:</b> Settings, <b>General</b>, <b>Software Update</b>.','<b>Update apps:</b> App Store, your picture, <b>Update All</b>.','Update on <b>Wi-Fi</b> while charging.']}, {label:'🤖 Android / Samsung', steps:['<b>Lock:</b> Settings, <b>Lock screen</b>, <b>Screen lock type</b>, choose a PIN or password.','<b>Update phone:</b> Settings, <b>Software update</b>, <b>Download and install</b>.','<b>Update apps:</b> Play Store, your picture, <b>Manage apps</b>, <b>Update all</b>.','Update on <b>Wi-Fi</b> while charging.']}),
  `Updates fix security problems. They are worth doing.`, '🛠️ Why update?');

wslide(3, 'Check app permissions', `Apps ask to use your camera, location or contacts. Say yes only when the app really needs it. Pick your phone.`,
  W.dual('🔍 App permissions', {label:'🍎 iPhone', steps:['Open <b>Settings</b>.','Tap <b>Privacy &amp; Security</b>.','Tap <b>Location Services</b>, <b>Camera</b> or <b>Microphone</b>.','Choose <b>While Using the App</b> or <b>Never</b>.']}, {label:'🤖 Android / Samsung', steps:['Open <b>Settings</b>.','Tap <b>Security and privacy</b> (or <b>Apps</b>).','Tap <b>Permission manager</b>.','Turn off what an app does not need.']}),
  `A flashlight app does not need your contacts.`, '🔦 Common sense');

wslide(3, 'When something goes wrong', `Stay calm. Match the problem to the first step.`,
  W.match('Problem and first step', [['Lost phone','Use Find My (iPhone) or Find My Device (Android) on another device'],['Tapped a scam link','Turn on airplane mode, do not type anything, tell a helper'],['Gave a code or money','Call the bank on the official number at once'],['Frozen screen','Hold the power button and restart'],['Strange charge','Call your bank and check subscriptions']]),
  `You are never in trouble for asking for help.`, '🤝 Ask');

slide(3, 'If you were scammed: who to call', `It can happen to anyone. Acting <b>fast</b> helps.<ul><li><b>Your bank or card company:</b> call the number on the back of your card. Ask them to stop payments.</li><li><b>Report it:</b> reportfraud.ftc.gov or 1-877-382-4357 (Federal Trade Commission).</li><li><b>AARP Fraud Watch Helpline:</b> 1-877-908-3360, free for everyone.</li><li><b>Change passwords</b> you may have shared.</li><li>Tell a <b>family member you trust</b>. Do not be ashamed.</li></ul>`, ['🏦','📞','🔑','👨‍👩‍👧','🛡️','💚'], `Check phone numbers on the official websites before you call. Ask your helper to do it with you.`, '✅ Do it with a helper');

wslide(3, 'Your safety checkup', `Tap each one when you have done it with your helper.`,
  W.check('Phone safety checkup', ['I have a <b>screen lock</b> and I remember it.','I checked <b>permissions</b> for two apps.','I checked for an <b>update</b>.','I turned off one <b>notification</b> I do not need.','I know how to <b>block and report</b> a number.','I wrote my <b>three trusted contacts</b> on the handout.']),
  `Keep the three words on a card in your wallet: <b>Stop. Check. Call.</b>`, '💳 Wallet card');

wslide(3, 'Session 3 quiz', `One last quiz.`,
  W.quizset('🧠 Final quiz', [
    {q:'What are the three words?', o:['Stop, Check, Call','Click, Share, Pay','Tap, Swipe, Scroll'], a:0, why:'Stop, Check, Call.'},
    {q:'Who may know the code sent to your phone?', o:['Nobody else','The bank on the phone','A friendly caller'], a:0, why:'Never share codes.'},
    {q:'A caller wants you to pay with gift cards. You…', o:['Hang up','Buy the cards','Give your address'], a:0, why:'Gift cards are a scammer\'s favorite.'}]));

add(Object.assign({ch:3}, handout(3, {ch:3, title:'Safety and Independence',
  words:[['Scam','A trick to get your money or information'],['Code','A one-time number sent to prove it is you'],['Permission','What an app is allowed to use'],['Update','A fix that keeps your phone safe']],
  remember:['STOP. CHECK. CALL.','Never share a password, PIN or code.','Real banks do not ask for codes by phone or text.','You can always hang up and ask for help.'],
  qs:['Write three people you can call if something goes wrong.','Write the number you call for your bank (from your card).','What will you do the next time a strange message arrives?'],
  quiz:[{q:'A text says your account is locked and gives a link. You…',o:['Stop and check','Tap the link','Reply with your PIN'],a:0},{q:'Who asks for gift cards?',o:['Scammers','Real banks','The weather app'],a:0},{q:'After a scam, you should…',o:['Tell someone and call your bank','Hide it','Wait a month'],a:0}],
  hw:['Keep the Stop, Check, Call card with your phone.','Show one suspicious message to a family member or helper.','Video call a grandchild or friend and show them what you learned.']})));

/* ===== FINISH ===== */
chap(4, `You finished the course! You can use your phone with confidence and protect yourself from scams.`, ['3 sessions','Certificate']);
add(certSlide(4, {line:'learning to use a smartphone with confidence and to <b>stay safe and independent</b>.', icons:['📞','💬','📷','🗺️','🛡️']}));
