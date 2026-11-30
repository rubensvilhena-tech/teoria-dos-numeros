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
