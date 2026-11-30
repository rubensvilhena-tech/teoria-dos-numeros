(* LAB-ART-12 — Contraexemplos matemáticos *)
(* Um contraexemplo refuta uma afirmação universal *)
Module[{p,n},
p[n_]:=n^2+n+41;
Print[Table[{n,p[n],PrimeQ[p[n]]},{n,0,40}]];
Print[AllTrue[Range[0,39],PrimeQ[p[#]]&] && p[40]==41^2 && !PrimeQ[p[40]]];
]
