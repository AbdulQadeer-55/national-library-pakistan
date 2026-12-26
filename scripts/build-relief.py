'''Build the height map and rivers used by the 3D relief (needs numpy, Pillow and curl).

Run: python3 scripts/build-relief.py WORK_DIR
Put Natural Earth's ne_50m_rivers_lake_centerlines.geojson in WORK_DIR as rivers.json.
'''
import sys
from pathlib import Path
import math,subprocess,os,json
import numpy as np
from PIL import Image,ImageFilter
from concurrent.futures import ThreadPoolExecutor
D=str(Path(sys.argv[1]).resolve())+'/'
P=str(Path(__file__).resolve().parents[1])+'/frontend/public/'
W0,E0,S0,N0=60.0,80.5,22.8,37.8;z=7;n=2**z
X=lambda lon:(lon+180)/360*n;Y=lambda lat:(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
x0,x1,y0,y1=int(X(W0)),int(X(E0)),int(Y(N0)),int(Y(S0))
def g(t):
  x,y=t;f=f'{D}{z}-{x}-{y}.png'
  if not os.path.exists(f): subprocess.run(['curl','-sSf','--retry','3','-m','30','-o',f,f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],check=True)
T=[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]
with ThreadPoolExecutor(6) as e:list(e.map(g,T))
A=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256))
for x,y in T:
  a=np.asarray(Image.open(f'{D}{z}-{x}-{y}.png').convert('RGB')).astype(float);A[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
# resample to an even lat/lon grid
w,h=560,480
lon=np.linspace(W0,E0,w);lat=np.linspace(N0,S0,h)
px=((lon+180)/360*n-x0)*256;py=((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n-y0)*256
yy,xx=np.meshgrid(py,px,indexing='ij');yi=np.clip(yy.astype(int),0,A.shape[0]-2);xi=np.clip(xx.astype(int),0,A.shape[1]-2);k=2
acc=sum(A[np.clip(yi+dy,0,A.shape[0]-1),np.clip(xi+dx,0,A.shape[1]-1)] for dy in range(-k,k+1) for dx in range(-k,k+1))/((2*k+1)**2)
print(acc.min(),acc.max())
sea=acc<=0
sm=np.asarray(Image.fromarray(np.clip(acc,0,9000).astype('float32')).resize((w,h))) 
def blur(a,s):
  r=int(3*s);k=np.exp(-np.arange(-r,r+1)**2/(2*s*s));k/=k.sum()
  a=np.apply_along_axis(lambda m:np.convolve(np.pad(m,r,'edge'),k,'valid'),0,a);return np.apply_along_axis(lambda m:np.convolve(np.pad(m,r,'edge'),k,'valid'),1,a)
acc=np.where(sea,acc,blur(sm,1.7))
v=np.where(acc<=0,0,8+np.sqrt(np.clip(acc,0,8000)/8000)*247).round().astype('uint8')
os.makedirs(P+'data',exist_ok=True);Image.fromarray(v).save(P+'data/relief.png',optimize=True);print(os.path.getsize(P+'data/relief.png'))
# rivers
J=json.load(open(D+'rivers.json'));out=[]
for f in J['features']:
  nme=(f['properties'].get('name_en') or f['properties'].get('name') or '');G=f['geometry']
  for L in ([G['coordinates']] if G['type']=='LineString' else G['coordinates']):
    pts=[(a,b) for a,b in L if W0<a<E0 and S0<b<N0]
    if len(pts)>4: print(nme,len(pts),pts[0],pts[-1]);out.append((nme,pts))
keep=['Indus','Jhelum','Chenab','Sutlej','Ravi','Kabul','Jehlam','Beas','Panjnad','Shyok','Chitral']
R=[[ [round(a,2),round(b,2)] for a,b in p] for nme,p in out if any(k in nme for k in keep)]
json.dump(R,open(P+'data/rivers.json','w'),separators=(',',':'));print(len(R),os.path.getsize(P+'data/rivers.json'))
