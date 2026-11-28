# Bugatti Chiron – Reel

- `chiron_reel.mp4` – fertiges Reel (1080×1920, 30 fps, 34 s, mit Musik)
- `chiron.js` – 3D-Modell (Three.js, prozedural)
- `reel.html` – Szene, Kamera, Texte und Zeitablauf
- `music.py` – Musik und Sounds (selbst erzeugt, lizenzfrei)
- `frames.js` – rendert die Frames per Playwright

Neu rendern:

    npm i three@0.169.0
    python3 -m http.server 8765 &
    node frames.js out/reel 0 1020
    python3 music.py music.wav
    ffmpeg -framerate 30 -i out/reel/f_%04d.png -i music.wav -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -shortest chiron_reel.mp4
