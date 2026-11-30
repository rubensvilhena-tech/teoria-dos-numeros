# LAB-ART-07 — Convergência de séries
from math import fsum
N,q,s=20,.5,2
assert 0<=q<1 and s>1 and N>=1
g=fsum(q**k for k in range(1,N+1))
h=fsum(1/k for k in range(1,N+1))
p=fsum(k**(-s) for k in range(1,N+1))
print(g,h,p,q/(1-q),p+(N+1)**(1-s)/(s-1),p+N**(1-s)/(s-1))
assert abs(g-(1-2**-20))<1e-12
