import sys
from PIL import Image,ImageDraw
# hoja.py salida anchoCelda columnas archivos...
o,w,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);F=sys.argv[4:];I=[]
for f in F:
    m=Image.open(f).convert('RGB');I.append((f.split('/')[-1][:-4],m.resize((w,int(m.height*w/m.width)))))
R=[I[i:i+n] for i in range(0,len(I),n)];H=[max(m.height for _,m in r)+20 for r in R];c=Image.new('RGB',(n*(w+6),sum(H)),(40,40,40));d=ImageDraw.Draw(c);y=0
for r,h in zip(R,H):
    for i,(t,m) in enumerate(r):c.paste(m,(i*(w+6),y+16));d.text((i*(w+6)+3,y+2),t,fill='yellow')
    y+=h
c.save(o)
