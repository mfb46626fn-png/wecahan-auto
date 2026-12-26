import sys,time,os
from lib import *
import lib, makine as mk, kuzinay as kz, bidora as bi, konarev as kn
def begin(): reset(); lib.X=std(); return lib.X
MIR=[1]
def put(fn,x,y,h=None,rz=0,w=None,z=0):
    x*=MIR[0]
    n=len(CUR); e=group(fn,rz=rz); lo,hi=bbox([o for o in CUR[n:] if o is not e]); s=h/(hi.z-lo.z) if h else w/(hi.x-lo.x); e.scale=(s,)*3; e.location=(x-(lo.x+hi.x)/2*s,y-(lo.y+hi.y)/2*s,z-lo.z*s); return e
P=int(sys.argv[2]) if len(sys.argv)>2 else 100; SP=int(sys.argv[3]) if len(sys.argv)>3 else 56
def out(sec,n,w,h,exp=.1): render(f'cikti/{sec}/img/{n}.jpg',w*P//100,h*P//100,SP,exp)
def hero_cam(): camera((0,-9,1.55),(0,0,.98),lens=60)
def hero(sec):
    X=begin()
    if sec=='makine':
        put(mk.paket,1.45,0,2.0,-.5); put(mk.dolum,2.2,1.1,1.5,-.45); put(mk.degirmen,.62,.95,1.3,-.35)
        put(lambda:mk.bag((0,0,.15)),.55,-1.15,.42,-.25); put(lambda:mk.bag((0,0,.15),0,1,mat('merc2',hx('#5d7a35'),0,.55)),.92,-1.3,.42,.2)
        random.seed(9)
        for i in range(260): a=random.gauss(0,.32); ball(.017,(a*MIR[0],-1.3+random.gauss(0,.10),.012+max(0,.09-abs(a-.05)*.25)*random.random()),mk.merc(),2,(1,1,.55))
        studio(hx('#8f5206'),.95,.25)
    if sec=='kuzinay':
        put(kz.kuzine,1.0,.1,1.3,-.5); put(kz.doner,2.0,.35,1.7,-.45); put(kz.cayk,2.15,-.75,.92,-.15); put(kz.araba,.72,1.5,1.45,-.4)
        def tn(): lathe([(0,.0),(.14,.0),(.15,.01),(.15,.2),(.157,.206),(.146,.202),(.143,.012),(0,.01)],(0,0,0),X['S']); tube([(-.15,-.05,.15),(-.2,-.04,.16),(-.2,.04,.16),(-.15,.05,.15)],.008,X['S']); tube([(.15,-.05,.15),(.2,-.04,.16),(.2,.04,.16),(.15,.05,.15)],.008,X['S'])
        put(tn,.38,-.95,.32,.3); studio(hx('#0d4a9a'),.95,.25)
    if sec=='bidora':
        put(bi.varil,2.05,.75,1.75,.3); put(bi.ibc,1.05,1.25,1.5,-.45); put(bi.bidon(.29,.25,.44,bi.BEY(),bi.TUR()),1.3,-.1,1.12,-.25); put(bi.bidon(.24,.19,.36,bi.SAR(),X['D']),.62,-.45,.78,.15); put(bi.kova(bi.KIR(),bi.BEY()),2.1,-.65,.78,.1); put(bi.sise(bi.MAV(),X['D'],.25,.043,1.15,'sprey'),1.55,-1.1,.6,.2); put(bi.sise(bi.BEY(),bi.KIR(),.17,.034,1.1),.22,-.95,.42)
        studio(hx('#006b60'),.95,.25)
    if sec=='konarev':
        put(kn.konteyner,1.42,.9,None,-.42,2.5); put(kn.blok,2.2,-.75,.6,-.4); put(kn.paneller,.95,-1.0,None,-.35,1.2)
        studio(hx('#4a5259'),.95,.2)
    hero_cam(); out(sec,'hero' if MIR[0]>0 else 'hero-ar',1920,1080,.05)
def layers(sec):
    X=begin()
    if sec=='makine':
        o=0; lathe([(.085,0),(.085,.1),(.40,.44),(.41,.52),(.395,.52),(.385,.45),(.07,.11),(.07,0)],(0,0,1.62),X['S'])
        lathe([(.105,0),(.105,.12),(.15,.18),(.30,.31),(.32,.33),(.31,.335),(.14,.19),(.092,.13),(.092,0)],(0,0,1.18),X['S']); 
        lathe([(.092,0),(.092,.42),(.082,.42),(.082,0),(.092,0)],(0,0,.68),X['B']); random.seed(1)
        for s in(-1,1): box(.62,.08,.10,(0,s*.10-.02,.50),mk.acc(),.01); box(.56,.02,.03,(0,s*.10-.02-s*.05,.50),X['K'],.004)
        mk.bag((0,-.02,.20),0,.95)
        for i in range(90): ball(.012,(random.uniform(-.045,.045),random.uniform(-.045,.045),1.53+random.uniform(0,.10)),mk.merc(),1,(1,1,.6))
        fitw=2.1
    if sec=='kuzinay':
        kz.izgara(0,0,1.45,.86); D=X['D']
        lathe([(0,.05),(.17,.045),(.19,.03),(.19,.0),(0,.0)],(0,0,1.12),mat('emaye',(.02,.02,.022),0,.18,coat=1))
        br=mat('pirinc',hx('#b8892f'),1,.28); lathe([(.09,0),(.20,0),(.205,.02),(.205,.07),(.19,.085),(.09,.085),(.09,0)],(0,0,.80),br)
        for i in range(36): a=2*pi*i/36; box(.012,.014,.04,(.203*math.cos(a),.203*math.sin(a),.85),D,.001,rot=(0,0,a))
        lathe([(0,0),(.10,.0),(.13,.03),(.24,.06),(.25,.09),(.23,.09),(.12,.06),(0,.05)],(0,0,.50),X['B']); cyl(.05,.16,(0,0,.44),X['S']); tube([(0,0,.40),(0,-.1,.38),(.25,-.12,.38),(.45,-.12,.38)],.022,br); box(.95,.95,.03,(0,0,.18),X['B'],.012)
    if sec=='bidora':
        for i,(m,t) in enumerate(((bi.TUR(),.03),(mat('geri',hx('#5a5f62'),0,.6),.09),(mat('nat2',(.86,.88,.86),0,.3),.035))):
            n=24; W=1.15; arc=[(W*(k/n-.5),.30*math.cos((k/n-.5)*2.0)) for k in range(n+1)]; low=[(a,b-t) for a,b in arc[::-1]]
            prism(arc+low,.80,(0,0,1.15-i*.38),m,'y',.008,rot=(0,0,-.5))
    if sec=='konarev':
        def top():
            pts=[];
            for i in range(5):
                c=-.5+i*.24
                for du,h in((-.06,0),(-.028,.05),(.028,.05),(.06,0)): pts.append((min(.5,max(-.5,c+du)),h))
            prism(pts,1.35,(0,0,0),kn.TU(),'x',solid=False,th=.008)
        group(top,(0,0,1.35),-.6); group(lambda:box(1.35,1.0,.22,(0,0,0),mat('pur',hx('#e3b84a'),0,.85),.004),(0,0,.95),-.6); group(lambda:box(1.35,1.0,.012,(0,0,0),kn.BE(),.002),(0,0,.55),-.6)
    fit(2.05,2.05); lo,hi=bbox(); studio((.018,.021,.023),1.5 if sec in('makine','kuzinay') else .8,.22 if sec in('makine','kuzinay') else .06)
    camera((0,-8.2,3.0),(0,0,hi.z/2),lens=100); out(sec,'layers',1000,1000,.15)
def oem(sec):
    X=begin()
    if sec=='makine':
        box(5,.1,4,(0,.35,1),X['B'],0); box(2.05,.22,1.42,(0,.1,1),X['W'],.05,seg=6); box(1.72,.02,1.02,(0,-.015,1.07),X['SC'],.004)
        box(1.72,.004,.12,(0,-.027,1.52),mat('bar',hx('#14506a'),0,.3,emit=.8),0); text('DOLTAR',.062,(-.66,-.031,1.52),FR,X['LT'],.0004)
        for i in range(3): box(.44,.004,.15,(-.56+i*.56,-.027,.68),mat('bar'),.0); box(.2,.002,.022,(-.56+i*.56,-.031,.68),X['LT'],0)
        for i,k in enumerate(('GR','R')): cyl(.045,.05,(.62+i*.16,-.03,.42),X[k],'y')
        cyl(.06,.05,(-.75,-.03,.42),X['D'],'y'); bgc=hx('#8f5206'); ex=0
        studio(bgc,.8,.25); camera((0,-7,1.35),(0,0,1.0),lens=80); out(sec,'oem',1350,900,-.1); return
    if sec=='kuzinay':
        B,S=X['B'],X['S']; kz.ped((-1.0,1.0),(-.28,.28),.16); box(2.3,.72,.05,(0,0,1.02),S,.008); box(2.3,.03,.14,(0,.35,1.11),S,.006); box(2.24,.66,.84,(0,.01,.58),B,.008); box(2.1,.02,.70,(0,-.335,.58),B,.008)
        lathe([(0,.0),(.14,.0),(.15,.01),(.15,.2),(.157,.206),(.146,.202),(.143,.012),(0,.01)],(-.75,.05,1.045),S); box(.5,.32,.03,(.55,0,1.062),mat('kesme',hx('#e9e6dc'),0,.5),.008); random.seed(1)
        for i in range(5): ball(.045,(.42+i*.07,random.uniform(-.06,.06),1.118),mat('dom',hx('#c5301a'),0,.22),3,(1,1,.88))
        studio(hx('#0d4a9a'),.95,.25); camera((0,-7,1.5),(0,0,.60),lens=86); out(sec,'oem',1350,900,.05); return
    if sec=='bidora':
        w,d,h=1.5,1.1,2.0; bi.bidon(w,d,h,bi.BEY(),bi.TUR(),False)(); studio(hx('#006b60'),.8,.25); camera((0,-7,1.3),(0,0,.95),lens=88); out(sec,'oem',1350,900,-.05); return
    if sec=='konarev':
        L,W,H=3.4,1.6,1.7; z0=.1
        for a in(-1,1): box(.12,.12,H,(a*(L/2-.06),-W/2+.06,H/2+z0),kn.AN(),.012)
        for z in(z0+.07,z0+H-.07): box(L,.12,.14,(0,-W/2+.06,z),kn.AN(),.01)
        box(L-.05,W,H-.06,(0,.12,z0+H/2),kn.GRI(),.01); kn.duvar(L-.22,H-.24,(0,-W/2+.05,z0+H/2),kn.BE(),0,.115,.016)
        for a in(-1,1): box(.26,.26,.1,(a*(L/2-.13),-W/2+.13,.05),kn.GRI(),.01)
        studio(hx('#4a5259'),.9,.2); camera((0,-8,1.25),(0,0,.95),lens=66); out(sec,'oem',1350,900,-.05)
def pallet(sec):
    X=begin(); WD=X['WD']
    def tp(w,d):
        for i in range(7): box(w,d/9,.022,(0,-d/2+d/18+i*(d-d/9)/6,.133),WD,.003)
        for a in(-1,0,1):
            box(.1,d,.022,(a*(w/2-.05),0,.111),WD,.003)
            for b in(-1,0,1): box(.1,.13,.09,(a*(w/2-.05),b*(d/2-.065),.055),WD,.003)
    def koli(w,d,h,s,sub):
        def f():
            box(w-.004,d-.004,h-.004,(0,0,h/2),X['CB'],.004); box(.05,d,.002,(0,0,h),mat('bant',hx('#d9c49b'),0,.4),0); text(s,w*.17,(0,-d/2-.001,h*.58),FR,mat('mur',hx(sub[1]),0,.7),.0004); text(sub[0],w*.062,(0,-d/2-.001,h*.36),FR,mat('mur'),.0004)
        return f
    if sec=='makine':
        def g():
            tp(1.2,1.0); w,d,h=1.1,.9,1.15
            for z in range(8):
                box(w,.018,.128,(0,-d/2,.21+z*.144),WD,.003); box(.018,d,.128,(w/2,0,.21+z*.144),WD,.003)
            box(w,d,.03,(0,0,.145+h),WD,.004); box(w-.03,d-.03,h,(0,0,.15+h/2),mat('ic',(.03,.025,.02),0,.9),0)
            for a in(-1,0,1): box(.09,.022,h,(a*(w/2-.045),-d/2-.018,.145+h/2),WD,.003)
            for a in(-1,1): box(.022,.09,h,(w/2+.018,a*(d/2-.045),.145+h/2),WD,.003)
            text('DOLTAR',.13,(-.25,-d/2-.010,.93),FR,X['D'],.002) if False else None
            box(.44,.012,.30,(-.26,-d/2-.012,.86),X['W'],.003); text('DOLTAR',.085,(-.26,-d/2-.020,.91),FR,X['D'],.001); text('PACKING MACHINE',.036,(-.26,-d/2-.020,.81),FR,X['D'],.0006)
        put(g,-.35,.1,1.5,-.4); put(mk.bantkap,1.25,-.35,None,-.3,1.35)
    if sec=='kuzinay':
        def g():
            tp(1.2,.8)
            for i in range(2):
                for z in range(2):
                    group(koli(.58,.76,.52,'KUZINAY',('GAS RANGE','#173f77')),(-.295+i*.59,0,.146+z*.522))
        put(g,-.45,.1,1.45,-.4); put(kz.cayk,1.15,-.3,1.05,-.2)
    if sec=='bidora':
        def g():
            tp(1.2,.8); f=bi.bidon(.29,.19,.38,bi.MAV(),bi.BEY()); f2=bi.bidon(.29,.19,.38,bi.BEY(),bi.TUR())
            for z in range(3):
                for i in range(4):
                    for j in range(4):
                        if z==2 and j<1 and i>1: continue
                        if j>1 and z<2 and 0<i<3: continue
                        group(f if z%2==0 else f2,(-.445+i*.297,-.295+j*.197,.146+z*.352))
        put(g,-.35,.1,1.65,-.4); put(bi.kova(bi.TUR(),bi.BEY()),1.2,-.5,.6,-.1); put(bi.bidon(.24,.19,.36,bi.SAR(),X['D']),1.55,.1,.7,-.2)
    if sec=='konarev':
        def g():
            for a in(-.7,0,.7): box(.1,1.0,.09,(a,0,.045),WD,.004)
            for i in range(5): group(kn.panel((kn.TU(),kn.BE())[i%2],1.9,1.0),(0,0,.09+i*.15))
            for a in(-.55,.55):
                box(.035,1.02,.004,(a,0,.885),X['D'],.001); box(.035,.004,.80,(a,-.505,.49),X['D'],.001)
        put(g,-.35,.15,None,-.4,2.3); put(kn.blok,1.45,-.45,.75,-.4)
    studio(); camera((0,-8.4,2.4),(.15,0,.68),lens=74); out(sec,'pallet',1200,800,.12)
def heroar(sec): MIR[0]=-1; hero(sec); MIR[0]=1
F=dict(hero=hero,heroar=heroar,layers=layers,oem=oem,pallet=pallet)
for a in sys.argv[1].split(','):
    s,n=a.split(':')
    for k in (F if n=='all' else n.split('+')): t=time.time(); F[k](s); print('OK',s,k,round(time.time()-t,1),flush=True)
