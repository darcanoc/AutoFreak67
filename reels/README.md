# AutoFreak67 – Reels

`videos/` – fertige Reels (1080×1920, 30 fps, mit Musik)

`generator/` – Auto-Generator: jedes Auto ist eine Konfiguration in `generator/cars/<id>.js`.

Ein Auto rendern (aus `generator/`, mit `three@0.169.0` in `node_modules` und einem HTTP-Server auf Port 8765 im Elternordner):

    ./queue.sh gt4rs
