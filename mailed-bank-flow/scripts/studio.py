"""This film uses a stereo M4A master and a customized film.py harness."""
import runpy,sys
from pathlib import Path
assert sys.argv[1] in ['qa','render','seek','preview']
runpy.run_path(str(Path(__file__).with_name('film.py')),run_name='__main__')
