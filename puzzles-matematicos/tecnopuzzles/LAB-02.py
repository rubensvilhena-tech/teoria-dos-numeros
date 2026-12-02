from itertools import combinations, permutations
s=[t for t in combinations(range(2,11),5)
   if t[0]==2 and t[-1]==10 and sum(t)==30
   and sum(x%2==0 for x in t)==3]
v=sorted({int("".join(t)) for t in permutations("2208") if t[0]!="0"})
assert len(s)==4 and len(v)==9
print(s); print(v)
