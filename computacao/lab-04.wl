(* Seeds ensure repeatability within Wolfram, not across languages. *)
SeedRandom[2026];
Do[props = RandomVariate[BinomialDistribution[n,1/2],500]/n;
 Print[n, " ; ", N[Sqrt[1/(4 n)]], " ; ", N[Sqrt[Mean[(props-Mean[props])^2]]]],
 {n,{25,100}}]
