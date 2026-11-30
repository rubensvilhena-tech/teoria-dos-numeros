# LAB-ART-10 — Plano complexo e zeros da zeta
import cmath
z=complex(.3,14)
# Reflexões hipotéticas, não testes de zeros.
pts={z,z.conjugate(),1-z,1-z.conjugate()}
print(abs(z),cmath.phase(z) if z else None,pts)
known=[14.134725141735,21.022039638772,25.010857580146]
print([complex(.5,t) for t in known])
assert len(pts)==4 and all(abs(abs(p.real-.5)-.2)<1e-12 for p in pts)
# Opcional: avaliação numérica, não certificação.
try:
    import mpmath as mp
    mp.mp.dps=30
    print([mp.zetazero(k) for k in range(1,4)])
except ImportError: print("Instale mpmath para a extensão opcional.")
