# LAB-ART-05 — Função contadora de primos
from math import isqrt
def prime(n): return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
N=100
counts=[0]
for n in range(1,N+1): counts.append(counts[-1]+int(prime(n)))
print([counts[n] for n in (25,40,100)])
assert [counts[n] for n in (25,40,100)]==[9,12,25]
# Gráfico em degraus opcional: Colab inclui matplotlib.
if __name__=="__main__":
    try:
        import matplotlib.pyplot as plt
        plt.step(range(N+1),counts,where="post"); plt.xlabel("x"); plt.ylabel("π(x)"); plt.show()
    except ImportError: pass
