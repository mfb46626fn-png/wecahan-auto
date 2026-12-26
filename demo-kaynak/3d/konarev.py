from lib import *
import lib
def x(): return lib.X
def boya(n,c,r=.42): return mat(n,hx(c),0,r)
BE=lambda:boya('be','#e7e5df'); AN=lambda:boya('an','#33383c'); TU=lambda:boya('tu','#d4590f'); GRI=lambda:boya('gri','#9aa0a3'); CAM=lambda:mat('cam',(.03,.05,.06),0,.04,coat=1)
def oluk(L,H,p=.12,d=.018):
    "trapez profil: (u,derinlik)"
    pts=[];u=0
    while u<L-1e-6:
        for du,dd in((0,0),(p*.35,0),(p*.5,d),(p*.85,d)): 
            if u+du<=L: pts.append((u+du-L/2,dd))
        u+=p
    pts.append((L/2,0)); return pts
def duvar(L,H,loc,m,rz=0,p=.12,d=.018):
    pts=oluk(L,H,p,d); o=prism([(a,-b) for a,b in pts],H,loc,m,'z',solid=False,rot=(0,0,rz),th=.003); return o
def pencere(w,h,loc,rz=0,sh=.3,bars=False):
    X=x()
    def f():
        for s in(-1,1): box(.05,.05,h+.1,(s*(w/2+.02),0,0),BE(),.006); box(w+.09,.05,.05,(0,0,s*(h/2+.02)),BE(),.006)
        box(w,.012,h,(0,.0,0),CAM(),0); box(.035,.03,h,(0,-.006,0),BE(),.004)
        if sh:
            n=int(h*sh/.045)
            for i in range(n): box(w,.014,.042,(0,-.012,h/2-.022-i*.045),GRI(),.004)
        if bars:
            for i in range(1,5): box(.012,.012,h,(-w/2+w*i/5,-.04,0),AN(),.002)
    return group(f,loc,rz)
def kapi(w,h,loc,rz=0,m=None,win=False):
    X=x()
    def f():
        for s in(-1,1): box(.05,.06,h+.05,(s*(w/2+.02),0,h/2),AN(),.005)
        box(w+.09,.06,.05,(0,0,h+.02),AN(),.005); box(w,.04,h,(0,0,h/2),m or BE(),.006)
        for z in(.28,.68): box(w*.68,.006,h*.26,(0,-.021,h*z),m or BE(),.012)
        if win: box(w*.5,.01,h*.26,(0,-.024,h*.70),CAM(),0)
        box(.03,.02,.14,(w*.36,-.028,h*.47),X['S'],.004); tube([(w*.36,-.03,h*.49),(w*.36,-.07,h*.49),(w*.24,-.07,h*.49)],.010,X['S'],smooth=False)
    return group(f,loc,rz)
def konteyner(L=5.6,W=2.4,H=2.5,yaz=True):
    X=x(); z0=.12
    for a in(-1,1):
        for b in(-1,1): box(.14,.14,H,(a*(L/2-.07),b*(W/2-.07),H/2+z0),AN(),.012); box(.3,.3,.12,(a*(L/2-.15),b*(W/2-.15),.06),GRI(),.01)
    for z,hh in((z0+.08,.16),(z0+H-.08,.18)):
        for b in(-1,1): box(L,.13,hh,(0,b*(W/2-.065),z),AN(),.01)
        for a in(-1,1): box(.13,W,hh,(a*(L/2-.065),0,z),AN(),.01)
    box(L-.1,W-.1,.05,(0,0,z0+H-.02),GRI(),.01)
    zc=z0+H/2; duvar(L-.26,H-.3,(0,-W/2+.055,zc),BE()); duvar(W-.26,H-.3,(L/2-.055,0,zc),BE(),pi/2)
    duvar(W-.26,H-.3,(-L/2+.055,0,zc),BE(),-pi/2); box(L-.3,.03,H-.3,(0,W/2-.06,zc),BE())
    y=-W/2+.03; kapi(.86,2.02,(-L/2+1.0,y,z0+.17),m=TU()); pencere(1.1,1.0,(.0,y,z0+1.5)); pencere(1.1,1.0,(1.75,y,z0+1.5))
    pencere(.9,1.0,(L/2-.03,.0,z0+1.5),pi/2)
    box(1.0,.32,.14,(-L/2+1.0,-W/2-.18,.07),GRI(),.01)
    if yaz: text('KONAREV',.17,(L/2-.95,-W/2-.004,z0+H-.08),FR,X['W'],.002)
    box(.5,.05,.02,(-L/2+1.0,-W/2-.02,z0+H-.32),mat('lamba',(1,.93,.8),0,.3,emit=5),.004)
