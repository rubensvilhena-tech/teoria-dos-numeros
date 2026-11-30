# LAB-ART-08 — Problema de Basileia
from fractions import Fraction
from math import pi,fsum
def exact(n): return sum((Fraction(1,k*k) for k in range(1,n+1)),Fraction(0))
for n in [5,10,100,1000]:
    s=fsum(1/k**2 for k in range(1,n+1))
    print(n,s,pi*pi/6-s,1/n)
    assert 0<pi*pi/6-s<1/n
assert exact(5)==Fraction(5269,3600)
assert exact(10)==Fraction(1968329,1270080)
print(exact(5),exact(10))
