import json,re,os
from sektor import S,YOL
KOK=os.path.dirname(os.path.abspath(__file__)); SRC=open(KOK+'/sablon.html',encoding='utf8').read(); OUT=KOK+'/../public/demo'
J=lambda o: json.dumps(o,ensure_ascii=False)
CTA_CSS="@media(max-width:700px){#nav{gap:8px!important}#nav .wm{font-size:21px}#nav .lg button{min-width:33px!important;font-size:15px}#cart{padding:0 10px!important;gap:6px;font-size:14px!important}}#sw{align-items:center}#cta{display:inline-flex;align-items:center;height:44px;padding:0 18px;border-radius:22px;font-weight:600;text-decoration:none;color:#0a0a0a;box-shadow:inset 0 0 0 2px #0a0a0a;margin-inline-start:5px}#cta:hover{background:#0a0a0a;color:#fff}@media(max-width:640px){#cta span{display:none}#cta,#sw button{padding:0 11px!important;font-size:14px}}#gd{margin-top:14px;padding:10px 0;font-size:13px;color:#8f979c;line-height:1.4}#gd a{color:#fff}"
def ortak(s,yol,ad):
    "her demoda: mutlak adresler, arama dışı, siteye dönüş"
    s=s.replace("url(font/","url(/demo/font/").replace('src="img/',f'src="/demo/{yol}/img/').replace("`img/${i}.jpg`",f"`/demo/{yol}/img/${{i}}.jpg`")
    s=s.replace('<meta name="claude:search"','<meta name="robots" content="noindex,nofollow">\n<link rel="icon" href="/favicon.png">\n<meta name="description"')
    a='<button id="ff" hidden>2 saat ileri sar</button></div>'; assert a in s
    s=s.replace(a,f'<button id="ff" hidden>2 saat ileri sar</button><a id="cta" href="/?sektor={yol}#iletisim">Bunu<span>&nbsp;firmam için</span>&nbsp;istiyorum</a></div>')
    s=s.replace('<small data-t="dm"></small></footer>','<small><span data-t="dm"></span> <a href="https://auto.wecahan.com" dir="ltr">We CaHan Auto</a></small></footer>')
    s=s.replace('</style>\n<aside id="sb">',CTA_CSS+'</style>\n<aside id="sb">'); assert '#cta{' in s
    return s
