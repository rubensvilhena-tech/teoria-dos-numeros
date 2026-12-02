d=Tuples[Range[6],2];
Tally[Sort[Total /@ d]]
Count[Times @@@ d,_?OddQ]
