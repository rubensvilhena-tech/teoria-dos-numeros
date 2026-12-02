s=Select[Subsets[Range[2,10],{5}],
 First[#]==2 && Last[#]==10 && Total[#]==30 &&
 Count[#, _?EvenQ]==3 &];
v=FromDigits /@ Select[Permutations[{2,2,0,8}],First[#]!=0 &];
{s, Sort[v]}
