import bpy, bmesh, math, random, sys
from mathutils import Vector, Matrix, Euler
pi=math.pi
CUR=[]; M={}
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); CUR.clear(); M.clear()
def mat(name,col=(.6,.6,.6),metal=0,rough=.4,trans=0,emit=0,coat=0,ior=1.45,alpha=1,sss=0):
    if name in M: return M[name]
    m=bpy.data.materials.new(name); m.use_nodes=True
    b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    I=b.inputs; I['Base Color'].default_value=(*col,1); I['Metallic'].default_value=metal; I['Roughness'].default_value=rough
    I['Transmission Weight'].default_value=trans; I['IOR'].default_value=ior; I['Coat Weight'].default_value=coat; I['Alpha'].default_value=alpha
    if sss: I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=(.1,.1,.1)
    if emit: I['Emission Color'].default_value=(*col,1); I['Emission Strength'].default_value=emit
    M[name]=m; return m
def hx(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)
def brushed():
    if 'brushed' in M: return M['brushed']
    m=mat('brushed',(.60,.60,.60),1,.3); nt=m.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
    tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(2,2,160)
    nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=3; nz.inputs['Detail'].default_value=3
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.24; mr.inputs['To Max'].default_value=.42
    nt.links.new(tc.outputs['Object'],mp.inputs['Vector']); nt.links.new(mp.outputs[0],nz.inputs['Vector'])
    nt.links.new(nz.outputs[0],mr.inputs['Value']); nt.links.new(mr.outputs[0],b.inputs['Roughness']); return m
def std():
    return dict(S=mat('steel',(.62,.62,.62),1,.16),B=brushed(),D=mat('dark',(.022,.024,.026),0,.42),K=mat('rubber',(.012,.012,.013),0,.6),
     W=mat('white',(.78,.78,.77),0,.35),G=mat('glass',(.9,.95,.95),0,.03,1),GL=mat('darkglass',(.01,.012,.015),0,.06,coat=1),
     R=mat('red',hx('#c22a18'),0,.35),SC=mat('screen',hx('#0e2b38'),0,.2,emit=.6),LT=mat('ui',hx('#7fd3c0'),0,.3,emit=2.2),
     GR=mat('green',hx('#1b8a4a'),0,.35),Y=mat('yellow',hx('#e8a91c'),0,.35),WD=mat('wood',hx('#b98a52'),0,.75),CB=mat('carton',hx('#b07a45'),0,.85),
     O=mat('oil',hx('#e0a01c'),0,.05,.85,ior=1.47),GY=mat('grey',(.2,.21,.215),0,.45))
def add(me,m,loc=(0,0,0),rot=(0,0,0),bevel=0,smooth=35,seg=3):
    o=bpy.data.objects.new('o',me); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=rot
    if m: me.materials.append(m)
    if hasattr(me,'polygons'):
        for p in me.polygons: p.use_smooth=True
        me.set_sharp_from_angle(angle=math.radians(smooth))
    if bevel:
        b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=seg; b.limit_method='ANGLE'; b.harden_normals=True
    CUR.append(o); return o
def pyd(v,f):
    me=bpy.data.meshes.new('m'); me.from_pydata(v,[],f); 
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return me
def box(sx,sy,sz,loc,m,bevel=.006,rot=(0,0,0),seg=3):
    x,y,z=sx/2,sy/2,sz/2
    v=[(a*x,b*y,c*z) for c in(-1,1) for b in(-1,1) for a in(-1,1)]
    return add(pyd(v,[(0,1,3,2),(4,5,7,6),(0,1,5,4),(2,3,7,6),(0,2,6,4),(1,3,7,5)]),m,loc,rot,bevel,seg=seg)
