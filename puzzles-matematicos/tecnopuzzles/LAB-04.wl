r[x_]:=Mod[x-1,12]+1;
Table[{s,12/GCD[12,s]}, {s,1,11}]
Select[Range[12],r[4 #]==8 &]
