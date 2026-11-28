const ARENA_DATA = [
  {
    "id": "D01",
    "level": 1,
    "correct": 0,
    "pt": {
      "title": "Viés de seleção",
      "question": "Uma escola entrevista somente estudantes do turno da manhã para conhecer a opinião de todos os estudantes. Qual é o principal risco?",
      "options": [
        "Viés de cobertura",
        "Erro de arredondamento",
        "Ausência de variância"
      ],
      "hints": [
        "Pense em quem ficou de fora.",
        "O turno da tarde não teve oportunidade de participar."
      ],
      "solution": "A coleta exclui parte da população-alvo. É necessário contemplar os diferentes turnos."
    },
    "en": {
      "title": "Selection bias",
      "question": "A school interviews only morning students to learn the views of all students. What is the main risk?",
      "options": [
        "Coverage bias",
        "Rounding error",
        "No variance"
      ],
      "hints": [
        "Think about who was excluded.",
        "Afternoon students had no opportunity to participate."
      ],
      "solution": "Part of the target population is excluded. Include the different shifts."
    },
    "es": {
      "title": "Sesgo de selección",
      "question": "Una escuela entrevista solo al turno de mañana para conocer la opinión de todos. ¿Cuál es el riesgo principal?",
      "options": [
        "Sesgo de cobertura",
        "Error de redondeo",
        "Ausencia de varianza"
      ],
      "hints": [
        "Piensa en quién quedó fuera.",
        "El turno de tarde no pudo participar."
      ],
      "solution": "Se excluye parte de la población objetivo. Hay que incluir los distintos turnos."
    }
  },
  {
    "id": "D02",
    "level": 1,
    "correct": 1,
    "pt": {
      "title": "Variáveis",
      "question": "Qual variável é quantitativa discreta?",
      "options": [
        "Altura",
        "Número de irmãos",
        "Espécie de planta"
      ],
      "hints": [
        "Distinga medidas de contagens.",
        "Uma contagem assume valores inteiros não negativos."
      ],
      "solution": "O número de irmãos é uma contagem; altura é contínua e espécie é nominal."
    },
    "en": {
      "title": "Variables",
      "question": "Which variable is discrete quantitative?",
      "options": [
        "Height",
        "Number of siblings",
        "Plant species"
      ],
      "hints": [
        "Distinguish measurements from counts.",
        "Counts take nonnegative integer values."
      ],
      "solution": "Sibling count is discrete; height is continuous and species is nominal."
    },
    "es": {
      "title": "Variables",
      "question": "¿Qué variable es cuantitativa discreta?",
      "options": [
        "Altura",
        "Número de hermanos",
        "Especie vegetal"
      ],
      "hints": [
        "Distingue medidas y recuentos.",
        "Los recuentos toman valores enteros no negativos."
      ],
      "solution": "El número de hermanos es un recuento; la altura es continua y la especie nominal."
    }
  },
  {
    "id": "D03",
    "level": 1,
    "correct": 2,
    "pt": {
      "title": "Probabilidade",
      "question": "Uma urna contém 3 fichas verdes e 7 azuis, equiprováveis. Qual a probabilidade de retirar uma verde?",
      "options": [
        "70%",
        "10%",
        "30%"
      ],
      "hints": [
        "Conte os resultados favoráveis.",
        "Divida 3 pelo total de 10 fichas."
      ],
      "solution": "P = 3/10 = 0,3 = 30%."
    },
    "en": {
      "title": "Probability",
      "question": "A bag contains 3 green and 7 blue equally likely tokens. What is the probability of green?",
      "options": [
        "70%",
        "10%",
        "30%"
      ],
      "hints": [
        "Count favorable outcomes.",
        "Divide 3 by 10."
      ],
      "solution": "P = 3/10 = 0.3 = 30%."
    },
    "es": {
      "title": "Probabilidad",
      "question": "Una urna tiene 3 fichas verdes y 7 azules equiprobables. ¿Cuál es la probabilidad de verde?",
      "options": [
        "70%",
        "10%",
        "30%"
      ],
      "hints": [
        "Cuenta los casos favorables.",
        "Divide 3 entre 10."
      ],
      "solution": "P=3/10=0,3=30%."
    }
  },
  {
    "id": "D04",
    "level": 1,
    "correct": 0,
    "pt": {
      "title": "Mediana",
      "question": "Qual é a mediana de 2, 4, 7, 9, 30?",
      "options": [
        "7",
        "10,4",
        "9"
      ],
      "hints": [
        "Ordene os valores.",
        "Com cinco valores, use o terceiro."
      ],
      "solution": "O terceiro valor é 7; a média é 10,4, mas não é a mediana."
    },
    "en": {
      "title": "Median",
      "question": "What is the median of 2, 4, 7, 9, 30?",
      "options": [
        "7",
        "10.4",
        "9"
      ],
      "hints": [
        "Sort the values.",
        "With five values, use the third."
      ],
      "solution": "The third value is 7; the mean is 10.4, not the median."
    },
    "es": {
      "title": "Mediana",
      "question": "¿Cuál es la mediana de 2, 4, 7, 9, 30?",
      "options": [
        "7",
        "10,4",
        "9"
      ],
      "hints": [
        "Ordena los valores.",
        "Con cinco valores, usa el tercero."
      ],
      "solution": "El tercer valor es 7; la media es 10,4, no la mediana."
    }
  },
  {
    "id": "D05",
    "level": 2,
    "correct": 0,
    "pt": {
      "title": "Média e extremos",
      "question": "Em 8, 10, 12, 14, 16, substitua 16 por 36. Qual é a nova média?",
      "options": [
        "16",
        "20",
        "12"
      ],
      "hints": [
        "A soma original é 60.",
        "A substituição acrescenta 20 à soma."
      ],
      "solution": "A nova soma é 80. Dividindo por 5, obtemos 16."
    },
    "en": {
      "title": "Mean and extremes",
      "question": "In 8, 10, 12, 14, 16, replace 16 by 36. What is the new mean?",
      "options": [
        "16",
        "20",
        "12"
      ],
      "hints": [
        "The original sum is 60.",
        "The replacement adds 20."
      ],
      "solution": "The new sum is 80; divide by 5 to get 16."
    },
    "es": {
      "title": "Media y extremos",
      "question": "En 8, 10, 12, 14, 16, sustituye 16 por 36. ¿Cuál es la nueva media?",
      "options": [
        "16",
        "20",
        "12"
      ],
      "hints": [
        "La suma original es 60.",
        "La sustitución añade 20."
      ],
      "solution": "La suma nueva es 80; divide por 5 para obtener 16."
    }
  },
  {
    "id": "D06",
    "level": 2,
    "correct": 1,
    "pt": {
      "title": "Escalas",
      "question": "Duas barras representam 42 e 46 votos. Se o eixo começa em 40, qual a razão entre as alturas da maior e da menor?",
      "options": [
        "46/42",
        "3",
        "2"
      ],
      "hints": [
        "Subtraia o início do eixo.",
        "As alturas são 6 e 2."
      ],
      "solution": "A razão visual é 6/2 = 3, embora os votos aumentem apenas 4/42 ≈ 9,52%."
    },
    "en": {
      "title": "Scales",
      "question": "Two bars represent 42 and 46 votes. If the axis starts at 40, what is the ratio of taller to shorter heights?",
      "options": [
        "46/42",
        "3",
        "2"
      ],
      "hints": [
        "Subtract the axis starting value.",
        "The heights are 6 and 2."
      ],
      "solution": "The visual ratio is 6/2=3, although votes increase only 4/42 ≈ 9.52%."
    },
    "es": {
      "title": "Escalas",
      "question": "Dos barras representan 42 y 46 votos. Si el eje comienza en 40, ¿cuál es la razón entre sus alturas mayor y menor?",
      "options": [
        "46/42",
        "3",
        "2"
      ],
      "hints": [
        "Resta el inicio del eje.",
        "Las alturas son 6 y 2."
      ],
      "solution": "La razón visual es 6/2=3, aunque los votos aumentan solo 4/42 ≈ 9,52%."
    }
  },
  {
    "id": "D07",
    "level": 2,
    "correct": 2,
    "pt": {
      "title": "Variância populacional",
      "question": "Qual é a variância populacional de 2, 4, 6?",
      "options": [
        "4",
        "2",
        "8/3"
      ],
      "hints": [
        "A média é 4.",
        "Os quadrados dos desvios são 4, 0 e 4."
      ],
      "solution": "A variância populacional é (4+0+4)/3 = 8/3."
    },
    "en": {
      "title": "Population variance",
      "question": "What is the population variance of 2, 4, 6?",
      "options": [
        "4",
        "2",
        "8/3"
      ],
      "hints": [
        "The mean is 4.",
        "Squared deviations are 4, 0 and 4."
      ],
      "solution": "Population variance is (4+0+4)/3=8/3."
    },
    "es": {
      "title": "Varianza poblacional",
      "question": "¿Cuál es la varianza poblacional de 2, 4, 6?",
      "options": [
        "4",
        "2",
        "8/3"
      ],
      "hints": [
        "La media es 4.",
        "Los cuadrados de las desviaciones son 4, 0 y 4."
      ],
      "solution": "La varianza poblacional es (4+0+4)/3=8/3."
    }
  },
  {
    "id": "D08",
    "level": 2,
    "correct": 0,
    "pt": {
      "title": "Binomial",
      "question": "Em quatro ensaios independentes com p = 0,5, qual é P(X = 2)?",
      "options": [
        "3/8",
        "1/4",
        "1/2"
      ],
      "hints": [
        "Existem 16 sequências equiprováveis.",
        "Escolha as duas posições dos sucessos: C(4,2)=6."
      ],
      "solution": "P(X=2)=6/16=3/8."
    },
    "en": {
      "title": "Binomial",
      "question": "In four independent trials with p=0.5, what is P(X=2)?",
      "options": [
        "3/8",
        "1/4",
        "1/2"
      ],
      "hints": [
        "There are 16 equally likely sequences.",
        "Choose two success positions: C(4,2)=6."
      ],
      "solution": "P(X=2)=6/16=3/8."
    },
    "es": {
      "title": "Binomial",
      "question": "En cuatro ensayos independientes con p=0,5, ¿cuál es P(X=2)?",
      "options": [
        "3/8",
        "1/4",
        "1/2"
      ],
      "hints": [
        "Hay 16 secuencias equiprobables.",
        "Elige dos posiciones de éxito: C(4,2)=6."
      ],
      "solution": "P(X=2)=6/16=3/8."
    }
  },
  {
    "id": "D09",
    "level": 3,
    "correct": 1,
    "pt": {
      "title": "Distribuição amostral",
      "question": "Com p fixo entre 0 e 1, o que acontece com o desvio padrão da proporção ao passar de n=25 para n=100?",
      "options": [
        "Quadruplica",
        "Cai pela metade",
        "Cai a um quarto"
      ],
      "hints": [
        "Use √(p(1−p)/n).",
        "A raiz de 100/25 é 2."
      ],
      "solution": "A razão entre os desvios novos e antigos é √(25/100)=1/2."
    },
    "en": {
      "title": "Sampling distribution",
      "question": "With fixed p between 0 and 1, what happens to the standard deviation of the sample proportion as n grows from 25 to 100?",
      "options": [
        "Quadruples",
        "Halves",
        "Falls to one quarter"
      ],
      "hints": [
        "Use √(p(1−p)/n).",
        "The square root of 100/25 is 2."
      ],
      "solution": "The ratio of new to old standard deviation is √(25/100)=1/2."
    },
    "es": {
      "title": "Distribución muestral",
      "question": "Con p fijo entre 0 y 1, ¿qué ocurre con la desviación típica de la proporción al pasar de n=25 a n=100?",
      "options": [
        "Se cuadruplica",
        "Se reduce a la mitad",
        "Se reduce a un cuarto"
      ],
      "hints": [
        "Usa √(p(1−p)/n).",
        "La raíz de 100/25 es 2."
      ],
      "solution": "La razón entre las desviaciones nueva y anterior es √(25/100)=1/2."
    }
  },
  {
    "id": "D10",
    "level": 3,
    "correct": 2,
    "pt": {
      "title": "Código Python",
      "question": "Qual é o resultado de sum(x)/len(x) para x = [2, 4, 6, 8]?",
      "options": [
        "4",
        "20",
        "5"
      ],
      "hints": [
        "sum retorna a soma; len retorna a quantidade.",
        "Calcule 20/4."
      ],
      "solution": "O código calcula a média aritmética: 5."
    },
    "en": {
      "title": "Python code",
      "question": "What is sum(x)/len(x) for x = [2, 4, 6, 8]?",
      "options": [
        "4",
        "20",
        "5"
      ],
      "hints": [
        "sum returns the sum; len returns the count.",
        "Calculate 20/4."
      ],
      "solution": "The code computes the arithmetic mean: 5."
    },
    "es": {
      "title": "Código Python",
      "question": "¿Cuál es el resultado de sum(x)/len(x) para x = [2, 4, 6, 8]?",
      "options": [
        "4",
        "20",
        "5"
      ],
      "hints": [
        "sum devuelve la suma; len la cantidad.",
        "Calcula 20/4."
      ],
      "solution": "El código calcula la media aritmética: 5."
    }
  },
  {
    "id": "D11",
    "level": 3,
    "correct": 0,
    "pt": {
      "title": "Correlação",
      "question": "Para os pontos (1,3), (2,5), (3,7), qual é o coeficiente de Pearson?",
      "options": [
        "1",
        "2",
        "0"
      ],
      "hints": [
        "Os pontos pertencem à reta y=2x+1.",
        "A relação linear é perfeita e crescente."
      ],
      "solution": "r=1. A inclinação é 2, mas Pearson é adimensional e está entre −1 e 1."
    },
    "en": {
      "title": "Correlation",
      "question": "For points (1,3), (2,5), (3,7), what is Pearson's correlation?",
      "options": [
        "1",
        "2",
        "0"
      ],
      "hints": [
        "The points lie on y=2x+1.",
        "The linear relationship is perfect and increasing."
      ],
      "solution": "r=1. The slope is 2, but Pearson is dimensionless and lies between −1 and 1."
    },
    "es": {
      "title": "Correlación",
      "question": "Para los puntos (1,3), (2,5), (3,7), ¿cuál es la correlación de Pearson?",
      "options": [
        "1",
        "2",
        "0"
      ],
      "hints": [
        "Los puntos están en y=2x+1.",
        "La relación lineal es perfecta y creciente."
      ],
      "solution": "r=1. La pendiente es 2, pero Pearson no tiene unidades y está entre −1 y 1."
    }
  },
  {
    "id": "D12",
    "level": 3,
    "correct": 1,
    "pt": {
      "title": "Inferência crítica",
      "question": "Uma pesquisa observacional encontra associação entre vendas de sorvete e temperatura. Qual conclusão é justificada apenas pela correlação?",
      "options": [
        "Sorvete causa calor",
        "Há associação linear, sem prova de causalidade",
        "Toda venda futura pode ser prevista exatamente"
      ],
      "hints": [
        "Associação não implica causa.",
        "Considere outras variáveis e o desenho da pesquisa."
      ],
      "solution": "A correlação descreve associação linear. Para sustentar causalidade são necessárias evidências adicionais."
    },
    "en": {
      "title": "Critical inference",
      "question": "An observational study finds an association between ice cream sales and temperature. What is justified by correlation alone?",
      "options": [
        "Ice cream causes heat",
        "Linear association, without proof of causation",
        "All future sales can be predicted exactly"
      ],
      "hints": [
        "Association does not imply causation.",
        "Consider other variables and study design."
      ],
      "solution": "Correlation describes linear association. Causation requires additional evidence."
    },
    "es": {
      "title": "Inferencia crítica",
      "question": "Un estudio observacional encuentra asociación entre ventas de helados y temperatura. ¿Qué justifica solo la correlación?",
      "options": [
        "El helado causa calor",
        "Asociación lineal, sin prueba de causalidad",
        "Todas las ventas futuras son predecibles exactamente"
      ],
      "hints": [
        "Asociación no implica causalidad.",
        "Considera otras variables y el diseño del estudio."
      ],
      "solution": "La correlación describe asociación lineal. La causalidad requiere evidencia adicional."
    }
  }
];
