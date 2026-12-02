# Gabungkan sumber menjadi ../index.html  (jalankan: python3 src/build.py dari root repo)
import os
d=os.path.dirname(os.path.abspath(__file__));r=lambda f:open(os.path.join(d,f),encoding='utf-8').read()
app=r('app.js').replace('/*FORM*/',r('form.js')).replace('/*FEATURES*/',r('features.js'))
s=r('shell_head.html')+'<style>'+r('style.css')+'</style>'+r('shell_body.html')+'<script>\n'+app+'\n</script>\n</body>\n</html>\n'
open(os.path.join(d,'..','index.html'),'w',encoding='utf-8').write(s);print('index.html',len(s))
