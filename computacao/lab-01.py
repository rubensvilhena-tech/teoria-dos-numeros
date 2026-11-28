import statistics as st
# Fictional travel times (minutes); compare two dispersion conventions.
x = [8,10,10,11,12,13,13,14,15,16,17,31]
print(f"mean={st.mean(x):.6f}; median={st.median(x)}")
print(f"population variance={st.pvariance(x):.6f}")
print(f"sample variance={st.variance(x):.6f}")
assert abs(st.mean(x)-170/12)<1e-12
assert st.median(x)==13
