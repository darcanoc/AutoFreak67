# Original synthesized soundtrack for the reel (no samples, no copyrighted material).
import numpy as np, wave, sys, json
P = json.load(open(sys.argv[2]))  # {timing:{X1,ST,OT,END,CH}, sound:{...}, seed}
T = P['timing']; SND = P.get('sound', {})

SR = 44100
DUR = T['END']
N = int(SR * DUR)
BPM = P.get('bpm', 120)
BEAT = 60 / BPM
rng = np.random.default_rng(P.get('seed', 7))
t_all = np.arange(N) / SR

def env_ad(n, a, d):
    e = np.ones(n)
    na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na)
    e[na:] = np.exp(-np.arange(n - na) / (d * SR))
    return e

def lp(x, cutoff):  # one-pole low-pass; cutoff may be array
    c = np.broadcast_to(np.asarray(cutoff, float), x.shape)
    a = 1 - np.exp(-2 * np.pi * c / SR)
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)):
        s += a[i] * (x[i] - s); y[i] = s
    return y

def place(buf, sig, t0, gain=1.0):
    i = int(t0 * SR)
    if i >= len(buf): return
    j = min(len(buf), i + len(sig)); buf[i:j] += sig[:j - i] * gain

def saw(f, n, ph=0):
    t = np.arange(n) / SR; return 2 * ((f * t + ph) % 1) - 1

def note(m): return 440 * 2 ** ((m - 69) / 12)

mus = np.zeros(N); fx = np.zeros(N); eng = np.zeros(N)

# --- sections
DROP1, BREAK, DROP2, END = 4.5, T['X1'], T['X1'] + 1.4, T['OT']
def in_drop(t): return (DROP1 <= t < BREAK) or (DROP2 <= t < END)

# --- drums
def kick():
    n = int(0.45 * SR); t = np.arange(n) / SR
    f = 45 + 110 * np.exp(-t * 28); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.tanh(2.2 * np.sin(ph) * np.exp(-t * 7.5)) * 0.9
def clap():
    n = int(0.3 * SR); noise = rng.standard_normal(n)
    e = np.zeros(n)
    for k, o in enumerate([0, 0.011, 0.022]): i = int(o * SR); e[i:] += np.exp(-np.arange(n - i) / (0.012 * SR if k < 2 else 0.09 * SR))
    x = noise * e; x = x - lp(x, 900); return x * 0.45
def hat(open_=False):
    n = int((0.18 if open_ else 0.05) * SR); x = rng.standard_normal(n); x = x - lp(x, 7000)
    return x * np.exp(-np.arange(n) / ((0.06 if open_ else 0.012) * SR)) * 0.22

K, CL, HC, HO = kick(), clap(), hat(), hat(True)
steps = int(DUR / (BEAT / 4))
for s in range(steps):
    t = s * BEAT / 4
    b = s % 16
    if in_drop(t):
        if b % 4 == 0: place(mus, K, t)
        if b in (4, 12): place(mus, CL, t)
        if b % 2 == 0: place(mus, HC, t, 0.9 if b % 4 else 0.5)
        else: place(mus, HC, t, 0.45)
        if b in (6, 14): place(mus, HO, t, 0.6)
    elif t < DROP1:
        if t > 1.0 and b % 2 == 0: place(mus, HC, t, 0.25 + 0.5 * t / DROP1)
        if t >= 3.0 and b % 2 == 0: place(mus, K, t, 0.35 + 0.4 * (t - 3) / 1.5)  # build-up kick roll
    elif BREAK <= t < DROP2:
        if b % 4 == 0: place(mus, HC, t, 0.4)
    elif t >= END:
        pass

