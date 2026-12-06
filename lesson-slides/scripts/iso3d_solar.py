# -*- coding: utf-8 -*-
"""
아이소메트릭(3D처럼 보이는) 그림 도우미 + 태양 전지 셀·모듈·어레이 견본.
python iso3d_solar.py → cell/module/array .embed.html(애니메이션 포함)과 .html(미리 보기) 생성.
슬라이드에 넣을 때는 <style>을 뺀 <svg>만 인라인으로 넣거나, 애니메이션째 <x-embed>로 넣는다.
P(x,y,z) = 3D 좌표 → 화면 좌표. panel() = 비스듬한 판(틀·두께·셀 격자·광택). 다른 단원 그림도 이 함수로 만든다.
"""
import math,os
C=math.cos(math.radians(30)); S=math.sin(math.radians(30))
def P(x,y,z,ox,oy,k=1.0): return (ox+(x-y)*C*k, oy+(x+y)*S*k - z*k)
def pts(L): return ' '.join('%.1f,%.1f'%p for p in L)
def poly(L,fill,extra=''): return '<polygon points="%s" fill="%s"%s/>'%(pts(L),fill,extra)
def ln(a,b,col,w,extra=''): return '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="%s"%s/>'%(a[0],a[1],b[0],b[1],col,w,extra)
CSS='<style>.eroot,html,body{margin:0}.in{animation:in .8s cubic-bezier(.2,.8,.2,1) both}@keyframes in{from{opacity:0;transform:translateY(-30px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.in{animation:none}}</style>'

def panel(u0,v0,w,d,tilt,ox,oy,k,cols,rows,frame=6,thick=10,fine=True):
    t=math.tan(math.radians(tilt))
    pp=lambda u,v,h=0:P(u0+u,v0+v,(d-v)*t+h,ox,oy,k)
    o=[]
    o.append(poly([pp(w+frame,-frame),pp(w+frame,d+frame),pp(w+frame,d+frame,-thick),pp(w+frame,-frame,-thick)],'#8a949e'))
    o.append(poly([pp(-frame,d+frame),pp(w+frame,d+frame),pp(w+frame,d+frame,-thick),pp(-frame,d+frame,-thick)],'#a9b2bb'))
    o.append(poly([pp(-frame,-frame),pp(w+frame,-frame),pp(w+frame,d+frame),pp(-frame,d+frame)],'#c9d0d6'))
    o.append(poly([pp(0,0),pp(w,0),pp(w,d),pp(0,d)],'#1f3f73'))
    cw=w/cols; ch=d/rows
    if fine:
        for i in range(cols):
            for q in (0.3,0.7):
                u=(i+q)*cw; o.append(ln(pp(u,0),pp(u,d),'#9fb6d6','0.8'))
    gw='2.4' if fine else '1.4'
    for i in range(1,cols): o.append(ln(pp(i*cw,0),pp(i*cw,d),'#e9eef3',gw))
    for j in range(1,rows): o.append(ln(pp(0,j*ch),pp(w,j*ch),'#e9eef3',gw))
    o.append(poly([pp(0,0),pp(w*0.45,0),pp(0,d*0.35)],'#ffffff',' opacity=".14"'))
    return ''.join(o)

def cell():
    W,H=460,420; ox,oy=W/2,110; s=230
    f=lambda u,v,h=0:P(u-s/2,v-s/2,h,ox,oy+70)
    c=24
    oc=lambda h:[f(c,0,h),f(s-c,0,h),f(s,c,h),f(s,s-c,h),f(s-c,s,h),f(c,s,h),f(0,s-c,h),f(0,c,h)]
    o=[poly(oc(-10),'#20324d')]
    o.append(poly([f(c,0),f(s-c,0),f(s,c),f(s,s-c),f(s-c,s),f(c,s),f(0,s-c),f(0,c)],'#1f3f73'))
    for i in range(1,28): v=i*s/28; o.append(ln(f(5,v),f(s-5,v),'#8fa9cf','0.8'))
    for u in (s*.25,s*.5,s*.75): o.append(ln(f(u,3),f(u,s-3),'#e8edf3','3.4'))
    o.append(poly([f(0,c),f(c,0),f(s*.55,0),f(0,s*.55)],'#ffffff',' opacity=".10"'))
    return W,H,''.join(o)

def module():
    W,H=460,420
    return W,H,panel(-95,-150,190,300,10,W/2+10,H/2-10,1.0,6,10)

def array():
    W,H=560,420; ox,oy,k=W/2+30,H/2+10,0.46
    w,d=190,170
    one=panel(0,0,w,d,25,0,0,k,6,10,frame=5,thick=8,fine=False)
    # legs for one module
    t=math.tan(math.radians(25)); legs=''
    for (u,v) in ((12,d-6),(w-12,d-6),(12,8),(w-12,8)):
        a=P(u,v,(d-v)*t,0,0,k); b=P(u,v,-60,0,0,k); legs+=ln(a,b,'#7d8790','4')
    o=['<defs><g id="pm">'+legs+one+'</g></defs>']
    o.append(poly([P(-420,-260,-60,ox,oy,k),P(420,-260,-60,ox,oy,k),P(420,420,-60,ox,oy,k),P(-420,420,-60,ox,oy,k)],'#dfe5d4'))
    for r in range(2):
        for c in range(3):
            x=-330+c*(w+12); y=-220+r*(d+190)
            X,Y=P(x,y,0,ox,oy,k)
            o.append('<use href="#pm" x="%.1f" y="%.1f"/>'%(X,Y))
    return W,H,''.join(o)

for name,fn in (('cell',cell),('module',module),('array',array)):
    W,H,body=fn()
    svg='<svg width="%d" height="%d" viewBox="0 0 %d %d"><g class="in">%s</g></svg>'%(W,H,W,H,body)
    open(name+'.embed.html','w').write(CSS+svg)
    open(name+'.html','w').write('<body style="margin:0;background:#F5F3EE">'+CSS+svg+'</body>')
    print(name,os.path.getsize(name+'.embed.html'))
