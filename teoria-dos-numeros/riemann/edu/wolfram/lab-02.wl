(* LAB-ART-02 — Teste de primalidade *)
(* Teste por divisores primos *)
Module[{k,ps,n,p},
Do[k = Floor[Sqrt[n]]; ps = Select[Range[2,k], PrimeQ]; Print[{n,k,Table[{p,Mod[n,p]},{p,ps}],AllTrue[ps,Mod[n,#]!=0&]}],{n,{97,111,223,289}}];
Print[(PrimeQ /@ {97,111,223,289}) == {True,False,True,False}];
]
