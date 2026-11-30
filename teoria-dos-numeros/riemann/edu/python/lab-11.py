# LAB-ART-11 — Controle do erro
from math import log,exp,sqrt,isqrt
def li(x):
    # Simpson após t=exp(u), normalização integral de 2 a x.
    a,b=log(2),log(x); n=2048; h=(b-a)/n
    f=lambda u:exp(u)/u
    return h/3*(f(a)+f(b)+sum((4 if j%2 else 2)*f(a+j*h) for j in range(1,n)))
def prime(n): return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
x=1000; c=sum(prime(n) for n in range(2,x+1)); l=li(x)
print(c,l,abs(c-l),abs(c-l)/(sqrt(x)*log(x)))
assert c==168 and abs(l-176.564494)<1e-6
