(* LAB-ART-04 — Espaçamentos entre primos *)
(* Intervalo inclusivo *)
Module[{ps,g},
ps=Select[Range[80,100],PrimeQ]; g=Differences[ps];
Print[{ps,g,If[Length[g]>0,Mean[g],Missing["Sem pares"]]}];
Print[ps=={83,89,97} && g=={6,8}];
ListPlot[Thread[{ps,ConstantArray[0,Length[ps]]}],PlotRange->{{80,100},{-1,1}},AxesLabel->{"n",""}]
]
