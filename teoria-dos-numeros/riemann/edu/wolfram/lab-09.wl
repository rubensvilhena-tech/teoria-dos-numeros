(* LAB-ART-09 — Produto de Euler *)
(* Produto finito exato em s=2 *)
Module[{pp,y},
pp[y_]:=Times@@((#^2/(#^2-1)&)/@Select[Range[2,y],PrimeQ]);
Do[Print[{y,N[pp[y],10]}],{y,{5,7,11,13,17,19,23,29}}];
Print[pp[5]==25/16 && Abs[N[pp[29]]-1.633070]<0.00000051];
]
