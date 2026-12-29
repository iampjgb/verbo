"""Light every vertex with Cycles: each vertex gets one tiny square that no ray can see, mapped to one texel."""
import bpy,numpy as np,json,sys,math,time
SH=sys.argv[1]; SPP=int(sys.argv[2]); t0=time.time()
z=np.load(f'out/{SH}.npz'); P,N,T,I,L=z['P'],z['N'],z['T'],z['I'],z['lamps']; meta=json.load(open(f'out/{SH}.meta.json'))
ALB={'planks':(.52,.41,.29),'pitch':(.075,.055,.042),'weather':(.22,.185,.15),'beam':(.50,.39,.27),'pbeam':(.07,.052,.04),'straw':(.50,.39,.20),'misc':(.36,.35,.33),'flame':(.8,.5,.2)}
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'
def mesh(name,V,F):
    m=bpy.data.meshes.new(name); m.vertices.add(len(V)); m.vertices.foreach_set('co',V.astype('f4').ravel()); n=F.shape[1]
    m.loops.add(F.size); m.loops.foreach_set('vertex_index',F.astype('i4').ravel()); m.polygons.add(len(F)); m.polygons.foreach_set('loop_start',np.arange(0,F.size,n,dtype='i4')); m.update(); m.validate()
    o=bpy.data.objects.new(name,m); sc.collection.objects.link(o); return o
col=np.zeros((len(P),4),'f4');col[:,3]=1; keep=np.ones(len(I),bool)
for m in meta:
    col[m['v0']:m['v1'],:3]=np.array(ALB[m['mat']])*T[m['v0']:m['v1']]
    if m['mat']=='flame': keep[m['i0']:m['i1']]=False
o=mesh('ark',P,I[keep]); a=o.data.color_attributes.new('C','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.clip(col,0,.9).ravel())
def mat(name,attr):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); d=nt.nodes.new('ShaderNodeBsdfDiffuse'); u=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(d.outputs[0],u.inputs[0])
    if attr: v=nt.nodes.new('ShaderNodeVertexColor'); v.layer_name=attr; nt.links.new(v.outputs[0],d.inputs[0])
    else: d.inputs[0].default_value=(1,1,1,1)
    return m
o.data.materials.append(mat('ark','C'))
GR=-.9
gv=np.array([[-600,-600,GR],[600,-600,GR],[600,600,GR],[-600,600,GR]]); go=mesh('ground',gv,np.array([[0,1,2,3]])); gm=mat('g',None); gm.node_tree.nodes[0].inputs[0].default_value=(.36,.29,.20,1); go.data.materials.append(gm)
# probes: vertex pulled a little to the middle of its faces, lifted off the surface
F3=P[I].mean(1); c=np.zeros_like(P); w=np.zeros(len(P))
for k in range(3): np.add.at(c,I[:,k],F3); np.add.at(w,I[:,k],1)
c/=np.maximum(w,1)[:,None]; d=c-P; dl=np.linalg.norm(d,axis=1,keepdims=True); Q=P+d*np.minimum(.22,.16/np.maximum(dl,1e-6))+N*.012
up=np.where(np.abs(N[:,2:])>.9,[[1.,0,0]],[[0,0,1.]]); u=np.cross(up,N); u/=np.maximum(np.linalg.norm(u,axis=1,keepdims=True),1e-9); v=np.cross(N,u); r=np.minimum(.03,dl*.12+.004)
# ground lightmap probes appended: 512 x 256 texels over 280 x 140 m
gw,gh=512,256; gx=(np.arange(gw)+.5)/gw*280-140; gy=(np.arange(gh)+.5)/gh*140-70; X,Y=np.meshgrid(gx,gy); G=np.stack([X.ravel(),Y.ravel(),np.full(X.size,GR+.02)],-1)
Q=np.vstack([Q,G]); u=np.vstack([u,np.tile([1.,0,0],(len(G),1))]); v=np.vstack([v,np.tile([0,1.,0],(len(G),1))]); r=np.vstack([r,np.full((len(G),1),.27)])
n=len(Q); W=int(math.ceil(math.sqrt(n))); V=np.stack([Q-u*r-v*r,Q+u*r-v*r,Q+u*r+v*r,Q-u*r+v*r],1).reshape(-1,3); po=mesh('probe',V,np.arange(4*n).reshape(-1,4))
i=np.arange(n); x0=(i%W)/W; y0=(i//W)/W; e=1/W; uv=np.stack([np.stack([x0,y0],-1),np.stack([x0+e,y0],-1),np.stack([x0+e,y0+e],-1),np.stack([x0,y0+e],-1)],1)
ul=po.data.uv_layers.new(name='u'); ul.data.foreach_set('uv',uv.astype('f4').ravel())
img=bpy.data.images.new('b',W,W,float_buffer=True,alpha=False); pm=mat('p',None); tn=pm.node_tree.nodes.new('ShaderNodeTexImage'); tn.image=img; pm.node_tree.nodes.active=tn; po.data.materials.append(pm)
for k in('camera','diffuse','glossy','transmission','volume_scatter','shadow'): setattr(po,'visible_'+k,False)
# light
s=bpy.data.lights.new('sun','SUN'); s.energy=4.2; s.angle=.02; s.color=(1,.90,.76); so=bpy.data.objects.new('sun',s); sc.collection.objects.link(so)
from mathutils import Vector
SUN=Vector((.52,-.62,.60)).normalized(); so.rotation_euler=(-SUN).to_track_quat('-Z','Y').to_euler()
wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(.62,.78,1.0,1); wd.node_tree.nodes['Background'].inputs[1].default_value=1.35
for x,y,zz,dk in L:
    l=bpy.data.lights.new('l','POINT'); l.energy=260 if dk<2 else 130; l.color=(1,.70,.42); l.shadow_soft_size=.07; lo=bpy.data.objects.new('l',l); lo.location=(x,y,zz+.02); sc.collection.objects.link(lo)
cy=sc.cycles; cy.samples=SPP; cy.use_adaptive_sampling=False; cy.max_bounces=6; cy.diffuse_bounces=6; cy.use_denoising=False; cy.sample_clamp_indirect=6; cy.use_light_tree=True; cy.device='CPU'
sc.render.bake.margin=0; sc.render.bake.use_clear=True
bpy.context.view_layer.objects.active=po; po.select_set(True)
print('probes',n,W,'setup',time.time()-t0,flush=True)
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=0)
px=np.empty(W*W*4,'f4'); img.pixels.foreach_get(px); px=px.reshape(-1,4)[:n,:3]
np.savez(f'out/{SH}.light.npz',E=px[:len(P)],G=px[len(P):].reshape(gh,gw,3)); print('done',time.time()-t0,px.mean(0),px.max(0),flush=True)
