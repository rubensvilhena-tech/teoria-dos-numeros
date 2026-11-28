const TEACHER_PLANS = [
  {
    "id": "m1",
    "minutes": 50,
    "resources": "HQ casos 1–3 + M01",
    "href": "plantao.html",
    "arena": "D01 e D02",
    "pt": [
      "Da pergunta à amostra",
      "5 min: pergunta inicial; 15 min: HQ; 20 min: desenhar uma amostra estratificada; 10 min: comparar métodos.",
      "Peça que identifiquem quem ficou de fora. Estratificar não implica necessariamente alocação proporcional.",
      "Entregar população-alvo, método de sorteio e uma limitação."
    ],
    "en": [
      "From question to sample",
      "5 min: opening question; 15 min: comic; 20 min: design a stratified sample; 10 min: compare methods.",
      "Ask who was excluded. Stratification does not necessarily imply proportional allocation.",
      "Submit target population, random selection method and one limitation."
    ],
    "es": [
      "De la pregunta a la muestra",
      "5 min: pregunta inicial; 15 min: cómic; 20 min: diseñar una muestra estratificada; 10 min: comparar métodos.",
      "Pregunta quién quedó fuera. Estratificar no implica necesariamente asignación proporcional.",
      "Entregar población objetivo, método de sorteo y una limitación."
    ]
  },
  {
    "id": "m2",
    "minutes": 50,
    "resources": "M02 + Arena D06",
    "href": "notebook.html#m2",
    "arena": "D06",
    "pt": [
      "Gráficos que informam",
      "10 min: comparar barras; 15 min: manipular eixo; 15 min: reconstruir gráfico com origem zero; 10 min: justificar.",
      "Distinguir diferença absoluta, relativa e razão visual. Não confundir 3 vezes a altura com 3 vezes os votos.",
      "Gráfico com escala, unidade, fonte fictícia e interpretação."
    ],
    "en": [
      "Graphs that inform",
      "10 min: compare bars; 15 min: change axis; 15 min: rebuild zero-based chart; 10 min: justify.",
      "Distinguish absolute difference, relative difference and visual ratio.",
      "Submit chart with scale, units, fictional source and interpretation."
    ],
    "es": [
      "Gráficos que informan",
      "10 min: comparar barras; 15 min: manipular eje; 15 min: reconstruir gráfico desde cero; 10 min: justificar.",
      "Distinguir diferencia absoluta, relativa y razón visual.",
      "Entregar gráfico con escala, unidad, fuente ficticia e interpretación."
    ]
  },
  {
    "id": "m3",
    "minutes": 50,
    "resources": "M03 + LAB-01",
    "href": "laboratorios.html#lab-0",
    "arena": "D04, D05 e D07",
    "pt": [
      "O que é típico?",
      "10 min: prever; 15 min: alterar 31 para 19; 15 min: calcular média e mediana; 10 min: explicar robustez.",
      "Diferencie desvio padrão amostral do populacional. Declare a convenção de quartis.",
      "Comparar medidas antes/depois e explicar por que a mediana não mudou."
    ],
    "en": [
      "What is typical?",
      "10 min: predict; 15 min: change 31 to 19; 15 min: calculate mean and median; 10 min: explain robustness.",
      "Distinguish sample and population standard deviation. State quartile convention.",
      "Compare measures before/after and explain why the median stayed fixed."
    ],
    "es": [
      "¿Qué es típico?",
      "10 min: predecir; 15 min: cambiar 31 a 19; 15 min: calcular media y mediana; 10 min: explicar robustez.",
      "Distinguir desviación muestral y poblacional. Declarar la convención de cuartiles.",
      "Comparar medidas antes/después y explicar por qué la mediana no cambió."
    ]
  },
  {
    "id": "m4",
    "minutes": 50,
    "resources": "M04 + LAB-02/03",
    "href": "laboratorios.html#lab-1",
    "arena": "D03, D08 e D09",
    "pt": [
      "O acaso e suas leis",
      "10 min: prever proporções; 15 min: simular n=25 e 100; 15 min: explorar binomial; 10 min: comparar teoria e simulação.",
      "Fixar p ao comparar tamanhos. A regra normal 68–95–99,7 exige modelo aproximadamente normal.",
      "Registrar parâmetros, resultados e explicar a razão teórica 1/2."
    ],
    "en": [
      "Chance and its laws",
      "10 min: predict proportions; 15 min: simulate n=25 and 100; 15 min: explore binomial; 10 min: compare theory and simulation.",
      "Keep p fixed when comparing sizes. The 68–95–99.7 rule requires an approximately normal model.",
      "Record parameters and outcomes; explain theoretical ratio 1/2."
    ],
    "es": [
      "El azar y sus leyes",
      "10 min: predecir proporciones; 15 min: simular n=25 y 100; 15 min: explorar binomial; 10 min: comparar teoría y simulación.",
      "Fijar p al comparar tamaños. La regla 68–95–99,7 requiere un modelo aproximadamente normal.",
      "Registrar parámetros y resultados; explicar la razón teórica 1/2."
    ]
  },
  {
    "id": "m5",
    "minutes": 50,
    "resources": "M05 + LAB-04",
    "href": "laboratorios.html#lab-3",
    "arena": "D11 e D12",
    "pt": [
      "Associação não é causa",
      "10 min: prever tendência; 15 min: mover ponto; 15 min: propor explicações alternativas; 10 min: defender conclusão.",
      "Peça uma variável de confusão plausível. Não eliminar pontos apenas porque reduzem r.",
      "Diagrama, dois valores de r e conclusão sem inferência causal indevida."
    ],
    "en": [
      "Association is not causation",
      "10 min: predict trend; 15 min: move point; 15 min: propose alternative explanations; 10 min: defend conclusion.",
      "Ask for a plausible confounder. Do not delete points simply because they lower r.",
      "Scatterplot, two r values and a conclusion without unwarranted causal inference."
    ],
    "es": [
      "Asociación no es causalidad",
      "10 min: predecir tendencia; 15 min: mover punto; 15 min: proponer explicaciones alternativas; 10 min: defender conclusión.",
      "Pedir un confusor plausible. No eliminar puntos solo porque reducen r.",
      "Diagrama, dos valores de r y conclusión sin inferencia causal indebida."
    ]
  },
  {
    "id": "m6",
    "minutes": 50,
    "resources": "M06 + Arena D10",
    "href": "notebook.html#m6",
    "arena": "D10",
    "pt": [
      "Computação reproduzível",
      "10 min: prever saída; 15 min: executar código; 15 min: comparar com cálculo manual; 10 min: registrar ambiente e parâmetros.",
      "Verificar convenções e sementes; não aceitar uma saída sem interpretar.",
      "Código, entrada, saída esperada e justificativa de uma divergência."
    ],
    "en": [
      "Reproducible computing",
      "10 min: predict output; 15 min: run code; 15 min: compare manually; 10 min: record environment and parameters.",
      "Check conventions and seeds; interpret outputs.",
      "Submit code, input, expected output and explanation of any discrepancy."
    ],
    "es": [
      "Computación reproducible",
      "10 min: predecir salida; 15 min: ejecutar código; 15 min: comparar manualmente; 10 min: registrar entorno y parámetros.",
      "Verificar convenciones y semillas; interpretar resultados.",
      "Entregar código, entrada, salida esperada y explicación de discrepancias."
    ]
  },
  {
    "id": "m7",
    "minutes": 100,
    "resources": "M07 + Arena",
    "href": "notebook.html#m7",
    "arena": "D01–D12",
    "pt": [
      "Investigação ética",
      "15 min: pergunta; 25 min: planejar coleta fictícia ou anônima de baixo risco; 25 min: analisar; 20 min: redigir; 15 min: revisão por pares.",
      "Não coletar dados sensíveis nem identificadores; seguir as regras da escola. Dados simulados são alternativa válida.",
      "Relatório de uma página: pergunta, método, resultados, conclusão e limitações."
    ],
    "en": [
      "Ethical investigation",
      "15 min: question; 25 min: plan fictional or low-risk anonymous collection; 25 min: analyze; 20 min: write; 15 min: peer review.",
      "Avoid sensitive data and identifiers; follow school rules. Simulated data are valid alternatives.",
      "One-page report: question, method, results, conclusion and limitations."
    ],
    "es": [
      "Investigación ética",
      "15 min: pregunta; 25 min: planificar recogida ficticia o anónima de bajo riesgo; 25 min: analizar; 20 min: redactar; 15 min: revisión entre pares.",
      "Evitar datos sensibles e identificadores; seguir normas escolares. Los datos simulados son una alternativa.",
      "Informe de una página: pregunta, método, resultados, conclusión y límites."
    ]
  }
];
