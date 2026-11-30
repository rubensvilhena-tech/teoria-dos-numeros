(* LAB-ART-01 — Crivo de Eratóstenes *)
(* Crivo explícito, não apenas PrimePi *)
Module[{n,a,p,j,pr},
n = 100; a = ConstantArray[True, n + 1]; a[[1 ;; 2]] = {False, False};
Do[If[a[[p + 1]], Do[a[[j + 1]] = False, {j, p^2, n, p}]], {p, 2, Floor[Sqrt[n]]}];
pr = Flatten[Position[a, True]] - 1;
Print[pr, " | ", Length[pr]];
Print[Length[pr] == 25 && Last[pr] == 97];
]

;
(* LAB-ART-02 — Teste de primalidade *)
(* Teste por divisores primos *)
Module[{k,ps,n,p},
Do[k = Floor[Sqrt[n]]; ps = Select[Range[2,k], PrimeQ]; Print[{n,k,Table[{p,Mod[n,p]},{p,ps}],AllTrue[ps,Mod[n,#]!=0&]}],{n,{97,111,223,289}}];
Print[(PrimeQ /@ {97,111,223,289}) == {True,False,True,False}];
]

;
(* LAB-ART-03 — Construção de Euclides *)
(* Produto acrescido de um e restos *)
Module[{ps,n,k},
Do[ps=Prime[Range[k]]; n=(Times@@ps)+1; Print[{k,n,FactorInteger[n],(Mod[n,#]& /@ ps)}],{k,1,6}];
Print[FactorInteger[30031]=={{59,1},{509,1}}];
]

;
(* LAB-ART-04 — Espaçamentos entre primos *)
(* Intervalo inclusivo *)
Module[{ps,g},
ps=Select[Range[80,100],PrimeQ]; g=Differences[ps];
Print[{ps,g,If[Length[g]>0,Mean[g],Missing["Sem pares"]]}];
Print[ps=={83,89,97} && g=={6,8}];
ListPlot[Thread[{ps,ConstantArray[0,Length[ps]]}],PlotRange->{{80,100},{-1,1}},AxesLabel->{"n",""}]
]

;
(* LAB-ART-05 — Função contadora de primos *)
(* Degraus com continuidade à direita *)
Module[{p},
Print[PrimePi /@ {25,40,100}];
Print[(PrimePi /@ {25,40,100}) == {9,12,25}];
ListLinePlot[Join[{{0,0}}, Flatten[Table[{{p,PrimePi[p]-1},{p,PrimePi[p]}},{p,Select[Range[2,100],PrimeQ]}],1], {{100,PrimePi[100]}}], AxesLabel->{"x","π(x)"}]
]

;
(* LAB-ART-06 — Densidade e estimativas *)
(* Proporções e erro percentual em relação à contagem exata *)
Module[{c,e,x},
Do[c=PrimePi[x]; e=N[x/Log[x]]; Print[{x,c,N[c/x],N[Floor[Sqrt[x]]/x],e,100 Abs[c-e]/c}],{x,{10,11,100,1000,10000,100000,1000000}}];
Print[PrimePi[1000000]==78498 && PrimePi[10]/10<PrimePi[11]/11];
]

;
(* LAB-ART-07 — Convergência de séries *)
(* Somas parciais e limites integrais *)
Module[{nn,q,s,g,h,p,k},
nn=20; q=1/2; s=2;
g=Sum[q^k,{k,1,nn}]; h=Sum[1/k,{k,1,nn}]; p=Sum[k^-s,{k,1,nn}];
Print[N[{g,h,p,q/(1-q),p+(nn+1)^(1-s)/(s-1),p+nn^(1-s)/(s-1)}]];
Print[g==1-2^-20];
ListLinePlot[Accumulate /@ {Table[q^k,{k,1,nn}],Table[1/k,{k,1,nn}],Table[k^-s,{k,1,nn}]},PlotLegends->{"Geométrica","Harmônica","p-série"}]
]

;
(* LAB-ART-08 — Problema de Basileia *)
(* Aritmética racional exata *)
Module[{ss,n,k},
ss[n_]:=Sum[1/k^2,{k,1,n}];
Print[{ss[5],ss[10]}];
Do[Print[{n,N[ss[n]],N[Pi^2/6-ss[n]],N[1/n]}],{n,{5,10,100,1000}}];
Print[ss[5]==5269/3600 && ss[10]==1968329/1270080];
]

;
(* LAB-ART-09 — Produto de Euler *)
(* Produto finito exato em s=2 *)
Module[{pp,y},
pp[y_]:=Times@@((#^2/(#^2-1)&)/@Select[Range[2,y],PrimeQ]);
Do[Print[{y,N[pp[y],10]}],{y,{5,7,11,13,17,19,23,29}}];
Print[pp[5]==25/16 && Abs[N[pp[29]]-1.633070]<0.00000051];
]

;
(* LAB-ART-10 — Plano complexo e zeros da zeta *)
(* Reflexões hipotéticas e exemplos conhecidos *)
Module[{z,pts,known,k},
z=3/10+14 I; pts=DeleteDuplicates[{z,Conjugate[z],1-z,1-Conjugate[z]}];
Print[{N[Abs[z]],If[z==0,Missing["Indefinido"],N[Arg[z]]],pts}];
Print[Length[pts]==4];
known=Table[ZetaZero[k],{k,1,3}]; Print[N[known,15]];
ListPlot[{{Re[#],Im[#]}& /@ pts,{Re[#],Im[#]}& /@ Join[known,Conjugate[known]]},PlotLegends->{"Hipotéticos","Conhecidos"},AxesLabel->{"Re","Im"}]
]

;
(* LAB-ART-11 — Controle do erro *)
(* Normalização Li(x)=LogIntegral[x]-LogIntegral[2] *)
Module[{c,l,x},
Do[c=PrimePi[x]; l=N[LogIntegral[x]-LogIntegral[2],20]; Print[{x,c,l,Abs[c-l],Abs[c-l]/(Sqrt[x] Log[x])}],{x,{100,1000,1000000}}];
Print[Abs[N[LogIntegral[1000]-LogIntegral[2]]-176.564494]<10^-6];
]

;
(* LAB-ART-12 — Contraexemplos matemáticos *)
(* Um contraexemplo refuta uma afirmação universal *)
Module[{p,n},
p[n_]:=n^2+n+41;
Print[Table[{n,p[n],PrimeQ[p[n]]},{n,0,40}]];
Print[AllTrue[Range[0,39],PrimeQ[p[#]]&] && p[40]==41^2 && !PrimeQ[p[40]]];
]