def yap(k):
    c=S[k]; ad=c['ad']; s=SRC; yol=YOL[k]; r=c['renk']
    def rep(a,b,n=1):
        nonlocal s; assert s.count(a)>=1,(k,a[:70]); 
        if n: assert s.count(a)==n,(k,s.count(a),a[:70])
        s=s.replace(a,b)
    rep('<title>Harlı Çelik demo</title>',f'<title>{c["baslik"]}</title>')
    s=re.sub(r'(claude:search" content=")[^"]*',lambda m:m[1]+c['ara'],s)
    s=re.sub(r'/\* Maraş biberi.*?\*/','',s)
    rep('--red:#8d1a10;--hot:#c22a18;',f'--red:{RED[k]};--hot:{r["hot"]};--hotd:{r["hotd"]};--soft:{r["soft"]};--softl:{r["softl"]};--tint:{r["tint"]};--tintd:{r["tintd"]};--late:#c22a18;')
    for a,b in(('#a5210f','var(--hotd)'),('#ffe9e2','var(--soft)'),('#ffe0d8','var(--soft)'),('#e0a79c','var(--softl)'),('#f08a5d',r['foc'])): rep(a,b,0)
    rep('.tg.yeni{background:#fbe3de;color:#96200f}','.tg.yeni{background:var(--tint);color:var(--tintd)}')
    # gecikme her sektörde kırmızı kalır
    rep('#bn2{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:var(--hot)','#bn2{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:var(--late)'); rep('#bn2 .sb{box-shadow:none;color:var(--hot)}','#bn2 .sb{box-shadow:none;color:var(--late)}')
    rep('.kp .al b{color:var(--hot)}','.kp .al b{color:var(--late)}'); rep('.ch i.l{background:var(--hot)}','.ch i.l{background:var(--late)}'); rep('.lgd span+span::before{background:var(--hot)}','.lgd span+span::before{background:var(--late)}'); rep('.late{color:var(--hot)!important}','.late{color:var(--late)!important}'); rep('.tl li.r::before{background:var(--hot)}','.tl li.r::before{background:var(--late)}')
    # sağdan sola görünümde ayna yok: ürün üstündeki yazılar ters dönerdi
    rep('[dir=rtl] #hero>img{transform:scaleX(-1)}','[dir=rtl] #hero>img{object-position:30% 60%}'); rep('[dir=rtl] #pot img{transform:scaleX(-1)}','@media(min-width:821px){[dir=rtl] #pot img{-webkit-mask:linear-gradient(to left,transparent,#000 14%);mask:linear-gradient(to left,transparent,#000 14%)}}')
    rep('#br{position:absolute;left:50%;top:66%;transform:translate(-50%,-50%);white-space:nowrap;color:#33302e;mix-blend-mode:multiply;opacity:.86;text-shadow:0 1px 0 #ffffff70;direction:ltr;line-height:1}',f'#br{{position:absolute;left:50%;transform:translate(-50%,-50%);white-space:nowrap;text-align:center;color:{c["br"]["c"]};direction:ltr;line-height:1}}#br small{{display:block;font-size:.42em;font-weight:500;margin-top:.5em;opacity:.85}}')
    rep('style="text-decoration:none">Harlı<',f'style="text-decoration:none">{ad}<'); rep('<span class="wm">Harlı</span>',f'<span class="wm">{ad}</span>',0); rep('<span class="wm">Harlı<small>',f'<span class="wm">{ad}<small>')
    rep('ihracat@harli.example<br>+90 344 555 01 42',f'{c["mail"]}<br>{c["tel"]}'); rep('placeholder="HARLI"',f'placeholder="{c.get("yer",ad.upper())}"'+(' inputmode="numeric"' if c['mod']=='olcu' else '')); rep('<div class="n"><i>H</i>',f'<div class="n"><i>{c["harf"]}</i>')
    # metinler
    for i,l in enumerate(('tr','en','ar')):
        a=s.index(f'\n{l}:{{tag:')+1; b=s.index({'tr':'\nen:{tag:','en':'\nar:{tag:','ar':"\nconst LG="}[l],a); blk=s[a:b]
        for key,v in c['T'].items():
            v=v[i]
            if key=='vd': blk,n=re.subn(r"vd:\(d,t\)=>`[^`]*`",lambda m:'vd:'+v,blk)
            else: blk,n=re.subn(r"(?<=[,{\n])"+key+r":'(?:[^'\\]|\\.)*'",lambda m:key+':'+J(v),blk)
            assert n==1,(k,l,key,n)
        s=s[:a]+blk+s[b:]
    a=s.index(",CT={t:["); b=s.index(";\n",a); s=s[:a]+',CT='+J(c['CT'])+s[b:]
    P=[[p[0],p[1],p[2],p[3],p[4],p[5],p[6],p[7],p[8]]+([p[9]] if len(p)>9 else []) for p in c['P']]
    a=s.index("// id, kategori"); b=s.index("const by=",a); s=s[:a]+'const P=[\n'+',\n'.join(J(p) for p in P)+'];\nconst BASE='+J(c['BASE'])+',DN='+str(c['n'])+',dq=i=>by(i)[9]||DN,MOD='+J(c['mod'])+',BR='+J(c['br'])+(',CIP='+J(c['cip'])+',BIRIM='+J(c['birim'])+',YER='+J(c['yer']) if c['mod']=='olcu' else '')+';\n'+s[b:]
    rep("'HR-'",f"'{c['kod']}-'"); rep("TH-$",f"{c['kod']}-$")
    # ölçü adları üç dilde
    s=s.replace("const seed=()=>[","const OL={'Plastik palet':['Plastic pallet','منصة بلاستيكية'],'Metal palet':['Metal pallet','منصة معدنية'],'nozul':['nozzles','فوهات'],'radyan':['burners','مشاعل'],'mikron':['micron','ميكرون'],'İkili':['Double','مزدوجة'],'Tek':['Single','مفردة']},olc=(q,i)=>{if(!i)return q;for(const k in OL)q=q.replace(k,OL[k][i-1]);return q.replace(/(\\d),(\\d)/g,'$1.$2')};\nconst seed=()=>[",1)
    rep('${esc(p[4][r[1]])}','${esc(olc(p[4][r[1]],i))}'); rep('<small dir="auto">${p[4][s]}</small>','<small dir="auto">${esc(olc(p[4][s],x()))}</small>'); rep("'selected':''}>${s}</option>`","'selected':''}>${esc(olc(s,i))}</option>`")
    rep('#dt .ov2 td input{width:68px;padding:8px 6px}','#dt .ov2 td input{width:78px;padding:8px 6px}')
    # örnek talepler
    a=s.index("const seed=()=>[")+len("const seed=()=>["); b=s.index("];\nlet PG",a)
    D=[dict(st='yeni',m=104),dict(st='yeni',m=47),dict(st='yeni',m=16),dict(st='teklif',m=260,d=38,g=1),dict(st='teklif',m=300,d=74,g=2),dict(st='teklif',m=300,d=21,g=3),dict(st='pazarlik',m=300,d=52,g=5),dict(st='pazarlik',m=300,d=145,g=6),dict(st='siparis',m=300,d=33,g=9),dict(st='siparis',m=300,d=18,g=12)]
    assert len(c['Q'])==10; s=s[:a]+'\n'+',\n'.join(J(dict(id=i+1,**d,c=q[0],u=q[1],l=q[2],p=q[3],it=q[4],n=q[5])) for i,(d,q) in enumerate(zip(D,c['Q'])))+s[b:]
    # katman listesi ve takvim
    a=s.index("$('bl').innerHTML=["); b=s.index(".map(r=>`<li>",a); s=s[:a]+"$('bl').innerHTML="+J([[x[0]]+[[x[1][i],x[2][i]] for i in range(3)] for x in c['BL']])+s[b:]
    rep('<li><b dir="ltr">${L==\'tr\'?r[0]:r[0].replace(\',\',\'.\')}</b>','<li><b dir="ltr">${BLB(r[0])}</b>')
    st=[];t=0
    for n,g in c['ST']: st.append([n,g,t]); t+=g
    a=s.index("$('st').innerHTML=["); b=s.index(".map(r=>`<div>",a); s=s[:a]+"$('st').innerHTML="+J(st)+s[b:]; rep('r[1]/36*100','r[1]/%d*100'%t); rep('r[2]/36*100','r[2]/%d*100'%t)
    s=s.replace("function site(){","const BLT={'Izgara':['Izgara','Grate','الشبكة'],'Tepsi':['Tabla','Plate','السطح'],'2 kelepçe':['2 kelepçe','2 clamps','مشبكان']},BLB=q=>BLT[q]?BLT[q][x()]:L=='tr'?q:q.replace(',','.').replace(/^%(\\d+)$/,'$1%');\nfunction site(){$('hero').firstElementChild.src=img(L=='ar'?'hero-ar':'hero');",1)
    # ürün penceresi, adetler
    rep("${p[8]?t.cap:t.thin}","${BASE[p[8]][x()]}"); rep('step="50" value="300"','step="${dq(id)>=100?50:1}" value="${dq(id)}"'); rep("by(d.p)[4].length-1)]=300;bump()","by(d.p)[4].length-1)]=dq(d.p);bump()")
    rep("<th class=\"nu\">Koli içi</th>",f"<th class=\"nu\">{c['boxTr']}</th>"); rep('Koli içi adet<input',f"{c['boxTr']}<input"); rep("['Tek boy']","['Standart']")
    rep("['FOB İskenderun','EXW Kahramanmaraş','CIF','FOB Mersin']",J(c['tm'])); rep("'FOB İskenderun')?'selected'",J(c['tm'][0])+")?'selected'"); rep("q.tm||'FOB İskenderun'","q.tm||"+J(c['tm'][0]))
    rep('Selim Harlı',c['yon'][0],0); rep("'SH'",J(c['yon'][1]),0); rep('<span class="av">SH</span>',f'<span class="av">{c["yon"][1]}</span>')
    # yazılan metin görselin üstünde: görsel cover ile kırpılsa da yerinde kalır
    a=s.index("function brand(){"); b=s.index("\nconst SG=",a)
    if c['mod']=='marka':
        ic="const v=$('bn').value.trim()||%s,f=F[FI],h=esc(v),n=v.length;"%J(ad.upper()); al=" $('fs').innerHTML=F.map((q,i)=>`<button data-f=\"${i}\" aria-pressed=\"${i==FI}\" style=\"font-family:${q[0]};font-weight:${q[1]}\">Abc</button>`).join('')}"
    else:
        ic="const v=+($('bn').value.replace(/\\D/g,'').slice(0,6)||YER),f=F[L=='ar'?1:0]," + ("a=num(v)+' '+BIRIM[x()],h=`<bdi>${a}</bdi><small><bdi>${CIP[FI][x()]}</bdi></small>`,n=a.length;" if k=='makine' else "a=`${Math.min(v,400)} × ${[60,70,80][FI]} × 85 ${BIRIM[x()]}`,h=`<bdi>${a}</bdi>`,n=a.length;")
        al=" $('fs').innerHTML=CIP.map((q,i)=>`<button data-f=\"${i}\" aria-pressed=\"${i==FI}\">${q[x()]}</button>`).join('')}"
    s=s[:a]+"function brand(){"+ic+"const W=$('pot').clientWidth,H=$('pot').clientHeight,iw=Math.max(W,H*1.5);$('br').innerHTML=h;$('br').style.cssText=`top:${H/2+(BR.y-.5)*iw/1.5}px;font-family:${f[0]},sans-serif;font-weight:${f[1]};font-stretch:${f[2]};font-size:${Math.min(BR.m*iw,Math.min(BR.w*iw,W*.86)/Math.max(n*.64,2))}px`;\n"+al+s[b:]
    if c['mod']=='olcu':
        rep("B=$('bn').value.trim();$('fn').value=B?T[L].brn+': '+B:'';cart()","B=$('br').innerText.replace(/\\s*\\n\\s*/g,', ').trim();$('fn').value=T[L].brn+': '+B;cart()"); rep("aria-label=\"Yazı\"",'aria-label="Seçenek"')
    assert 'Harlı' not in s,re.findall('.{30}Harlı.{10}',s)[:3]
    for w in('tencere','Harli','HARLI','harli'): assert w not in s,(k,w,re.findall('.{40}'+w+'.{20}',s)[:3])
    return ortak(s,yol,ad)
RED=dict(makine='#7a4700',kuzinay='#0c418c',bidora='#00675c',konarev='#353b41')
if __name__=='__main__':
    for k in ['harli',*S]:
        y=f'{OUT}/{YOL[k]}'; os.makedirs(y+'/img',exist_ok=True)
        open(y+'/index.html','w',encoding='utf8').write(ortak(SRC,YOL[k],'Harlı') if k=='harli' else yap(k)); print(YOL[k])
