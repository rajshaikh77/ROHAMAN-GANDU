"""Copy one portable starter into a new folder. Never reuse a film or its dependencies."""
import argparse, json, shutil
from pathlib import Path

FORMATS = {"9:16": (1080,1920), "16:9": (1920,1080), "1:1": (1080,1080)}

def create(dst, ratio, fps):
    src = Path(__file__).resolve().parent / "template"
    dst = dst.resolve()
    if dst.exists() or src.parent in dst.parents or not dst.parent.is_dir():
        raise ValueError("Choose a new folder outside production, with an existing parent")
    if any(p.is_symlink() or getattr(p,'is_junction',lambda:False)() for p in src.rglob('*')):
        raise ValueError('Starter must be independent of links')
    shutil.copytree(src,dst,ignore=shutil.ignore_patterns('node_modules','dist','qa','output','.venv','__pycache__'))
    w,h=FORMATS[ratio]
    (dst/'format.json').write_text(json.dumps(dict(width=w,height=h,fps=fps),indent=2))
    print(dst, w, h, fps)
    print("Read BUILD.md. Install with npm ci in the new folder.")

if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("destination",type=Path)
    p.add_argument("--aspect",choices=FORMATS,default="9:16")
    p.add_argument("--fps",choices=[30,60],default=30,type=int)
    a=p.parse_args()
    create(a.destination,a.aspect,a.fps)