def ev():
    X=x(); L,W,H=5.4,4.0,2.5; z=.18; k=1.15
    box(L+.5,W+.5,.18,(0,0,.09),boya('beton','#a9a7a1',.8),.02)
    box(L,W,H,(0,0,z+H/2),BE(),.01)
    for a in[-L/2+i*L/6 for i in range(1,6)]: box(.012,.008,H,(a,-W/2-.002,z+H/2),GRI(),0)
    for b in[-W/2+i*W/4 for i in range(1,4)]: box(.008,.012,H,(L/2+.002,b,z+H/2),GRI(),0)
    prism([(-W/2,0),(W/2,0),(0,k)],L,(0,0,z+H),BE(),'x',.004)
    m=boya('cati','#9c3b22',.5); o_=.42; zt=z+H+k+.03; P=oluk(L+.7,1,.2,.035); al=math.atan2(k,W/2); ze=z+H-o_*math.tan(al)+.03
    for s in(-1,1):
        v=[];f=[]
        for i,(u,d) in enumerate(P):
            ny,nz=s*math.sin(al)*d,math.cos(al)*d; v+=[(u,s*(W/2+o_)+ny,ze+nz),(u,0+ny,zt+nz)]
            if i: j=2*i; f.append((j-2,j-1,j+1,j))
        q=add(pyd(v,f),m); mo=q.modifiers.new('s','SOLIDIFY'); mo.thickness=.012
        for e in(-1,1): prism([(s*(W/2+o_),ze-.14),(s*(W/2+o_),ze),(0,zt),(0,zt-.16)],.03,(e*(L/2+.33),0,0),X['W'],'x',.004)
        box(L+.66,.03,.14,(0,s*(W/2+o_),ze-.06),X['W'],.004)
    box(L+.7,.24,.03,(0,0,zt+.05),m,.01)
    y=-W/2; kapi(.95,2.05,(-.35,y-.01,z),m=AN(),win=True); pencere(1.3,1.1,(-1.75,y-.01,z+1.45),sh=0); pencere(1.3,1.1,(1.45,y-.01,z+1.45),sh=0); pencere(1.1,1.1,(L/2+.01,-.7,z+1.45),pi/2,sh=0); pencere(.6,.6,(L/2+.01,1.1,z+1.7),pi/2,sh=0)
    box(1.7,1.0,.06,(-.35,y-.55,z+2.35),m,.01,rot=(.16,0,0))
    for a in(-1.1,.4): box(.08,.08,2.2,(a,y-.95,z+1.1),AN(),.01)
    box(1.7,1.3,.18,(-.35,y-.75,.09),boya('beton','#a9a7a1',.8),.02)
