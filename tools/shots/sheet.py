import sys, json
from PIL import Image, ImageDraw
d=sys.argv[1]; names=sys.argv[2].split(','); out=sys.argv[3]
m=json.load(open(d+'/marks.json'))
ims=[]
for n in names:
  im=Image.open(f'{d}/{n}.png').convert('RGB'); dr=ImageDraw.Draw(im)
  for k in m.get(n,{}).get('marks',[]):
    x,y,w,h=[v*2 for v in (k['x'],k['y'],k['w'],k['h'])]; dr.rectangle([x-4,y-4,x+w+4,y+h+4],outline=(255,115,64),width=5)
    if k['n']: dr.ellipse([x-22,y-22,x+10,y+10],fill=(255,115,64)); dr.text((x-10,y-14),str(k['n']),fill='white')
  im.thumbnail((900,900)); ims.append(im)
W=sum(i.width for i in ims)+10*len(ims); H=max(i.height for i in ims)
s=Image.new('RGB',(W,H),'white'); x=0
for i in ims: s.paste(i,(x,0)); x+=i.width+10
s.save(out)
