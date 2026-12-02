"""Generate the index.html for each course from one template."""
import pathlib, json
root = pathlib.Path(__file__).parent
courses = {
 'children': dict(name='Computer Basics for Kids', key='ecnga-children-v1', fs=1,
   ch=[('Welcome','#7c4dff','👋'),('Meet the computer','#2f80ed','🖥️'),('The internet','#ff8a00','🌍'),('Staying safe and kind','#23a455','🛡️'),('You did it!','#e09b00','🏆')]),
 'teens': dict(name='Digital Skills for Teens', key='ecnga-teens-v1', fs=1,
   ch=[('Welcome','#3f51b5','👋'),('Search, sources and files','#00a3a3','🔎'),('Footprint, security and scams','#e53965','🔐'),('Productivity and your future','#7c4dff','🚀'),('You did it!','#e09b00','🏆')]),
 'adults': dict(name='Digital Foundations and AI for Adults', key='ecnga-adults-v1', fs=1.15,
   ch=[('Welcome','#2f80ed','👋'),('Computer and internet basics','#00a3a3','🖥️'),('Understanding AI','#7c4dff','🤖'),('Using AI in daily life','#e53965','✨'),('You did it!','#e09b00','🏆')]),
 'seniors-ti': dict(name='ናይ ስማርትፎን ክእለት ንኣረጋውያን', key='ecnga-seniors-ti-v1', fs=1.25, lang='ti', noSpeak=True, prescript='<script src="ui.js"></script>',
   ch=[('እንቋዕ ብደሓን መጻእኩም','#23a455','👋'),('መሰረታዊ ናይ ተሌፎን ክእለት','#2f80ed','📱'),('መልእኽትታት፣ ስእልታትን ኣፕስን','#ff8a00','💬'),('ውሑስነትን ባዕልኻ ምኽኣልን','#e53965','🛡️'),('ተዛዚሙ!','#e09b00','🏆')]),
 'seniors': dict(name='Smartphone Skills for Seniors', key='ecnga-seniors-v1', fs=1.25,
   ch=[('Welcome','#23a455','👋'),('Phone basics','#2f80ed','📱'),('Messages, photos and apps','#ff8a00','💬'),('Staying safe and independent','#e53965','🛡️'),('You did it!','#e09b00','🏆')]),
}
TEMPLATE = open(root/'shared'/'page.tpl', encoding='utf-8').read()
for slug, c in courses.items():
    cfg = dict(name=c['name'], key=c['key'], fs=c['fs'], lang=c.get('lang','en'), noSpeak=c.get('noSpeak',False), chapters=[dict(n=n, c=col, icon=i) for n, col, i in c['ch']])
    html = TEMPLATE.replace('{{TITLE}}', c['name']).replace('{{LANG}}', c.get('lang','en')).replace('{{PRESCRIPT}}', c.get('prescript','')).replace('{{CONFIG}}', json.dumps(cfg, ensure_ascii=False))
    (root/slug).mkdir(exist_ok=True)
    (root/slug/'index.html').write_text(html, encoding='utf-8')
    print('wrote', slug)
