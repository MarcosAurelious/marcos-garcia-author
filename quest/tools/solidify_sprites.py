"""Repair characters whose dark paint was erased with the black background.
Usage: python quest/tools/solidify_sprites.py ATLAS.json IMG_DIR OUT_DIR
The lost darks survive as (colour x alpha), so painting the sprite back over black restores the original art;
only the character's body is made solid, glows and dust stay soft. Frame positions never change; sheets come out at 2x."""
import json,sys,os,numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as N
A=json.load(open(sys.argv[1]));R=sys.argv[2];O=sys.argv[3]
INK=np.array([20,14,16.])
TIP,ANG,DST=(99,68),np.radians(33),(150,28)
disk=lambda r:np.hypot(*np.mgrid[-r:r+1,-r:r+1])<=r+.3
CLEAR={'spider','strider','titan','galvanic'}          # large flat gaps between limbs are sky, not cloth
STRAY={('charon','special'),('strider','special'),('galvanic','attack'),('minotaur','gore'),('chiron','move'),('chariot','idle'),('medusa','gaze'),('galvanic','walk'),('chiron','shoot'),('medusa','move'),('galvanic','wind')}
BEAM={('spider','special'):'L',('spider','attack'):'R',('strider','attack'):'R',('charon','attack'):'R',('medusa','gaze'):'R',('galvanic','special'):'LR',('titan','special'):'LR',('anubis','special'):'LR'}
def big(m,n):
    l,c=N.label(m,np.ones((3,3)))
    if not c:return m
    return np.isin(l,1+np.flatnonzero(N.sum(m,l,range(1,c+1))>=n))
def fix(f,k,an,kind):
    a=f[...,3].astype(float);P=f[...,:3]*(a[...,None]/255);rgb=f[...,:3].astype(float);h,w=a.shape
    mx=rgb.max(2);mn=rgb.min(2);sat=(mx-mn)/np.maximum(mx,1)
    if kind=='enemies':
        s=a>100
        if (k=='helios') or (k,an)==('minotaur','slam'):return f
        M=N.binary_closing(np.pad(s,6),disk(3))[6:-6,6:-6]
        hol=N.binary_fill_holes(M)&~M; M|=hol&~big(hol,60)
        if an=='gaze':M[:,42:]=s[:,42:]
        M=M|s; ink=1
    else:
        s=a>200
        blue=(sat>.35)&(rgb[...,2]>=rgb[...,0]+25)
        green=(sat>.3)&(rgb[...,1]>=rgb[...,0]+18)&(k=='charon')
        glow=(blue|green)&(a<225)
        if k in('titan','anubis'):
            hot=N.binary_dilation(big((P[...,0]>225)&(P[...,1]>150),4),disk(9 if k=='anubis' else 6))
            if k=='anubis':hot&=N.binary_dilation(big(N.binary_opening((a>0)&(a<200)&(sat>.6),disk(1)),25),disk(4))
            if k=='anubis':
                Y,X=np.mgrid[:h,:w];hot&=(X<w*.5)&(Y<h*.55) if an=='wind' else (X>w*(.6 if an=='attack' else .55))
            glow|=(a<200)&hot&(sat>.6)
        brt=big((P[...,2]>170)&(P[...,2]>P[...,0]+40),4)          # rim round blue blades, coils and beams
        glow|=(a<215)&N.binary_dilation(brt,disk(6))&(P[...,2]>=P[...,0]-4)&(P.max(2)<110)
        if (k,an)in(('charon','attack'),('charon','special')):glow|=(a<200)&N.binary_dilation(green&(P[...,1]>90),disk(6))
        if kind=='marcus' and w>150 and k!='n5':glow|=(a<215)&(np.mgrid[:h,:w][1]>w*.64)
        if an=='special':glow|=(a<200)&(k!='n')&(kind=='elites')
        # only glow that reaches the outside is a halo
        out=(a==0)|glow; l,c=N.label(np.pad(out,1,constant_values=1));halo=(l==l[0,0])[1:-1,1:-1]&glow
        M=(a>0)&~halo
        if k in CLEAR:
            flat=(a<60)&(P.max(2)<14); flat=N.binary_opening(flat,disk(1)); flat=big(flat,45); flat=N.binary_dilation(flat,disk(1))&(a<60)&(P.max(2)<16)
            if k in('titan','galvanic'):   # torso shadow stays solid
                flat[int(h*.35):int(h*.75)]&=False if an not in('walk',) else flat[int(h*.35):int(h*.75)]
            M&=~flat; a=np.where(flat,0,a)
        foot=np.zeros_like(M);foot[int(h*.955):]=1
        M=N.binary_opening(M,np.ones((2,2)))|s
        M&=~(foot&(a<170))
        low=np.zeros_like(M);low[int(h*.92):]=1;M&=~(low&(P.max(2)<30)&(a<140)&(kind=='marcus'))
        M=big(M,12)
        # tiny pinholes
        hol=~M&(a==0);M|=hol&~big(hol,14)&N.binary_closing(np.pad(M,4),disk(2))[4:-4,4:-4]
        ink=.35
    edge=M&~N.binary_erosion(np.pad(M,1),disk(1))[1:-1,1:-1]
    na=np.where(M,255.,a); na=np.where(edge,np.maximum(a,190),na)
    lost=(1-a/255)[...,None]
    solid=P+INK*lost*ink
    nr=np.where(M[...,None],np.where((edge&(a<190))[...,None],P*255/190+INK*lost*ink*.5,solid),rgb)
    if (k,an) in STRAY:   # scraps of the neighbouring pose, touching a side
        l,c=N.label(na>40,np.ones((3,3)));sz=N.sum(na>40,l,range(1,c+1)) if c else []
        if c:
            main=1+int(np.argmax(sz))
            for i in set(np.r_[l[:,:2].ravel(),l[:,-2:].ravel()])-{0,main}:
                if sz[i-1]<.25*sz[main-1]:na[N.binary_dilation(l==i,disk(2))&(l!=main)]=0
    yy,xx=np.mgrid[:h,:w]
    if (k,an)==('charon','special'):na[(xx<14)&(yy<h*.86)]=0
    if (k,an)==('strider','special'):na[(xx<26)&(yy<h*.6)]=0
    if (k,an)==('galvanic','attack'):na[((xx>=130)&(yy>=52))|((xx>=163)&(yy>=38))]=0
    if (k,an)==('minotaur','gore') and w>100:na[:,-4:]=0
    for side in BEAM.get((k,an),''):
        n=max(8,int(w*.13));r=np.ones(w);r[:n]=np.linspace(0,1,n)**.8
        na*=r if side=='L' else r[::-1]
    return np.dstack([nr,na]).clip(0,255).round().astype('u1')
