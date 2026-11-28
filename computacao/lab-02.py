from math import comb, isclose
# Independent Bernoulli trials with fixed success probability.
n, p = 12, 0.5
pmf = [comb(n,k)*p**k*(1-p)**(n-k) for k in range(n+1)]
print(f"P(X=6)={pmf[6]:.9f}")
print(f"sum={sum(pmf):.9f}; mean={sum(k*v for k,v in enumerate(pmf)):.6f}")
assert isclose(sum(pmf),1)
