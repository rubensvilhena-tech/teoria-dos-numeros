import random, statistics as st
from math import sqrt
# Seeds ensure repeatability within Python, not across RNG implementations.
for n in (25,100):
    rng = random.Random(2026)
    props = [sum(rng.random()<0.5 for _ in range(n))/n for _ in range(500)]
    print(f"n={n}; theory={sqrt(.25/n):.6f}; simulated={st.pstdev(props):.6f}")
assert sqrt(.25/100)==sqrt(.25/25)/2
