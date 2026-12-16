import re,os,glob,json,argparse
from lxml import etree
from svgpathtools import parse_path
from shapely.geometry import Polygon, MultiPolygon
from shapely import affinity
from shapely.ops import unary_union
SRC="src/components/icons/svg"; ORIG="src/components/icons/source"; SPEC={16:(1,1.2),24:(1.5,1.5),32:(2,1.8),48:(3,2.1),64:(4,2.4)}
NS="{http://www.w3.org/2000/svg}"
def tr(el):
    tx=ty=0
    while el is not None:
        m=re.search(r"translate\(([-\d.]+)[ ,]+([-\d.]+)\)",el.get("transform","") or "")
        if m: tx+=float(m[1]);ty+=float(m[2])
        el=el.getparent()
    return tx,ty
def rings(d,tx,ty):
    out=[]
    for sub in parse_path(d).continuous_subpaths():
        pts=[]
        for seg in sub:
            n=max(2,int(seg.length()/0.3)) if seg.length()>0 else 1
            pts+= [seg.point(i/n) for i in range(n)]
        if len(pts)>=3: out.append(Polygon([(p.real+tx,p.imag+ty) for p in pts]).buffer(0))
    return out
def d_of(g):
    polys=[g] if isinstance(g,Polygon) else list(getattr(g,'geoms',[]))
    s=[]
    for p in polys:
        if not isinstance(p,Polygon) or p.is_empty: continue
        for r in [p.exterior,*p.interiors]:
            c=list(r.coords)[:-1]
            s.append("M"+" L".join(f"{x:.3f} {y:.3f}" for x,y in c)+"Z")
    return " ".join(s)
parser=argparse.ArgumentParser()
parser.add_argument('--only', help='Generate one named icon without rewriting the existing catalog')
args=parser.parse_args()
report={}
for f in sorted(glob.glob(ORIG+"/*.svg")):
    name=os.path.basename(f)[:-4]; root=etree.parse(f).getroot()
    if args.only and name != args.only: continue
    paths=root.iter(NS+"path"); items=[]
    mono=True
    for p in paths:
        fill=p.get("fill","currentColor")
        if fill not in("currentColor",): mono=False
        tx,ty=tr(p); items.append((p,rings(p.get("d"),tx,ty),tx,ty))
    if mono:
        g=None
        for _,rs,_,_ in items:
            for r in rs: g=r if g is None else g.symmetric_difference(r)
        geom=g.buffer(0)
    else:
        geom=unary_union([r for _,rs,_,_ in items for r in rs])
    x0,y0,x1,y1=geom.bounds
    for size,(pad,stroke) in SPEC.items():
        zone=size-2*pad
        def fit(gm):
            a,b,c,e=gm.bounds; k=zone/max(c-a,e-b)
            gm=affinity.scale(gm,k,k,origin=(0,0)); a,b,c,e=gm.bounds
            return affinity.translate(gm,size/2-(a+c)/2,size/2-(b+e)/2),k
        os.makedirs(f"{SRC}/{size}",exist_ok=True)
        if mono:
            source_stroke=2.0 if name == 'carbo-tree' else 2.4
            gm,k=fit(geom); delta=(stroke-source_stroke*k)/2
            if abs(delta)>0.005: gm=gm.buffer(delta,join_style=1,quad_segs=4)
            gm,_=fit(gm); gm=gm.simplify(0.01)
            body=f'<path fill="currentColor" fill-rule="evenodd" d="{d_of(gm)}"/>'
        else:
            k=zone/max(x1-x0,y1-y0)
            inner=etree.tostring(root,encoding=str); inner=re.sub(r"^<svg[^>]*>","",inner); inner=re.sub(r"</svg>\s*$","",inner)
            body=f'<g transform="translate({size/2:.3f} {size/2:.3f}) scale({k:.5f}) translate({-(x0+x1)/2:.3f} {-(y0+y1)/2:.3f})">{inner}</g>'
            gm=affinity.translate(affinity.scale(geom,k,k,origin=((x0+x1)/2,(y0+y1)/2)),size/2-(x0+x1)/2,size/2-(y0+y1)/2)
        open(f"{SRC}/{size}/{name}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">{body}</svg>')
        report.setdefault(name,{})[size]=[round(v,2) for v in gm.bounds]+[round(gm.area,2)]
os.makedirs('/tmp/ic',exist_ok=True)
json.dump(report,open("/tmp/ic/report.json","w"))
print(len(report))
