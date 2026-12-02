from itertools import product
from collections import Counter
d=list(product(range(1,7),repeat=2))
c=Counter(a+b for a,b in d)
assert c[7]==6 and c[8]==5
assert sum(a*b%2==1 for a,b in d)==9
print(sorted(c.items()))
