import re,glob,subprocess,pathlib,os
root=pathlib.Path('.')
out=root/'pdf'; tmp=root/'_tmp'; out.mkdir(exist_ok=True); tmp.mkdir(exist_ok=True)
def html(md,large_handout):
    body=subprocess.run(['pandoc','-f','gfm','-t','html'],input=md,capture_output=True,text=True,check=True).stdout
    wrap='<div class="pb"></div><div class="large">' if large_handout else '<div class="pb"></div>'
    if '<h1 id="student-handout' in body:
        body=body.replace('<h1 id="student-handout',wrap+'<h1 id="student-handout')+('</div>')
    css=(root/'style.css').read_text()
    css+='\n.pb{page-break-before:always}\ntr,li{page-break-inside:avoid}\nh1,h2{page-break-after:avoid}'
    css+='\n.large{font-size:16pt;line-height:1.55}\n.large h1{font-size:24pt}\n.large td,.large th{font-size:14pt}'
    return f'<html><head><meta charset="utf-8"><style>{css}</style></head><body>{body}</body></html>'
files=sorted(glob.glob('lessons/*.md'))
for f in files:
    p=pathlib.Path(f); md=p.read_text()
    large=p.name.startswith(('3-','4-'))
    h=tmp/(p.stem+'.html'); h.write_text(html(md,large))
    subprocess.run(['wkhtmltopdf','-q','--enable-local-file-access','-s','Letter','-T','15mm','-B','15mm','-L','15mm','-R','15mm','--footer-center','ECNGA Digital Literacy Program   |   [page] of [topage]','--footer-font-size','8',str(h),str(out/(p.stem+'.pdf'))],check=True)
    print('ok',p.stem)
