#!/bin/bash
# render cars one after another: queue.sh car1 car2 ...
cd "$(dirname "$0")"
for c in "$@"; do
  M=$(node -e "import('./cars/$c.js').then(m=>console.log(m.default.music))")
  ./render_car.sh $c "$M" > out/$c.log 2>&1 && echo "OK $c" || echo "FAIL $c"
done
