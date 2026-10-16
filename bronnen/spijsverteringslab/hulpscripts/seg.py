import cv2,numpy as np,json
im=cv2.imread('e_clean.png'); S=1920/705
R,G,B=[im[:,:,i].astype(int) for i in (2,1,0)]
H,W=R.shape
def box(x0,y0,x1,y1):
    m=np.zeros((H,W),bool); m[int(y0*S):int(y1*S),int(x0*S):int(x1*S)]=True; return m
O={
 'lever':((R>165)&(R<225)&(G>95)&(G<150)&(B>50)&(B<110)&(R-G>50), box(222,495,470,672)&~box(330,580,490,680)),
 'galblaas':((G>R+20)&(R<120)&(G>100)&(G<160)&(B>70)&(B<130), box(255,568,330,608)),
 'maag':((R>232)&(G>150)&(G<195)&(B>110)&(B<165), box(355,505,490,668)),
 'alvleesklier':((R>195)&(R<245)&(G>105)&(G<160)&(B>40)&(B<105)&(R-B>110), box(318,582,485,676)),
 'twaalf':((R>228)&(G>140)&(G<180)&(B>100)&(B<145), box(272,598,352,700)),
 'dunne':((R>225)&(G>115)&(G<165)&(B>70)&(B<120), box(258,702,492,888)),
 'dikke':((G>R)&(G>=B-5)&(R<175)&(G>100), box(205,636,522,898)),
 'endel':((B>R+15)&(B<235), box(328,878,392,975)),
 'slokdarm':((R>232)&(G>170)&(G<205)&(B>140)&(B<180), box(338,212,392,507)),
 'mond':(((R>200)&(G>140)&(G<225)&(B>140)&(B<225)&(R-G>15))|((R>180)&(G<120)), box(236,118,346,192)),
 'klieren':((R>225)&(G>140)&(G<205)&(B<130), box(268,118,382,228)),
}
out={}; vis=im.copy()
cols={'lever':(255,0,255),'galblaas':(255,128,0),'maag':(0,140,0),'alvleesklier':(0,0,255),'twaalf':(255,255,0),'dunne':(128,0,128),'dikke':(0,90,255),'endel':(0,0,0),'slokdarm':(0,200,200),'mond':(200,0,0),'klieren':(0,120,120)}
for k,(c,bx) in O.items():
    m=((c&bx)*255).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(m)
    if n<2: print('NIETS',k); continue
    keep=[i for i in range(1,n) if st[i,4]>0.15*st[1:,4].max()]
    mm=np.isin(lab,keep).astype(np.uint8)*255
    mm=cv2.dilate(mm,np.ones((9,9),np.uint8))
    cs,_=cv2.findContours(mm,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    polys=[]
    for ct in cs:
        if cv2.contourArea(ct)<0.1*max(cv2.contourArea(x) for x in cs): continue
        a=cv2.approxPolyDP(ct,3.5,True)[:,0,:]
        polys.append([[round(float(x)/S,1),round(float(y)/S,1)] for x,y in a])
        cv2.polylines(vis,[a.reshape(-1,1,2)],True,cols[k],5)
    out[k]=polys; print(k,len(polys),[len(p) for p in polys])
json.dump(out,open('hot.json','w'))
cv2.imwrite('seg_vis.png',cv2.resize(vis,(705,1000),interpolation=cv2.INTER_AREA))