def frus(a,b,c,d,h,loc,m,bevel=.004,open=False,rot=(0,0,0)):
    "alt a*b, üst c*d, yükseklik h; z=0 alt"
    v=[(-a/2,-b/2,0),(a/2,-b/2,0),(a/2,b/2,0),(-a/2,b/2,0),(-c/2,-d/2,h),(c/2,-d/2,h),(c/2,d/2,h),(-c/2,d/2,h)]
    f=[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
    if not open: f+=[(0,1,2,3),(4,5,6,7)]
    o=add(pyd(v,f),m,loc,rot,0 if open else bevel)
    if open: s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.012; s.offset=0
    return o
def lathe(pr,loc,m,seg=96,rot=(0,0,0),smooth=40):
    v=[];f=[];n=len(pr)
    for i in range(seg):
        a=2*pi*i/seg
        for r,z in pr: v.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(seg):
        j=(i+1)%seg
        for k in range(n-1): f.append((i*n+k,j*n+k,j*n+k+1,i*n+k+1))
    me=pyd(v,f); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    return add(me,m,loc,rot,0,smooth)
AX={'z':(0,0,0),'x':(0,pi/2,0),'y':(-pi/2,0,0)}
def cyl(r,h,loc,m,ax='z',r2=None,b=.004,seg=64,rot=None):
    r2=r if r2 is None else r2; b=min(b,r*.4,r2*.4 if r2 else b,h*.4)
    return lathe([(0,-h/2),(r-b,-h/2),(r-b*.3,-h/2+b*.3),(r,-h/2+b),(r2,h/2-b),(r2-b*.3,h/2-b*.3),(r2-b,h/2),(0,h/2)],loc,m,seg,rot or AX[ax])
def tube(pts,r,m,closed=False,smooth=True,loc=(0,0,0),rot=(0,0,0)):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=5; c.resolution_u=14; c.use_fill_caps=True
    s=c.splines.new('BEZIER' if smooth else 'POLY')
    P=s.bezier_points if smooth else s.points; P.add(len(pts)-1)
    for p,q in zip(P,pts):
        if smooth: p.co=q; p.handle_left_type=p.handle_right_type='AUTO'
        else: p.co=(*q,1)
    s.use_cyclic_u=closed; c.materials.append(m)
    o=bpy.data.objects.new('t',c); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=rot; CUR.append(o); return o
def rod(a,b,r,m): return tube([a,b],r,m,smooth=False)
def prism(poly,depth,loc,m,ax='y',bevel=.003,rot=None,solid=True,th=.006):
    "poly (u,v) düzlemde; ax derinlik ekseni: y -> (x,z), x -> (y,z), z -> (x,y)"
    n=len(poly); h=depth/2
    P={'y':lambda u,v,d:(u,d,v),'x':lambda u,v,d:(d,u,v),'z':lambda u,v,d:(u,v,d)}[ax]
    v=[P(a,b,-h) for a,b in poly]+[P(a,b,h) for a,b in poly]
    if solid: f=[tuple(range(n)),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    else: f=[(i,i+1,n+i+1,n+i) for i in range(n-1)]
    o=add(pyd(v,f),m,loc,rot or (0,0,0),bevel if solid else 0)
    if not solid: s=o.modifiers.new('s','SOLIDIFY'); s.thickness=th; s.offset=0
    return o
def text(s,size,loc,rot,m,depth=.001,al='CENTER',font=None):
    c=bpy.data.curves.new('x','FONT'); c.body=s; c.size=size; c.extrude=depth; c.align_x=al; c.align_y='CENTER'
    if FONT: c.font=bpy.data.fonts.load(FONT,check_existing=True)
    c.materials.append(m); o=bpy.data.objects.new('x',c); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=rot; CUR.append(o); return o
FONT=None
FR=(pi/2,0,0)  # yazı ön yüze (-y) bakar
def ball(r,loc,m,sub=2,s=(1,1,1)):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=r); me=bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); o=add(me,m,loc,smooth=180); o.scale=s; return o
def heap(c,R,H,g,m,n=500,shape='cone',box_=None):
    random.seed(5); bm=bmesh.new()
    for i in range(n):
        if box_: x=random.uniform(-box_[0],box_[0]); y=random.uniform(-box_[1],box_[1]); z=random.uniform(0,H)*(1-abs(x)/box_[0]*.5)
        else:
            a=random.random()*2*pi; r=R*math.sqrt(random.random()); x,y=r*math.cos(a),r*math.sin(a); z=H*(1-r/R)*1+random.uniform(-.3,.3)*g
        T=Matrix.Translation((x,y,z))@Euler((random.random()*6,random.random()*6,0)).to_matrix().to_4x4()@Matrix.Diagonal((1,1,.55,1))
        bmesh.ops.create_icosphere(bm,subdivisions=2,radius=g,matrix=T)
    me=bpy.data.meshes.new('h'); bm.to_mesh(me); bm.free()
    if not box_: lathe([(0,H-g*.5),(R*.98,-g*.3)],c,m)
    return add(me,m,c,smooth=180)
