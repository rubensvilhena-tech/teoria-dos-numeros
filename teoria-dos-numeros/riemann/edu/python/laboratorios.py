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

# LAB-ART-02 — Teste de primalidade
from math import isqrt
def prime(n):
    return n >= 2 and all(n%d for d in range(2,isqrt(n)+1))
def trials(n):
    # Apenas divisores primos até o piso exato.
    assert n>=2
    return [(p,n%p) for p in range(2,isqrt(n)+1) if prime(p)]
for n in [97,111,223,289]:
    print(n,isqrt(n),trials(n),prime(n))
assert [prime(n) for n in [97,111,223,289]] == [True,False,True,False]
assert [isqrt(n) for n in [97,111,223,289]] == [9,10,14,17]

# LAB-ART-03 — Construção de Euclides
from math import prod,isqrt
def factors(n):
    a=[]; d=2
    while d*d<=n:
        while n%d==0: a.append(d); n//=d
        d+=1
    return a+([n] if n>1 else [])
ps=[2,3,5,7,11,13]
for k in range(1,7):
    n=prod(ps[:k])+1
    print(k,n,factors(n),[n%p for p in ps[:k]])
    assert all(n%p==1 for p in ps[:k])
assert factors(30031)==[59,509]

# LAB-ART-04 — Espaçamentos entre primos
from math import isqrt
def prime(n): return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
a,b=80,100
ps=[n for n in range(a,b+1) if prime(n)]
g=[v-u for u,v in zip(ps,ps[1:])]
print(ps,g, sum(g)/len(g) if g else None)
assert ps==[83,89,97] and g==[6,8]

# LAB-ART-05 — Função contadora de primos
from math import isqrt
def prime(n): return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
N=100
counts=[0]
for n in range(1,N+1): counts.append(counts[-1]+int(prime(n)))
print([counts[n] for n in (25,40,100)])
assert [counts[n] for n in (25,40,100)]==[9,12,25]
# Gráfico em degraus opcional: Colab inclui matplotlib.
if __name__=="__main__":
    try:
        import matplotlib.pyplot as plt
        plt.step(range(N+1),counts,where="post"); plt.xlabel("x"); plt.ylabel("π(x)"); plt.show()
    except ImportError: pass

# LAB-ART-06 — Densidade e estimativas
from math import isqrt,log
N=1000000
# Crivo e contagem cumulativa sem dependências.
a=bytearray(b"\x01")*(N+1); a[0:2]=b"\x00\x00"
for p in range(2,isqrt(N)+1):
    if a[p]: a[p*p::p]=b"\x00"*((N-p*p)//p+1)
for x in [10,11,100,1000,10000,100000,1000000]:
    c=sum(a[:x+1]); est=x/log(x)
    print(x,c,c/x,isqrt(x)/x,est,100*abs(c-est)/c)
assert sum(a)==78498 and sum(a[:11])/10 < sum(a[:12])/11

# LAB-ART-07 — Convergência de séries
from math import fsum
N,q,s=20,.5,2
assert 0<=q<1 and s>1 and N>=1
g=fsum(q**k for k in range(1,N+1))
h=fsum(1/k for k in range(1,N+1))
p=fsum(k**(-s) for k in range(1,N+1))
print(g,h,p,q/(1-q),p+(N+1)**(1-s)/(s-1),p+N**(1-s)/(s-1))
assert abs(g-(1-2**-20))<1e-12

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

# LAB-ART-09 — Produto de Euler
from fractions import Fraction
from math import isqrt,prod
def prime(n): return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
def product(y): return prod(Fraction(p*p,p*p-1) for p in range(2,y+1) if prime(p))
for y in [5,7,11,13,17,19,23,29]:
    print(y,float(product(y)))
assert product(5)==Fraction(25,16)
assert abs(float(product(29))-1.633070)<.00000051

# LAB-ART-10 — Plano complexo e zeros da zeta
import cmath
z=complex(.3,14)
# Reflexões hipotéticas, não testes de zeros.
pts={z,z.conjugate(),1-z,1-z.conjugate()}
print(abs(z),cmath.phase(z) if z else None,pts)
known=[14.134725141735,21.022039638772,25.010857580146]
print([complex(.5,t) for t in known])
assert len(pts)==4 and all(abs(abs(p.real-.5)-.2)<1e-12 for p in pts)
# Opcional: avaliação numérica, não certificação.
try:
    import mpmath as mp
    mp.mp.dps=30
    print([mp.zetazero(k) for k in range(1,4)])
except ImportError: print("Instale mpmath para a extensão opcional.")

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

# LAB-ART-12 — Contraexemplos matemáticos
from math import isqrt
def prime(n): return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
def P(n): return n*n+n+41
for n in range(41): print(n,P(n),prime(P(n)))
assert all(prime(P(n)) for n in range(40))
assert P(40)==41**2 and not prime(P(40))