def panel(m1,L=1.9,W=1.0,t=.10):
    def f():
        core=mat('pur',hx('#e3b84a'),0,.85); box(L,W,t-.012,(0,0,t/2),core,.002); box(L,W,.006,(0,0,.003),BE(),.001)
        n=5; pts=[]
        for i in range(n):
            c=-W/2+W*(i+.0)/(n-1)*.96+.02
            for du,h in((-.06,0),(-.028,.045),(.028,.045),(.06,0)): pts.append((min(W/2,max(-W/2,c+du)),t+h))
        prism(pts,L,(0,0,0),m1,'x',solid=False,th=.004)
        for q in range(n):
            c=-W/2+W*q/(n-1)*.96+.02; a,b=max(-W/2,c-.055),min(W/2,c+.055); prism([(a,t-.006),(b,t-.006),(min(W/2,c+.028),t+.041),(max(-W/2,c-.028),t+.041)],L-.004,(0,0,0),core,'x',0)
    return f
def paneller():
    for i,(m,dx) in enumerate(((GRI(),0),(BE(),.10),(TU(),.24))): group(panel(m),(dx-.1,0,i*.155))
def wc():
    X=x(); H=2.3
    def k(m):
        def f():
            box(1.12,1.12,.12,(0,0,.06),AN(),.01)
            for a in(-1,1):
                for b in(-1,1): box(.07,.07,H,(a*.53,b*.53,.12+H/2),AN(),.01)
            for r in range(4):
                g=(0,-pi/2,pi/2,pi)[r]
                if r==0: continue
                duvar(1.0,H-.1,(math.sin(-g)*-.52 if False else (.52 if r==2 else -.52 if r==1 else 0),(.52 if r==3 else 0),.12+H/2),BE(),{1:-pi/2,2:pi/2,3:pi}[r],.1,.014)
            box(1.0,.02,H-.1,(0,-.50,.12+H/2),BE()); kapi(.72,1.95,(0,-.525,.14),m=m)
            box(1.2,1.2,.09,(0,0,.12+H+.03),AN(),.015); box(.95,.95,.05,(0,0,.12+H+.1),BE(),.02); cyl(.05,.35,(.38,.38,.12+H+.2),GRI()); cyl(.07,.03,(.38,.38,.12+H+.39),GRI())
            for i in range(5): box(.3,.012,.018,(.525,.0,0),GRI()) if False else box(.012,.32,.02,(.53,0,2.0+i*.04),AN(),.002,rot=(0,.5,0))
        return f
    group(k(TU()),(-.60,0,0)); group(k(AN()),(.60,0,0)); 
    for a,s in((-.60,'WC'),(.60,'DUŞ')): box(.26,.006,.15,(a,-.552,1.62+.14),X['W'],.004); text(s,.09,(a,-.557,1.62+.14),FR,X['D'],.001)
def guv():
    X=x(); W=1.5; H=2.3
    box(W+.1,W+.1,.12,(0,0,.06),AN(),.01)
    for a in(-1,1):
        for b in(-1,1): box(.09,.09,H,(a*(W/2-.045),b*(W/2-.045),.12+H/2),AN(),.01)
    for loc,rz in(((0,-W/2+.04,.62),0),((W/2-.04,0,.62),pi/2),((-W/2+.04,0,.62),-pi/2)):
        duvar(W-.18,.98,loc,BE(),rz,.1,.014)
    for loc,sx,sy in(((0,-W/2+.04,1.72),W-.18,.012),((W/2-.04,0,1.72),.012,W-.18)): box(sx,sy,1.12,loc,mat('acikcam',(.55,.68,.70),0,.02,.75),0)
    box(W-.16,.05,.05,(0,-W/2+.04,1.13),AN()); box(.05,W-.16,.05,(W/2-.04,0,1.13),AN()); box(.045,.05,1.1,(0,-W/2+.04,1.7),AN())
    box(W-.1,.03,H,(0,W/2-.04,.12+H/2),BE()); box(.03,W-.1,1.2,(-W/2+.05,0,1.8),BE())
    box(.9,.45,.04,(.1,-.45,.98),X['WD'],.006); box(.1,.4,.4,(.3,.3,.8),AN(),.03); box(.4,.4,.07,(.1,.3,.6),AN(),.03)
    box(W+.42,W+.42,.12,(0,0,.12+H+.06),TU(),.02); box(W+.2,W+.2,.05,(0,0,.12+H+.14),AN(),.02); text('GÜVENLİK',.09,(0,-W/2-.215,.12+H+.06),FR,X['W'],.002)
    box(1.3,.35,.02,(0,-W/2+.05,.12+H-.02),mat('lamba',(1,.93,.8),0,.3,emit=4),.004)