def group(fn,loc=(0,0,0),rz=0,s=1):
    n=len(CUR); fn(); new=CUR[n:]; e=bpy.data.objects.new('g',None); bpy.context.collection.objects.link(e)
    for o in new:
        if o.parent is None: o.parent=e
    e.location=loc; e.rotation_euler=(0,0,rz); e.scale=(s,)*3; CUR.append(e); return e
def bbox(objs=None):
    bpy.context.view_layer.update(); lo=Vector((1e9,)*3); hi=-lo; dg=bpy.context.evaluated_depsgraph_get()
    for o in objs or CUR:
        if o.type=='EMPTY': continue
        ev=o.evaluated_get(dg); me=ev.to_mesh()
        if not me: continue
        import numpy as np
        v=np.empty(len(me.vertices)*3,'f'); me.vertices.foreach_get('co',v); v=v.reshape(-1,3); mw=np.array(ev.matrix_world); v=v@mw[:3,:3].T+mw[:3,3]
        if len(v):
            for i in range(3): lo[i]=min(lo[i],float(v[:,i].min())); hi[i]=max(hi[i],float(v[:,i].max()))
        ev.to_mesh_clear()
    return lo,hi
def area(loc,to,sx,sy,p,col=(1,1,1)):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=p; l.color=col
    o=bpy.data.objects.new('l',l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def studio(bg=(.56,.55,.54),k=1.0,world=.32,floor=True,back=4.5):
    sc=bpy.context.scene; w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True
    b=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND'); b.inputs[0].default_value=(1,1,1,1); b.inputs[1].default_value=world
    if floor:
        n=len(CUR); pr=[(-9,0)]+[(back-1.6+1.6*math.sin(a),1.6-1.6*math.cos(a)) for a in [i*pi/2/14 for i in range(15)]]+[(back,12)]
        prism(pr,40,(0,0,0),mat('bg',bg,0,.62),ax='x',solid=False,th=.001); del CUR[n:]
    area((-3.6,-2.6,3.6),(0,0,.8),2.2,3.2,210*k); area((4.2,-1.2,2.6),(0,0,.8),1.4,3.4,150*k); area((0,.6,5),(0,0,0),4,2.4,190*k); area((0,-6,2.4),(0,0,.9),5,1.2,60*k)
    # metalde koyu yansıma için siyah kartlar
    n=len(CUR); bk=mat('card',(.004,)*3,0,.9)
    for x,y in((-1.9,-3.6),(2.3,-3.3)):
        o=box(.5,.02,5,(x,y,2.2),bk,0,rot=(0,0,math.atan2(-x,3.5)*-1)); o.visible_camera=False; o.visible_shadow=False; o.visible_diffuse=False
    del CUR[n:]
def fit(W=2.3,H=2.0):
    lo,hi=bbox(); s=min(W/max(hi.x-lo.x,(hi.y-lo.y)*.95),H/(hi.z-lo.z)); e=bpy.data.objects.new('fit',None); bpy.context.collection.objects.link(e)
    for o in CUR:
        if o.parent is None and o is not e: o.parent=e
    e.scale=(s,)*3; e.location=(-(lo.x+hi.x)/2*s,-(lo.y+hi.y)/2*s,-lo.z*s); return e,s
def camera(loc,to,lens=70,shift=(0,0)):
    c=bpy.data.cameras.new('c'); c.lens=lens; c.shift_x,c.shift_y=shift; o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o; return o
def render(path,w,h,spp=56,exp=0,q=90):
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True
    c.max_bounces=8; c.transmission_bounces=8; c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=4
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - High Contrast'; s.view_settings.exposure=exp
    r=s.render; r.resolution_x=w; r.resolution_y=h; r.resolution_percentage=100; r.image_settings.file_format='JPEG'; r.image_settings.quality=q; r.filepath=path; r.threads_mode='AUTO'
    bpy.ops.render.render(write_still=True)
def product(fn,path,rz=-.42,W=2.3,H=1.95,px=680,spp=56,cam=None):
    std_(); group(fn,rz=rz); fit(W,H); lo,hi=bbox(); studio()
    z=(hi.z)/2; camera(cam or (0,-8.2,2.35),(0,0,z*.97),lens=86); render(path,px,px,spp,exp=.12)
def std_():
    reset(); globals()['X']=std()
