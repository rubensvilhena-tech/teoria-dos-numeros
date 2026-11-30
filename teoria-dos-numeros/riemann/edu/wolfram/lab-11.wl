(* LAB-ART-11 — Controle do erro *)
(* Normalização Li(x)=LogIntegral[x]-LogIntegral[2] *)
Module[{c,l,x},
Do[c=PrimePi[x]; l=N[LogIntegral[x]-LogIntegral[2],20]; Print[{x,c,l,Abs[c-l],Abs[c-l]/(Sqrt[x] Log[x])}],{x,{100,1000,1000000}}];
Print[Abs[N[LogIntegral[1000]-LogIntegral[2]]-176.564494]<10^-6];
]
