SeedRandom[20261201];
Table[With[{c=Count[Total /@ RandomInteger[{1,6},{n,2}],7]},
 {n,c,N[c/n],N[Abs[c/n-1/6]]}],{n,{100,1000,10000,100000}}]
