(* LAB-ART-08 — Problema de Basileia *)
(* Aritmética racional exata *)
Module[{ss,n,k},
ss[n_]:=Sum[1/k^2,{k,1,n}];
Print[{ss[5],ss[10]}];
Do[Print[{n,N[ss[n]],N[Pi^2/6-ss[n]],N[1/n]}],{n,{5,10,100,1000}}];
Print[ss[5]==5269/3600 && ss[10]==1968329/1270080];
]
