(* GEOMETRIA PLANA DE HAUSDORFF - LABORATORIOS WOLFRAM LANGUAGE
   Copiar para um notebook no Wolfram Cloud (https://www.wolframcloud.com/).
   Execute as celulas/expressoes com Shift+Enter.
   ATENCAO: este codigo nao foi executado em um kernel Wolfram neste pacote.
   O resultado matematico esperado foi conferido de maneira independente em Python.
*)

(* L1 - Areas exatas e quadrículas *)
ClearAll[ret,tri];
ret = Rectangle[{0,0},{6,4}];
tri = Triangle[{{0,0},{6,0},{0,4}}];
{RegionMeasure[ret],RegionMeasure[tri]}
(* Esperado: {24, 12} *)
Graphics[{{LightYellow, EdgeForm[Black],ret},{LightBlue, EdgeForm[Blue],tri}},Axes->True]

(* L2 - Custo de uma cobertura valida para retangulo.
 Cada quadrado unitario da malha cabe em disco de raio 1/Sqrt[2]. *)
centros = Flatten[Table[{i+1/2,j+1/2},{i,0,5},{j,0,3}],1];
raio = 1/Sqrt[2];
numero = Length[centros];
custo = Simplify[numero Pi raio^2];
{numero, raio,custo,custo/24}
(* Esperado: {24, 1/Sqrt[2], 12 Pi, Pi/2} *)
Graphics[{Opacity[0.17,Blue],(Disk[#,raio]&/@centros),Opacity[1],EdgeForm[{Black,Thick}],FaceForm[None],ret},Axes->True,PlotRange->{{-1,7},{-1,5}}]
(* Referencia assintotica para coberturas otimas por discos congruentes *)
N[2 Pi/Sqrt[27],10]
(* Esperado: 1.209199576...; nao e a area da figura. *)

(* L3 - Autossimilaridade e quadrados inscritos *)
dCantor = Log[2]/Log[3];
dKoch = Log[4]/Log[3];
dSierpinski = Log[3]/Log[2];
N[{dCantor,dKoch,dSierpinski},10]
(* Esperado: {0.6309297536, 1.261859507, 1.584962501} *)
{64,64/2,64/4,Total[{64,64/2,64/4}]}
(* Esperado: {64,32,16,112}; area da uniao dos aninhados permanece 64. *)

(* L4 - Rotacao, Herão e regiao entre quadrados *)
rot = RotationTransform[Pi/4];
{RegionMeasure[tri],RegionMeasure[TransformedRegion[tri,rot]]}
(* Esperado: {12,12} *)
s = (13+14+15)/2;
FullSimplify[Sqrt[s (s-13)(s-14)(s-15)]]
(* Esperado: 84 *)
Sqrt[2]^2-1^2
(* Esperado: 1 *)

(* L5 - Auditoria de tabela do documento-base *)
raios={1,1/2,1/4,1/8};
contagens={16,55,180,654};
Table[{raios[[k]],contagens[[k]],N[contagens[[k]] Pi raios[[k]]^2,8],N[contagens[[k]] Pi raios[[k]]^2/24,8]},{k,1,4}]
(* Esperado: custos cerca de 50.27, 43.20, 35.34, 32.10,
   razoes acima de 1. O valor exato da area do retangulo e 24. *)

(* Extensao opcional: uniao versus soma de discos sobrepostos *)
d1=Disk[{0,0},1];d2=Disk[{1,0},1];
{2 Pi, N[RegionMeasure[RegionUnion[d1,d2]],8]}
(* Esperado: a area da uniao e estritamente menor que 2 Pi. *)
