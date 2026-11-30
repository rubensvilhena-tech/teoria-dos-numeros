(* LAB-ART-07 — Convergência de séries *)
(* Somas parciais e limites integrais *)
Module[{nn,q,s,g,h,p,k},
nn=20; q=1/2; s=2;
g=Sum[q^k,{k,1,nn}]; h=Sum[1/k,{k,1,nn}]; p=Sum[k^-s,{k,1,nn}];
Print[N[{g,h,p,q/(1-q),p+(nn+1)^(1-s)/(s-1),p+nn^(1-s)/(s-1)}]];
Print[g==1-2^-20];
ListLinePlot[Accumulate /@ {Table[q^k,{k,1,nn}],Table[1/k,{k,1,nn}],Table[k^-s,{k,1,nn}]},PlotLegends->{"Geométrica","Harmônica","p-série"}]
]
