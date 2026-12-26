import json,glob,re,sys
def keys(e): return {k.strip().lower() for k in re.split(r'[/→,]',re.sub(r'\(.*?\)','',e)) if k.strip()}
new=json.load(open(sys.argv[1]))['hasla']; me=json.load(open(sys.argv[1]))['modul']
old={}
for f in glob.glob('angielski/moduly/*-slownictwo.json'):
  d=json.load(open(f))
  if d['modul']==me: continue
  for h in d['hasla']:
    for k in keys(h['en']): old.setdefault(k,h['id'])
for h in new:
  d=[k+':'+old[k] for k in keys(h['en']) if k in old]
  if d: print(h['id'],h['en'],d)