def boru():
    X=x(); L=1.9; g=mat('galv',(.55,.57,.58),1,.32); bk=mat('siyahb',(.10,.105,.11),1,.38); r=.05
    def ro(a,z,rr,m): lathe([(rr*.88,-L/2),(rr,-L/2),(rr,L/2),(rr*.88,L/2),(rr*.88,-L/2)],(0,a,z),m,40,rot=(0,pi/2,0))
    n=0
    for k in range(5):
        for i in range(6-k): ro(-.62+ (i+k/2)*2*r+0*r, .06+r+k*r*1.732,r,g)
    def ks(b,z,s,m):
        t=.006
        for q in(-1,1): box(L,t,s,(0,b+q*(s/2-t/2),z),m,.001); box(L,s,t,(0,b,z+q*(s/2-t/2)),m,.001)
    for k in range(4):
        for i in range(5): ks(.10+i*.085,.06+.0425+k*.085,.083,bk)
    for a in(-.6,.6): box(.1,1.35,.06,(a,-.1,.03),X['WD'],.005)
    st=TU()
    for a in(-.55,.55):
        h=.06+4*.085+.003; box(.03,.43,.004,(a,.27,h),st,.001); box(.03,.004,.35,(a,.27-.215,.06+.17),st,.001)
def trapez():
    X=x()
    for i,(m,dx) in enumerate(((mat('galv2',(.55,.57,.58),1,.3),0),(AN(),.12),(boya('kir','#9c2f1f'),.24),(BE(),.36),(TU(),.48))):
        for j in range(2):
            pts=oluk(1.0,0,.2,.045); prism([(a,b) for a,b in pts],1.9,(dx-.2,0,.05+i*.075+j*.012),m,'x',solid=False,th=.004)
    for a in(-.7,.0,.55): box(.1,1.1,.05,(a-.1,0,.022),X['WD'],.005)
def blok():
    X=x(); con=boya('biriket','#8f8d88',.92); b=next(n for n in con.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    nt=con.node_tree
    if not any(n.type=='TEX_NOISE' for n in nt.nodes):
        nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=60; bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.6; bp.inputs['Distance'].default_value=.01; nt.links.new(nz.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    def bl():
        for s in(-1,1): box(.39,.03,.19,(0,s*.08,.095),con,.004)
        for a in(-.18,0,.18): box(.03,.14,.19,(a,0,.095),con,.003)
    for i in range(6): box(1.2,.10,.022,(0,-.45+i*.18,.130),X['WD'],.003)
    for a in(-.5,0,.5):
        box(.10,1.0,.02,(a,0,.108),X['WD'],.003)
        for q in(-.42,0,.42): box(.10,.12,.09,(a,q,.05),X['WD'],.003)
    for k in range(4):
        for i in range(3):
            for j in range(5):
                if k==3 and (i==2 or (i==1 and j<2)): continue
                group(bl,(-.395+i*.395,-.40+j*.20,.142+k*.193))
URUN=dict(p01=(konteyner,-.42,dict(cam=(0,-8.6,2.1))),p02=(ev,-.5,dict(cam=(0,-8.6,2.3))),p03=(paneller,-.5,dict(cam=(0,-7.8,3.2))),p04=(wc,-.4),p05=(guv,-.45),p06=(boru,-.9,dict(cam=(0,-7.8,3.0))),p07=(trapez,-.8,dict(cam=(0,-7.8,3.2))),p08=(blok,-.5,dict(cam=(0,-7.8,3.2))))