# --- harmony: Am - F - C - G (one chord per bar = 2 s)
KEY = P.get('key', 0)
PROGS = [([[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], [45, 41, 36, 43]), ([[57, 60, 64], [55, 59, 62], [53, 57, 60], [52, 56, 59]], [45, 43, 41, 40]), ([[57, 60, 64], [60, 64, 67], [55, 59, 62], [53, 57, 60]], [45, 48, 43, 41])]
prog, bass_root = PROGS[P.get('prog', 0) % 3]
prog = [[n + KEY for n in c] for c in prog]; bass_root = [n + KEY for n in bass_root]
bar = 4 * BEAT
nbar = int(np.ceil(DUR / bar))
pad = np.zeros(N); bass = np.zeros(N); lead = np.zeros(N)
for k in range(nbar):
    t0 = k * bar; ch = prog[k % 4]; n = int(bar * SR)
    # pad: detuned saws
    x = sum(saw(note(m) * d, n, rng.random()) for m in ch for d in (0.996, 1.004)) / 6
    e = np.minimum(1, np.arange(n) / (0.3 * SR)) * np.minimum(1, (n - np.arange(n)) / (0.2 * SR))
    place(pad, x * e, t0)
    # bass: 8th notes w/ octave bounce, sidechained by the kick
    for i in range(8):
        tt = t0 + i * BEAT / 2; nn = int(BEAT / 2 * SR)
        f = note(bass_root[k % 4] + (12 if i % 4 == 3 else 0))
        tb = np.arange(nn) / SR
        y = np.tanh(1.8 * (np.sin(2 * np.pi * f * tb) + 0.4 * np.sin(4 * np.pi * f * tb))) * env_ad(nn, 0.004, 0.18)
        place(bass, y, tt)
    # lead arp: 16ths over chord tones +1 octave
    pat = [0, 1, 2, 1, 0, 2, 1, 2]
    for i in range(16):
        tt = t0 + i * BEAT / 4; nn = int(BEAT / 4 * SR)
        m = ch[pat[i % 8]] + 12 + (12 if i in (7, 15) else 0)
        y = (saw(note(m), nn) + saw(note(m) * 1.007, nn)) * 0.5 * env_ad(nn, 0.002, 0.07)
        place(lead, y, tt)

# filter automation: intro opens up, drops are bright, break goes dark
cut = np.interp(t_all, [0, 4.4, 4.5, BREAK - 0.1, BREAK, DROP2 - 0.1, DROP2, END - 0.1, DUR], [300, 2400, 5200, 5200, 700, 2600, 5600, 5600, 400])
pad_f = lp(pad, cut * 0.6)
lead_f = lp(lead, cut)
lead_gate = np.array([1.0 if in_drop(x) else (0.35 if x < DROP1 and x > 2 else 0.0) for x in t_all[::441]]).repeat(441)[:N]
bass_gate = np.array([1.0 if in_drop(x) else 0.0 for x in t_all[::441]]).repeat(441)[:N]
# sidechain pump from the kick grid
ph = (t_all % BEAT) / BEAT
pump = 0.35 + 0.65 * np.minimum(1, ph / 0.45)
pump = np.where([in_drop(x) for x in t_all[::1]] if False else bass_gate > 0, pump, 1.0)
mus += pad_f * 0.32 * pump + lead_f * 0.16 * lead_gate * pump + bass * 0.34 * bass_gate * pump

# --- FX: risers / whooshes for the scan transitions, impacts on drops
def whoosh(dur, rise=True):
    n = int(dur * SR); x = rng.standard_normal(n)
    c = np.linspace(400, 9000, n) if rise else np.linspace(9000, 300, n)
    y = lp(x, c) - lp(x, c * 0.25)
    e = np.linspace(0, 1, n) ** 2 if rise else np.exp(-np.arange(n) / (0.35 * SR))
    return y * e
def impact():
    n = int(1.6 * SR); t = np.arange(n) / SR
    boom = np.sin(2 * np.pi * (38 + 60 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2)
    nz = lp(rng.standard_normal(n), 2500) * np.exp(-t * 6)
    return np.tanh(1.5 * boom) * 0.8 + nz * 0.5
place(fx, whoosh(1.4), 3.1, 0.9)
place(fx, whoosh(1.4), BREAK, 0.8)
place(fx, impact(), DROP1, 0.9); place(fx, impact(), DROP2, 0.8); place(fx, impact(), END + 0.2, 0.7)
for c in T['CH'][1:]: place(fx, whoosh(0.5, False), c[0], 0.5)
place(fx, whoosh(0.5, False), T['ST'], 0.5)  # chapter swishes

# --- V8 engine (cross-plane burble + rev) for the motor and exhaust chapters
def v8(rpm_curve, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    rpm = np.interp(t, *rpm_curve)
    if SND.get('ev'):  # electric: two-tone inverter whine + gentle noise
        f = 180 + rpm * 0.42
        ph1 = np.cumsum(f) / SR; ph2 = np.cumsum(f * 2.71) / SR
        x = 0.55 * np.sin(2 * np.pi * ph1) + 0.25 * np.sin(2 * np.pi * ph2) + 0.15 * lp(rng.standard_normal(n), 2500)
        return np.tanh(1.4 * x) * 0.9
    crank = rpm / 60.0
    ph = np.cumsum(crank) / SR  # crank revolutions
    fire = SND.get('cyl', 8) / 2 * ph
    lk = SND.get('lump', 0.45)
    lump = 1 + lk * np.sin(2 * np.pi * ph * 0.5) + lk * 0.66 * np.sin(2 * np.pi * ph * 1.5 + 1.0)
    pulse = np.zeros(n)
    for h in range(1, 14):
        pulse += np.sin(2 * np.pi * h * fire + h * 0.7) / h ** 0.9
    nz = lp(rng.standard_normal(n), 1800) * 0.6
    x = (pulse + nz * (0.4 + rpm / 9000)) * lump
    x = np.tanh(x * (0.6 + rpm / 5000))
    x = lp(x, 600 + rpm * 0.55 * SND.get('bright', 1.0))
    if SND.get('turbo'): x = x + np.sin(2 * np.pi * np.cumsum(2500 + rpm * 0.9) / SR) * np.clip((rpm - 2500) / 4000, 0, 1) * 0.08
    if SND.get('hybrid'): x = x * np.clip((t - 0.5) / 0.3, 0, 1) + np.sin(2 * np.pi * np.cumsum(300 + rpm * 0.25) / SR) * 0.12 * np.clip(1 - (t - 0.5) / 0.6, 0, 1)
    return x
idle = SND.get('idle', 750); MX = SND.get('max', 6800)
rev1 = v8(([0, 0.4, 1.4, 1.7, 2.4, 3.4, 4.2], [idle, idle, MX, MX * 1.01, MX * 0.38, MX * 0.85, idle * 1.5]), 4.3)
e1 = np.minimum(1, np.arange(len(rev1)) / (0.15 * SR)) * np.minimum(1, (len(rev1) - np.arange(len(rev1))) / (0.6 * SR))
place(eng, rev1 * e1, 4.7, 0.55)
rev2 = v8(([0, 0.5, 1.4, 1.9, 2.5, 3.2], [idle, idle * 2, MX * 0.95, MX * 0.5, MX * 0.8, idle]), 3.3)
e2 = np.minimum(1, np.arange(len(rev2)) / (0.2 * SR)) * np.minimum(1, (len(rev2) - np.arange(len(rev2))) / (0.5 * SR))
place(eng, rev2 * e2, T['ST'] + 0.2, 0.45)
# duck music under the engine
duck = np.ones(N)
for a, b in [(4.7, 9.0), (T['ST'] + 0.2, T['ST'] + 3.4)]:
    duck -= 0.45 * np.clip(np.minimum((t_all - a) / 0.3, (b - t_all) / 0.3), 0, 1)

mix = mus * duck + fx * 0.6 + eng
# master: fade in/out, soft clip, normalise
mix *= np.minimum(1, t_all / 0.3) * np.minimum(1, (DUR - t_all) / 1.5)
mix = np.tanh(mix * 1.1)
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.89
# fake stereo: slight Haas widening on music
L = mix; R = np.concatenate([np.zeros(int(0.008 * SR)), mix[:-int(0.008 * SR)]]) * 0.25 + mix * 0.75
pcm = (np.stack([L, R], 1) * 32767).astype(np.int16)
with wave.open(sys.argv[1] if len(sys.argv) > 1 else 'music.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok', DUR)
