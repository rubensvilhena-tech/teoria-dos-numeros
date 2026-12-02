from math import gcd
r=lambda x:(x-1)%12+1
for s in range(1,12):
    p=next(k for k in range(1,13) if k*s%12==0)
    assert p==12//gcd(12,s)
    print(s,p)
assert [x for x in range(1,13) if r(4*x)==8]==[2,5,8,11]
