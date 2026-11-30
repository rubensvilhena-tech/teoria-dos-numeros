# LAB-ART-09 — Produto de Euler
from fractions import Fraction
from math import isqrt,prod
def prime(n): return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
def product(y): return prod(Fraction(p*p,p*p-1) for p in range(2,y+1) if prime(p))
for y in [5,7,11,13,17,19,23,29]:
    print(y,float(product(y)))
assert product(5)==Fraction(25,16)
assert abs(float(product(29))-1.633070)<.00000051
