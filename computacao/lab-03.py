from collections import Counter
# Educational LCG, identical integer arithmetic in both languages.
state = 42
counts = Counter()
for _ in range(10000):
    state = (1664525*state + 1013904223) % 2**32
    face = 1 + (6*state)//2**32
    counts[face] += 1
print([counts[k] for k in range(1,7)])
assert sum(counts.values()) == 10000
