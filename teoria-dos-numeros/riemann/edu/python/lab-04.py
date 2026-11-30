# LAB-ART-04 — Espaçamentos entre primos
from math import isqrt
def prime(n): return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
a,b=80,100
ps=[n for n in range(a,b+1) if prime(n)]
g=[v-u for u,v in zip(ps,ps[1:])]
print(ps,g, sum(g)/len(g) if g else None)
assert ps==[83,89,97] and g==[6,8]
