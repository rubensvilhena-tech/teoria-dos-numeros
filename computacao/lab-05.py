import statistics as st
# Fictional temperature and sales data.
points = [(20,8),(21,12),(23,11),(24,14),(26,16),(28,23),(29,20),(31,26)]
for data in (points, points+[(32,9)]):
    x,y = zip(*data)
    fit = st.linear_regression(x,y)
    print(f"r={st.correlation(x,y):.6f}; slope={fit.slope:.6f}")
