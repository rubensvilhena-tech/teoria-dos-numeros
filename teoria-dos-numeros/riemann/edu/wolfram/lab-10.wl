(* LAB-ART-10 — Plano complexo e zeros da zeta *)
(* Reflexões hipotéticas e exemplos conhecidos *)
Module[{z,pts,known,k},
z=3/10+14 I; pts=DeleteDuplicates[{z,Conjugate[z],1-z,1-Conjugate[z]}];
Print[{N[Abs[z]],If[z==0,Missing["Indefinido"],N[Arg[z]]],pts}];
Print[Length[pts]==4];
known=Table[ZetaZero[k],{k,1,3}]; Print[N[known,15]];
ListPlot[{{Re[#],Im[#]}& /@ pts,{Re[#],Im[#]}& /@ Join[known,Conjugate[known]]},PlotLegends->{"Hipotéticos","Conhecidos"},AxesLabel->{"Re","Im"}]
]
