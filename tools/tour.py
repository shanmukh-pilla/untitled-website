"""Records the voice of the guided presentation. python tour.py <folder with k.onnx and v.bin (Kokoro voice model)> [part of] [parts]
Only clips whose text changed are recorded again: the texts are kept in tools/tour.json."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out = root + '/src/assets/tour/'; os.makedirs(out, exist_ok=True)
js = "import('%s/src/tour.mjs').then(m=>console.log(JSON.stringify([['welcome',m.welcome]].concat(Object.entries(m.tour).flatMap(([k,s])=>s.map((x,i)=>[k+'-'+i,m.read(x[2])[0]]))))))" % root
lines = json.loads(subprocess.check_output(['node', '-e', js], cwd=root)); part, parts = (int(x) for x in (sys.argv[2:4] or [0, 1])); model = sys.argv[1]
old = json.load(open(root + '/tools/tour.json')) if os.path.exists(root + '/tools/tour.json') else {}
todo = [x for x in lines if old.get(x[0]) != x[1] or not os.path.exists(out + x[0] + '.mp3')][part::parts]
if todo: k = Kokoro(model + '/k.onnx', model + '/v.bin')
for name, text in todo:
    say = text.replace('AI-native', 'A I native').replace('AI', 'A I').replace('HomeCanvas', 'Home Canvas').replace('3D', 'three D').replace('’', "'").replace('PDF', 'P D F')
    a, sr = k.create(say, voice='bf_emma', speed=.95, lang='en-gb'); a = a / np.abs(a).max() * .85; wav = f'/tmp/tour-{name}.wav'; sf.write(wav, a, sr)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', 'highpass=f=70,aecho=0.9:0.5:38|61:0.05|0.03,loudnorm=I=-17:TP=-2', '-ar', '44100', '-ac', '1', '-b:a', '64k', out + name + '.mp3'], check=True); print(name, round(len(a) / sr, 1), flush=True)
if part == 0: json.dump(dict(lines), open(root + '/tools/tour.json', 'w'), indent=1, ensure_ascii=False)
