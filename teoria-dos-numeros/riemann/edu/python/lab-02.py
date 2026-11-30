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
