const COMPUTE_DATA = [
  {
    "id": "01",
    "pt": [
      "Medidas e convenções",
      "Compare média, mediana, variância populacional e amostral. Troque 31 por 19 e explique a diferença."
    ],
    "en": [
      "Measures and conventions",
      "Compare mean, median, population and sample variance. Replace 31 with 19 and explain."
    ],
    "es": [
      "Medidas y convenciones",
      "Compara media, mediana y varianzas poblacional y muestral. Sustituye 31 por 19 y explica."
    ],
    "py": "import statistics as st\n# Fictional travel times (minutes); compare two dispersion conventions.\nx = [8,10,10,11,12,13,13,14,15,16,17,31]\nprint(f\"mean={st.mean(x):.6f}; median={st.median(x)}\")\nprint(f\"population variance={st.pvariance(x):.6f}\")\nprint(f\"sample variance={st.variance(x):.6f}\")\nassert abs(st.mean(x)-170/12)<1e-12\nassert st.median(x)==13\n",
    "wl": "(* Fictional travel times; distinguish population and sample variance. *)\nx = {8,10,10,11,12,13,13,14,15,16,17,31};\nPrint[N[Mean[x]], \" ; \", Median[x]];\nPrint[N[Mean[(x-Mean[x])^2]], \" ; \", N[Variance[x]]];\n",
    "expected": "mean=14.166667; median=13.0\npopulation variance=32.138889\nsample variance=35.060606"
  },
  {
    "id": "02",
    "pt": [
      "Binomial exata",
      "Calcule a distribuição de 12 ensaios. Altere p para 0,25 e compare a simetria."
    ],
    "en": [
      "Exact binomial",
      "Compute the distribution of 12 trials. Set p to 0.25 and compare symmetry."
    ],
    "es": [
      "Binomial exacta",
      "Calcula la distribución de 12 ensayos. Cambia p a 0,25 y compara la simetría."
    ],
    "py": "from math import comb, isclose\n# Independent Bernoulli trials with fixed success probability.\nn, p = 12, 0.5\npmf = [comb(n,k)*p**k*(1-p)**(n-k) for k in range(n+1)]\nprint(f\"P(X=6)={pmf[6]:.9f}\")\nprint(f\"sum={sum(pmf):.9f}; mean={sum(k*v for k,v in enumerate(pmf)):.6f}\")\nassert isclose(sum(pmf),1)\n",
    "wl": "(* Independent Bernoulli trials. *)\nn = 12; p = 1/2;\npmf = Table[PDF[BinomialDistribution[n,p],k],{k,0,n}];\nPrint[N[pmf[[7]],12]];\nPrint[Total[pmf], \" ; \", Range[0,n].pmf];\nListPlot[Transpose[{Range[0,n],pmf}], Filling->Axis]\n",
    "expected": "P(X=6)=0.225585938\nsum=1.000000000; mean=6.000000"
  },
  {
    "id": "03",
    "pt": [
      "Monte Carlo reproduzível",
      "Use o mesmo gerador inteiro nas duas linguagens. Mude a semente e compare as frequências."
    ],
    "en": [
      "Reproducible Monte Carlo",
      "Use the same integer generator in both languages. Change seed and compare frequencies."
    ],
    "es": [
      "Monte Carlo reproducible",
      "Usa el mismo generador entero en ambos lenguajes. Cambia la semilla y compara frecuencias."
    ],
    "py": "from collections import Counter\n# Educational LCG, identical integer arithmetic in both languages.\nstate = 42\ncounts = Counter()\nfor _ in range(10000):\n    state = (1664525*state + 1013904223) % 2**32\n    face = 1 + (6*state)//2**32\n    counts[face] += 1\nprint([counts[k] for k in range(1,7)])\nassert sum(counts.values()) == 10000\n",
    "wl": "(* Educational LCG, not a cryptographic RNG. *)\nstate = 42;\nfaces = Table[state = Mod[1664525 state + 1013904223,2^32];\n  1 + Quotient[6 state,2^32],{10000}];\nPrint[Lookup[Counts[faces],Range[6],0]];\nBarChart[Lookup[Counts[faces],Range[6],0]]\n",
    "expected": "[1691, 1593, 1668, 1628, 1684, 1736]"
  },
  {
    "id": "04",
    "pt": [
      "Distribuição amostral",
      "Compare a incerteza teórica de n=25 e n=100. Simule 500 amostras em cada cenário."
    ],
    "en": [
      "Sampling distribution",
      "Compare theoretical uncertainty at n=25 and n=100. Simulate 500 samples per scenario."
    ],
    "es": [
      "Distribución muestral",
      "Compara incertidumbre teórica para n=25 y n=100. Simula 500 muestras por escenario."
    ],
    "py": "import random, statistics as st\nfrom math import sqrt\n# Seeds ensure repeatability within Python, not across RNG implementations.\nfor n in (25,100):\n    rng = random.Random(2026)\n    props = [sum(rng.random()<0.5 for _ in range(n))/n for _ in range(500)]\n    print(f\"n={n}; theory={sqrt(.25/n):.6f}; simulated={st.pstdev(props):.6f}\")\nassert sqrt(.25/100)==sqrt(.25/25)/2\n",
    "wl": "(* Seeds ensure repeatability within Wolfram, not across languages. *)\nSeedRandom[2026];\nDo[props = RandomVariate[BinomialDistribution[n,1/2],500]/n;\n Print[n, \" ; \", N[Sqrt[1/(4 n)]], \" ; \", N[Sqrt[Mean[(props-Mean[props])^2]]]],\n {n,{25,100}}]\n",
    "expected": "n=25; theory=0.100000; simulated=0.103472\nn=100; theory=0.050000; simulated=0.052685"
  },
  {
    "id": "05",
    "pt": [
      "Correlação e regressão",
      "Compare o ajuste antes e depois de acrescentar (32,9). Explique por que associação não prova causa."
    ],
    "en": [
      "Correlation and regression",
      "Compare the fit before and after adding (32,9). Explain why association does not prove causation."
    ],
    "es": [
      "Correlación y regresión",
      "Compara el ajuste antes y después de añadir (32,9). Explica por qué asociación no demuestra causalidad."
    ],
    "py": "import statistics as st\n# Fictional temperature and sales data.\npoints = [(20,8),(21,12),(23,11),(24,14),(26,16),(28,23),(29,20),(31,26)]\nfor data in (points, points+[(32,9)]):\n    x,y = zip(*data)\n    fit = st.linear_regression(x,y)\n    print(f\"r={st.correlation(x,y):.6f}; slope={fit.slope:.6f}\")\n",
    "wl": "(* Fictional temperature and sales data. *)\npoints = {{20,8},{21,12},{23,11},{24,14},{26,16},{28,23},{29,20},{31,26}};\nDo[Print[N[Correlation[d[[All,1]],d[[All,2]]]], \" ; \",\n N[Covariance[d[[All,1]],d[[All,2]]]/Variance[d[[All,1]]]]],\n {d,{points,Append[points,{32,9}]}}]\n",
    "expected": "r=0.959363; slope=1.530233\nr=0.555813; slope=0.817568"
  }
];
