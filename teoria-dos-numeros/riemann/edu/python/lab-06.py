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
