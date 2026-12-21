"""Check the permanent workspace without opening any film directory. Run from any path."""
import hashlib,json,re,zipfile
from pathlib import Path
from urllib.parse import unquote
from tempfile import TemporaryDirectory
from new_video import create,FORMATS

base=Path(__file__).resolve().parent
root=base.parent
ref=root/'references/Production-Standards'
template=base/'template'
lock=json.loads((base/'skills.lock.json').read_text())
def digest(p):
    with p.open('rb') as f: return hashlib.file_digest(f,'sha256').hexdigest()

docs=[root/'AGENTS.md',root/'CLAUDE.md',root/'.ref_cache/style_bible.md',
      ref/'README.md',base/'STANDARDS.md',template/'BUILD.md']
with zipfile.ZipFile(base/lock['backup']) as z:
    for file,hashes in lock['files'].items():
        p=root/file
        assert digest(p)==hashes['after'] and hashlib.sha256(z.read(file)).hexdigest()==hashes['before'],file
        assert p.resolve()==p and p.stat().st_nlink==1
        if p.name=='SKILL.md':
            assert 'production/STANDARDS.md' in p.read_text(encoding='utf8')
            docs.append(p)
links=0
roots=['.agents','.ref_cache','production','references','AGENTS.md','CLAUDE.md']
for doc in docs:
    text=doc.read_text(encoding='utf8')
    for url in re.findall(r'\]\(([^)]+)\)',text):
        if url.startswith(('http://','https://','#')): continue
        path=Path(unquote(url.split('#')[0]))
        assert not path.is_absolute() and 'file://' not in url,url
        target=(doc.parent/path).resolve()
        assert target.relative_to(root).parts[0] in roots and target.is_file(), (doc,url)
        links+=1
for file in ('One-Coin-Flow.mp4','One-Coin-Flow-source.zip'):
    assert digest(ref/file) in (ref/'README.md').read_text(encoding='utf8')
with zipfile.ZipFile(ref/'One-Coin-Flow-source.zip') as z:assert z.testzip() is None
print(len(docs),'entry documents,',links,'relative links, skill hashes, archive and benchmark OK')
with TemporaryDirectory() as folder:
    for idx,(aspect,(w,h)) in enumerate(FORMATS.items()):
        test=Path(folder)/str(idx)
        fps=60 if idx==1 else 30
        create(test,aspect,fps)
        assert json.loads((test/'format.json').read_text())==dict(width=w,height=h,fps=fps)
        assert (test/'package-lock.json').is_file()
        for f in test.rglob('*'):
            assert f.resolve().is_relative_to(test.resolve()) and not f.is_symlink()
            if not f.is_file() or f.name=='format.json':continue
            assert f.stat().st_nlink==1 and digest(f)==digest(template/f.relative_to(test))
            src=f.read_text(encoding='utf8')
            assert not re.search(r'(?i)[a-z]:[\\/](?!/)|file://|node_modules[\\/]\.\.',src), f
            if f.suffix in ('.js','.mjs'):
                for item in re.findall(r"""\bfrom\s*['"](\.[^'"]+)""",src):
                    link=(f.parent/item).resolve()
                    assert link.is_relative_to(test.resolve()) and link.exists(),link
        try:create(test,aspect,fps)
        except ValueError:pass
        else:raise AssertionError('Generator would overwrite an existing path')
print('Three independent copies and overwrite protection OK')
