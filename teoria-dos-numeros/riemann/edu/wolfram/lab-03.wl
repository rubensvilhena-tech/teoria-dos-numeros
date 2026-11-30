(* LAB-ART-03 — Construção de Euclides *)
(* Produto acrescido de um e restos *)
Do[ps=Prime[Range[k]]; n=Times@@ps+1; Print[{k,n,FactorInteger[n],Mod[n,ps]}],{k,1,6}];
Print[FactorInteger[30031]=={{59,1},{509,1}}];
