import json,subprocess,wave,numpy as np,sys
S="D:/AI WORKSPACE/bagusin Claude Video Editor/video/shorts-science/"
SR=44100; N=SR*30
rng=np.random.default_rng(7)
T=json.load(open(S+"timing.json"))
def load(f):
    raw=subprocess.check_output(["ffmpeg","-v","error","-i",S+"audio/"+f,"-ar",str(SR),"-ac","1","-f","f32le","-"])
    return np.frombuffer(raw,dtype=np.float32)
def place(buf,x,t):
    i=int(t*SR); x=x[:max(0,N-i)]
    if i<N: buf[i:i+len(x)]+=x
def noise(d): return rng.standard_normal(int(d*SR))
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); s=0.0
    for i,v in enumerate(x): s=a*s+(1-a)*v; y[i]=s
    return y
def hp(x,fc): return x-lp(x,fc)
def env(n,a,r):
    t=np.arange(n)/SR; e=np.minimum(t/max(a,1e-4),1)*np.exp(-t/r); return e
def pop(g=1.0,f=180):
    d=0.35;n=int(d*SR);t=np.arange(n)/SR
    th=np.sin(2*np.pi*(f*np.exp(-t*18)+55)*t)*np.exp(-t/0.07)
    cl=hp(noise(d),1500)*np.exp(-t/0.012)
    br=lp(noise(d),3500)*np.exp(-t/0.03)*0.5
    return g*(0.55*th+0.8*cl+0.3*br)
def hiss(d,g,fc=2500,a=0.05,r=None):
    n=int(d*SR); x=hp(noise(d),fc*0.4); x=lp(x,fc*3)
    t=np.arange(n)/SR; e=np.minimum(t/a,1)*(np.exp(-t/r) if r else np.minimum((d-t)/0.2,1))
    return g*x*e
def whoosh(d,g,f0=300,f1=2500):
    n=int(d*SR); t=np.arange(n)/SR; x=noise(d); out=np.zeros(n)
    for k,(fa,fb) in enumerate([(f0,f1)]):
        fc=np.linspace(fa,fb,n); a=np.exp(-2*np.pi*fc/SR); s=0.0; y=np.zeros(n)
        for i in range(n): s=a[i]*s+(1-a[i])*x[i]; y[i]=s
        out=y
    e=np.sin(np.pi*t/d)**2
    return g*out*e*6
def click(g=1.0,f=2200):
    d=0.04;n=int(d*SR);t=np.arange(n)/SR
    return g*np.sin(2*np.pi*f*t)*np.exp(-t/0.004)+0.3*g*hp(noise(d),3000)*np.exp(-t/0.003)
def plink(g=1.0,f=1400):
    d=0.25;n=int(d*SR);t=np.arange(n)/SR
    return g*np.sin(2*np.pi*f*t*(1+0.2*np.exp(-t*30)))*np.exp(-t/0.05)
def slosh(g=1.0):
    d=0.22; x=lp(noise(d),700)*env(int(d*SR),0.02,0.07); return g*x*5
def riser(d,g,f0,f1):
    n=int(d*SR);t=np.arange(n)/SR;f=np.linspace(f0,f1,n);ph=2*np.pi*np.cumsum(f)/SR
    return g*np.sin(ph)*(t/d)**2*np.minimum((d-t)/0.05,1)
def bed(g):
    t=np.arange(N)/SR
    return g*(np.sin(2*np.pi*55*t)+0.5*np.sin(2*np.pi*82.4*t+1))*(0.7+0.3*np.sin(2*np.pi*0.1*t))+g*0.5*lp(noise(30),400)*3
def build(ep):
    sfx=np.zeros(N);P=lambda x,t:place(sfx,x,t)
    if ep=="popcorn":
        P(pop(0.9),0.02); P(hiss(0.8,0.05,3000,r=0.2),0.05)
        P(whoosh(0.35,0.10,800,3000),2.05); P(click(0.4),2.2)
        P(whoosh(1.6,0.12,200,1800),3.3)
        t=11.0; k=0
        while t<19.0:
            P(click(0.12+0.3*(t-11)/8,1800+80*k%900),t); t+=max(0.07,0.62*np.exp(-(t-11)/2.8)); k+=1
        P(riser(8.4,0.05,180,520),10.8)
        P(click(0.7,900),18.5);P(click(0.9,1200),19.0)
        P(pop(1.0,200),19.5); P(hiss(1.6,0.07,2600,r=0.6),19.55)
        P(whoosh(2.0,0.05,300,1400),24.5)
    if ep=="soda":
        P(pop(0.8,150),0.02); P(hiss(2.6,0.20,3500,0.03,0.9),0.05)
        P(whoosh(0.3,0.10,600,2800),2.6)
        for i in range(8): P(plink(0.05,900+i*60),4.0+i*0.9)
        for i in range(int((18.6-11)*2.5)): P(slosh(0.55+0.2*np.sin(i)),11.0+i*0.4+rng.uniform(-0.02,0.02))
        P(hiss(8.0,0.03,2500),10.9)
        P(pop(0.8,170),19.5); P(pop(0.8,140),19.52)
        P(hiss(8.5,0.07,3500,0.2),19.55)   # gentle fizz bed
        P(hiss(8.0,0.17,3000,0.4,3.2),19.6) # foam
        P(whoosh(0.8,0.10,500,2500),27.5)
    if ep=="pizza":
        P(hiss(1.6,0.07,2400,0.3),0.0); P(whoosh(0.25,0.12,500,2500),1.5)
        P(hiss(7.0,0.04,2200,0.8),3.0)
        for i in range(22): P(plink(0.05+0.002*i,1100+rng.integers(0,900)),4.5+i*0.24+rng.uniform(0,0.1))
        P(whoosh(0.4,0.09,500,2000),9.9)
        P(hiss(8.0,0.05,2600,0.8),10.0)
        for i in range(26): P(plink(0.045,1000+rng.integers(0,900)),12+i*0.3+rng.uniform(0,0.12))
        P(hiss(3.5,0.05,2200,0.6),20.0)
        P(whoosh(0.5,0.12,300,1800),23.0); P(hiss(0.6,0.06,1200,0.05,0.25),23.25)
        P(hiss(3.0,0.04,2200,0.6),27.0)
    voice=np.zeros(N)
    for v in T[ep]["vo"]:
        x=load(v["file"]); x=x/np.max(np.abs(x))*0.8; place(voice,x,v["start"])
    # duck sfx under voice
    vd=np.convolve(np.abs(voice),np.ones(int(0.15*SR))/int(0.15*SR),"same")
    duck=1-0.45*np.clip(vd/0.15,0,1)
    mix=voice+sfx*duck+bed(0.012)
    # fades
    mix[:int(0.005*SR)]*=np.linspace(0,1,int(0.005*SR)); 
    mix=np.tanh(mix*1.2)/1.2
    pk=np.max(np.abs(mix)); mix=mix/pk*0.89
    pcm=(mix*32767).astype(np.int16)
    out=S+f"mix_{ep}.wav"
    with wave.open(out,"wb") as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(pcm.tobytes())
    print(ep,"ok")
for ep in sys.argv[1:]: build(ep)
