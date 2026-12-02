import random
rng=random.Random(20261201)
for n in (100,1000,10000,100000):
    c=sum(rng.randint(1,6)+rng.randint(1,6)==7 for _ in range(n))
    print(n,c,c/n,abs(c/n-1/6))
