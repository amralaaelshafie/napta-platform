import re,base64,os,shutil
W='/tmp/w'; A=W+'/app'
pj=open(W+'/portal/portal.js').read()
icons=re.search(r'const I = \{.*?\n\};',pj,re.S).group(0)
extra=re.search(r'Object\.assign\(I, \{.*?\n\}\);',pj,re.S).group(0)
js='/* NAPTA platform bundle */\n{\n'+icons+'\n'+extra+'\n'+''.join(open(f'{A}/src/{f}.js').read()+'\n' for f in ['core','parent','teacher','classroom','admin'])+'boot();\n}\n'
open(A+'/platform.js','w').write(js)
shutil.copy(A+'/src/legal.js',A+'/legal.js')
css=open(W+'/site/styles.src.css').read()+open(W+'/portal/shell.css').read()+open(W+'/portal/class.css').read()+open(A+'/src/app.css').read()
F='/mnt/project-files/napta/fonts/'
for tok,f in [('RAKIK_R','HTRakikDisplay-Regular.otf'),('RAKIK_B','HTRakikDisplay-Bold.otf'),('OUT4','Outfit-400.ttf'),('OUT5','Outfit-500.ttf'),('OUT6','Outfit-600.ttf'),('OUT7','Outfit-700.ttf')]:
    css=css.replace('@@%s@@'%tok,base64.b64encode(open(F+f,'rb').read()).decode())
open(A+'/app.css','w').write(css)
