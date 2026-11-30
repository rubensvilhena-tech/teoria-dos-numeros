(* LAB-ART-05 — Função contadora de primos *)
(* Degraus com continuidade à direita *)
Module[{p},
Print[PrimePi /@ {25,40,100}];
Print[(PrimePi /@ {25,40,100}) == {9,12,25}];
ListLinePlot[Join[{{0,0}}, Flatten[Table[{{p,PrimePi[p]-1},{p,PrimePi[p]}},{p,Select[Range[2,100],PrimeQ]}],1], {{100,PrimePi[100]}}], AxesLabel->{"x","π(x)"}]
]
