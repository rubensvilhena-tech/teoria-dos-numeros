(* LAB-ART-05 — Função contadora de primos *)
(* Degraus com continuidade à direita *)
Print[PrimePi /@ {25,40,100}];
Print[PrimePi /@ {25,40,100} == {9,12,25}];
Plot[PrimePi[Floor[x]],{x,0,100},Exclusions->None,AxesLabel->{"x","π(x)"},PlotPoints->201]
