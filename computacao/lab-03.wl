(* Educational LCG, not a cryptographic RNG. *)
state = 42;
faces = Table[state = Mod[1664525 state + 1013904223,2^32];
  1 + Quotient[6 state,2^32],{10000}];
Print[Lookup[Counts[faces],Range[6],0]];
BarChart[Lookup[Counts[faces],Range[6],0]]
