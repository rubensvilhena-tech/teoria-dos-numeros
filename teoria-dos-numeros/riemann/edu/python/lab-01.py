# LAB-ART-01 — Crivo de Eratóstenes
def sieve(n):
    # Elimina múltiplos a partir de p².
    a = [True] * (n+1)
    a[0:2] = [False, False]
    for p in range(2, isqrt(n)+1):
        if a[p]:
            for j in range(p*p, n+1, p): a[j] = False
    return [i for i in range(n+1) if a[i]]
from math import isqrt
p = sieve(100)
print(p, len(p))
assert len(p)==25 and p[-1]==97
