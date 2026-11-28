(* Fictional travel times; distinguish population and sample variance. *)
x = {8,10,10,11,12,13,13,14,15,16,17,31};
Print[N[Mean[x]], " ; ", Median[x]];
Print[N[Mean[(x-Mean[x])^2]], " ; ", N[Variance[x]]];
