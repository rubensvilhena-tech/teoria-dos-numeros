# LAB-ART-12 — Contraexemplos matemáticos
from math import isqrt
def prime(n): return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
def P(n): return n*n+n+41
for n in range(41): print(n,P(n),prime(P(n)))
assert all(prime(P(n)) for n in range(40))
assert P(40)==41**2 and not prime(P(40))
