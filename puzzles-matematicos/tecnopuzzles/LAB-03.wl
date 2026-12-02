leap[y_]:=Mod[y,4]==0 && (Mod[y,100]!=0 || Mod[y,400]==0);
k=Count[leap /@ Range[1,400],True];
{k,400*365+k,Quotient[400*365+k,7]}
