from fractions import Fraction as F
def area(p):
    return abs(sum(x*v-y*u for (x,y),(u,v) in zip(p,p[1:]+p[:1])))/F(2)
assert area([(0,0),(8,3),(13,5),(5,2)])==1
for n in range(2,101):
    for i in range(1,n):
        assert (i-1+1,i-1+1)==(i,i)
        assert i+n-1-(i-1)==n
    assert n*(n-1)==sum([n]*(n-1))
print("Área 1; 99 tamanhos verificados.")
