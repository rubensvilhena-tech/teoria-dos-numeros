(* LAB-ART-01 — Crivo de Eratóstenes *)
(* Crivo explícito, não apenas PrimePi *)
Module[{n,a,p,j,pr},
n = 100; a = ConstantArray[True, n + 1]; a[[1 ;; 2]] = {False, False};
Do[If[a[[p + 1]], Do[a[[j + 1]] = False, {j, p^2, n, p}]], {p, 2, Floor[Sqrt[n]]}];
pr = Flatten[Position[a, True]] - 1;
Print[pr, " | ", Length[pr]];
Print[Length[pr] == 25 && Last[pr] == 97];
]
