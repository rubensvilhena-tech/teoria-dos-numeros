(* LAB-ART-06 — Densidade e estimativas *)
(* Proporções e erro percentual em relação à contagem exata *)
Module[{c,e,x},
Do[c=PrimePi[x]; e=N[x/Log[x]]; Print[{x,c,N[c/x],N[Floor[Sqrt[x]]/x],e,100 Abs[c-e]/c}],{x,{10,11,100,1000,10000,100000,1000000}}];
Print[PrimePi[1000000]==78498 && PrimePi[10]/10<PrimePi[11]/11];
]