def up2(f):   # premultiplied 2x enlargement, then a crisp edge and a light unsharp
    a=f[...,3:]/255.;p=np.dstack([f[...,:3]*a,f[...,3]]).astype('f4');h,w=a.shape[:2]
    p=np.dstack([np.array(Image.fromarray(np.pad(p[...,i],4),'F').resize((w*2+16,h*2+16),Image.LANCZOS))[8:-8,8:-8] for i in range(4)])
    al=p[...,3].clip(0,255);rgb=p[...,:3]/np.maximum(al[...,None]/255,.02)
    blur=np.dstack([N.gaussian_filter(p[...,i],1.3) for i in range(4)]);br=blur[...,:3]/np.maximum(blur[...,3:]/255,.02)
    rgb=rgb+.75*(rgb-br)*(al[...,None]>120)
    # sharpen hard edges only; soft glows keep their falloff
    near=N.maximum_filter(al,5)-N.minimum_filter(al,5)>200
    al=np.where(near,((al-128)*1.7+128),al)
    al=np.where(al<4,0,al); rgb[al==0]=0
    return np.dstack([rgb,al]).clip(0,255).round().astype('u1')
os.makedirs(O,exist_ok=True)
for name in('marcus','elites','enemies','sprites'):
    src=np.array(Image.open(f'{R}/{name}.webp').convert('RGBA'));H,W=src.shape[:2]
    done=set()
    if name=='elites':   # Anubis's thrust was cut through the spearhead: finish it with the head from his idle pose, on a new row
        x,y,w,h,ax,ay=A['anubis']['anims']['attack'][0]
        if w<180:
            ix,iy,iw,ih,*_=A['anubis']['anims']['idle'][0]
            idle=src[iy:iy+ih,ix:ix+iw].astype('f4');ys,xs=np.mgrid[:ih,:iw];cx,cy=TIP
            idle[...,:3]*=idle[...,3:]/255;idle[...,3]*=(np.hypot(xs-cx,ys-cy)<25)&((xs-cx)*np.cos(ANG)+(ys-cy)*np.sin(ANG)>-17)
            idle[...,:3]*=idle[...,3:]>0
            nw=180;fr=np.zeros((h,nw,4),'f4');fr[:,:133]=src[y:y+h,x:x+133];fr[...,:3]*=fr[...,3:]/255
            Y,X=np.mgrid[:h,:nw].astype('f4');u,v=X-DST[0],Y-DST[1]
            sx=cx+u*np.cos(ANG)-v*np.sin(ANG);sy=cy+u*np.sin(ANG)+v*np.cos(ANG)
            tip=np.dstack([N.map_coordinates(idle[...,i],[sy,sx],order=1) for i in range(4)])
            fr=tip+fr*(1-tip[...,3:]/255);fr[...,:3]/=np.maximum(fr[...,3:]/255,.004)
            src=np.vstack([src,np.zeros((h+4,W,4),'u1')]);src[H+2:H+2+h,2:2+nw]=fr.clip(0,255)
            A['anubis']['anims']['attack'][0]=[2,H+2,nw,h,ax,ay];H=src.shape[0]
            print('anubis.attack ->',A['anubis']['anims']['attack'][0])
    dst=np.zeros((H*2,W*2,4),'u1');one=np.zeros_like(src)
    for k,d in A.items():
        if d['img']!=f'img/{name}.webp':continue
        for an,fs in d['anims'].items():
            for x,y,w,h,*_ in fs:
                if (x,y,w,h) in done:continue
                done.add((x,y,w,h));f=src[y:y+h,x:x+w]
                f=f.copy() if name=='sprites' or k in('efx','fx') else fix(f,k,an,name)
                one[y:y+h,x:x+w]=f;dst[y*2:(y+h)*2,x*2:(x+w)*2]=up2(f)
    Image.fromarray(dst).save(f'{O}/{name}.webp',quality=88,alpha_quality=95,method=6)
    os.makedirs(O+'/1x/img',exist_ok=True);Image.fromarray(one).save(f'{O}/1x/img/{name}.webp',lossless=True)
json.dump(A,open(O+'/atlas.json','w'))
