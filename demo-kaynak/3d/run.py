import sys,importlib,time
import lib
sec=sys.argv[1]; ids=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2]!='all' else None; spp=int(sys.argv[3]) if len(sys.argv)>3 else 56; px=int(sys.argv[4]) if len(sys.argv)>4 else 680
import os; out=f'cikti/{sec}/img'; os.makedirs(out,exist_ok=True); m=importlib.import_module(sec)
for k,v in m.URUN.items():
    if ids and k not in ids: continue
    t=time.time(); lib.product(v[0],f'{out}/{k}.jpg',rz=v[1],px=px,spp=spp,**(v[2] if len(v)>2 else {})); print(sec,k,round(time.time()-t,1),flush=True)
