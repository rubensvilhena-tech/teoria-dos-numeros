(* Independent Bernoulli trials. *)
n = 12; p = 1/2;
pmf = Table[PDF[BinomialDistribution[n,p],k],{k,0,n}];
Print[N[pmf[[7]],12]];
Print[Total[pmf], " ; ", Range[0,n].pmf];
ListPlot[Transpose[{Range[0,n],pmf}], Filling->Axis]
