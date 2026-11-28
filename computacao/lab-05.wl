(* Fictional temperature and sales data. *)
points = {{20,8},{21,12},{23,11},{24,14},{26,16},{28,23},{29,20},{31,26}};
Do[Print[N[Correlation[d[[All,1]],d[[All,2]]]], " ; ",
 N[Covariance[d[[All,1]],d[[All,2]]]/Variance[d[[All,1]]]]],
 {d,{points,Append[points,{32,9}]}}]
