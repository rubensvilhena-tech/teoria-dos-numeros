/* Existing notebook questions and commented answers, extracted without rewriting. */
const TEACHER_KEYS = {
  "pt": [
    {
      "id": "m1",
      "title": "Perguntas que Viram Dados",
      "goal": "Distinguir população, censo e amostra; classificar variáveis; reconhecer viés de seleção e planejar coletas éticas.",
      "exercises": [
        {
          "q": "1. Uma cidade quer estimar quantos moradores usam transporte coletivo. Indique a população, uma forma de censo e uma forma de amostragem, citando uma limitação em cada caso.",
          "a": "A população é o conjunto de moradores da cidade. Um censo ouviria todos os domicílios (limitação: custo elevado, demora e não respostas). Uma amostra aleatória estratificada por bairros reduz custos e tempo (limitação: margem de erro amostral e possível desatualização do cadastro)."
        },
        {
          "q": "2. Classifique as variáveis: (a) número de irmãos; (b) tempo de tela diário em horas e minutos; (c) tipo de atividade de lazer; (d) temperatura às 14h.",
          "a": "(a) Quantitativa discreta (contagem); (b) Quantitativa contínua (medida de tempo); (c) Categórica (qualitativa nominal); (d) Quantitativa contínua."
        },
        {
          "q": "3. Uma enquete sobre mudança no transporte coletivo é publicada apenas em um perfil de rede social favorável à mudança. Identifique dois riscos de viés e proponha uma coleta equilibrada.",
          "a": "Há viés de autosseleção (respondem apenas seguidores engajados) e viés de cobertura (exclui quem não usa aquela rede). Para equilibrar, deve-se formular pergunta neutra e aplicar amostragem aleatória ou estratificada em diferentes bairros e horários."
        },
        {
          "q": "4. Escreva uma pergunta neutra para investigar como participantes de uma comunidade preferem receber avisos de atividades, com quatro opções e 'outro'.",
          "a": "Exemplo: 'Por qual canal você prefere receber avisos sobre as atividades comunitárias?' Opções: (1) Mural presencial; (2) E-mail; (3) Aplicativo de mensagens; (4) Site oficial; (5) Outro; (6) Prefiro não responder."
        },
        {
          "q": "5. Uma pessoa entrevista cinco amigos próximos e afirma que 'toda a comunidade prefere a opção A'. Por que essa conclusão falha?",
          "a": "Cinco amigos constituem uma amostra minúscula por conveniência, com hábitos provavelmente semelhantes entre si. Para generalizar, seria necessário ampliar a amostra e usar sorteio probabilístico abrangendo diferentes perfis da comunidade."
        }
      ]
    },
    {
      "id": "m2",
      "title": "Mostre sem Enganar: Tabelas, Gráficos e Escalas",
      "goal": "Calcular frequências absolutas e relativas; escolher o gráfico compatível com cada variável e auditar escalas truncadas.",
      "exercises": [
        {
          "q": "1. Na tabela de deslocamento (n = 30), como explicar a soma de 100,1% nas porcentagens arredondadas?",
          "a": "O total exato das frações é 30/30 = 100%. Ao arredondar dízimas como 5/30 = 16,666...% para 16,7% e 8/30 = 26,666...% para 26,7%, acumula-se um pequeno excesso de 0,1 ponto percentual."
        },
        {
          "q": "2. Escolha entre barras, histograma, linha e dispersão para: (a) preferência de clube; (b) altura dos participantes; (c) temperatura diária por 30 dias; (d) tempo de tela e horas de sono.",
          "a": "(a) Gráfico de barras (categorias); (b) Histograma (intervalos numéricos contínuos); (c) Gráfico de linhas (evolução temporal); (d) Diagrama de dispersão (duas variáveis numéricas)."
        },
        {
          "q": "3. Um gráfico compara 42 e 46 votos com eixo vertical de 40 a 50. Qual é o efeito visual e como corrigi-lo?",
          "a": "O recorte faz 46 parecer o triplo de 42 (6 unidades visuais contra 2). Em gráficos de barras, o eixo deve iniciar em zero para preservar a proporcionalidade das áreas."
        },
        {
          "q": "4. Em um gráfico de setores (pizza), quantos graus correspondem a 30% e a 20% do círculo?",
          "a": "Como a circunferência completa possui 360°, temos: 0,30 × 360° = 108° e 0,20 × 360° = 72°."
        },
        {
          "q": "5. Um post afirma que 'a maioria absoluta dos moradores prefere o aplicativo X' com base em 18 respostas voluntárias. Que informações faltam?",
          "a": "Faltam a pergunta exata, o método de seleção, o total de convidados, o período e a taxa de não resposta. Mesmo em uma amostra aleatória simples de n = 18, a margem de erro de 95% seria de cerca de ±23 pontos percentuais — e o viés de autosseleção invalida a generalização."
        }
      ]
    },
    {
      "id": "m3",
      "title": "O Que é Típico — e o Quanto Varia?",
      "goal": "Calcular e comparar média, mediana, moda, quartis (Q1, Q3), intervalo interquartil (IIQ) e desvio-padrão.",
      "exercises": [
        {
          "q": "1. Para os 12 tempos (8, 10, 10, 11, 12, 13, 13, 14, 15, 16, 17, 31), calcule média, mediana, moda e amplitude.",
          "a": "Soma = 170; Média = 170/12 ≈ 14,17 min; Mediana = (13+13)/2 = 13 min; Modas = 10 e 13 min (bimodal); Amplitude = 31 − 8 = 23 min."
        },
        {
          "q": "2. Calcule Q1, Q3 e IIQ pela convenção das metades e explique o que o IIQ informa.",
          "a": "Metade inferior {8,10,10,11,12,13} → Q1 = 10,5 min. Metade superior {13,14,15,16,17,31} → Q3 = 15,5 min. IIQ = 15,5 − 10,5 = 5 min, indicando a largura onde se concentram os 50% valores centrais."
        },
        {
          "q": "3. Se o último tempo fosse 19 em vez de 31, quais medidas mudariam e quais permaneceriam iguais?",
          "a": "A nova soma é 158 e a média cai para 158/12 ≈ 13,17 min. A amplitude cai de 23 para 11 min e o desvio-padrão reduz para ≈ 3,21 min. Já a mediana (13), a moda (10 e 13) e os quartis (10,5 e 15,5) permanecem inalterados."
        },
        {
          "q": "4. Duas equipes têm média 13. Uma tem notas entre 10 e 16; outra entre 2 e 24. Qual é mais homogênea?",
          "a": "A primeira equipe tem menor amplitude (6 contra 22). Isso não garante menor desvio-padrão ou IIQ: para comparar outras medidas de dispersão, precisamos dos dados completos."
        },
        {
          "q": "5. Um relatório diz que 'o tempo médio é 14,17 min, logo a maioria leva cerca de 14 min'. Por que essa afirmação é imprecisa?",
          "a": "Porque a média é puxada pelo extremo 31. Na realidade, 7 das 12 pessoas (58,3%) levam 13 minutos ou menos."
        }
      ]
    },
    {
      "id": "m4",
      "title": "Acaso, Simulações e a Curva Normal",
      "goal": "Distinguir probabilidade teórica de experimental, executar simulações de Monte Carlo e aplicar a regra 68–95–99,7 com critério.",
      "exercises": [
        {
          "q": "1. Uma roleta justa tem 8 setores iguais, sendo 3 azuis. Qual é P(azul) em fração, decimal e porcentagem?",
          "a": "P(azul) = 3/8 = 0,375 = 37,5%."
        },
        {
          "q": "2. Ao lançar uma moeda justa 10 vezes, saíram 7 caras. Ela está comprovadamente viciada?",
          "a": "Não. Em sequências curtas, flutuações são naturais: a chance de obter 7 ou mais caras em 10 lançamentos de uma moeda honesta é 176/1024 ≈ 17,2%, algo perfeitamente plausível ao acaso."
        },
        {
          "q": "3. Em um dado honesto, calcule P(resultado > 4) e P(resultado ímpar).",
          "a": "Maiores que 4: {5, 6} → P(>4) = 2/6 = 1/3 ≈ 33,3%. Ímpares: {1, 3, 5} → P(ímpar) = 3/6 = 1/2 = 50%."
        },
        {
          "q": "4. Uma variável aproximadamente normal tem média μ = 50 e desvio-padrão σ = 5. Estime a porcentagem entre 45 e 55 e entre 40 e 60.",
          "a": "Entre 45 e 55 (μ ± 1σ): aproximadamente 68%. Entre 40 e 60 (μ ± 2σ): aproximadamente 95%. Isso pressupõe que o histograma real tenha formato simétrico em sino."
        },
        {
          "q": "5. Descreva uma simulação para estimar a chance de sair pelo menos um 6 em quatro lançamentos de dado.",
          "a": "Cada ensaio sorteia 4 inteiros de 1 a 6 e marca sucesso se houver pelo menos um 6. Repetindo milhares de ensaios, a frequência converge para o valor teórico 1 − (5/6)⁴ = 671/1296 ≈ 51,8%."
        }
      ]
    },
    {
      "id": "m5",
      "title": "Quando Duas Variáveis Caminham Juntas",
      "goal": "Interpretar diagramas de dispersão, calcular o coeficiente de correlação linear r e distinguir associação de causalidade.",
      "exercises": [
        {
          "q": "1. No gráfico de temperatura e vendas, qual é a direção da associação e por que ela não prova causalidade?",
          "a": "A associação é positiva (dias mais quentes acompanham maiores vendas). Não prova causalidade porque fatores externos como fins de semana, férias ou eventos locais também influenciam o consumo."
        },
        {
          "q": "2. Compare r = 0,78 e r = −0,30. Qual tem maior intensidade linear e qual tem direção negativa?",
          "a": "r = 0,78 tem maior intensidade linear (pois |0,78| > |−0,30|) e direção positiva; r = −0,30 tem direção negativa e intensidade fraca."
        },
        {
          "q": "3. Uma pesquisa mostra que estudantes que dormem mais tiram notas maiores. Cite duas variáveis de confusão possíveis.",
          "a": "Organização da rotina familiar, acesso a ambiente silencioso para estudo, carga horária de trabalho/deslocamento e saúde geral."
        },
        {
          "q": "4. Por que porcentagens por linha são melhores que contagens brutas ao comparar preferências entre turnos (manhã e noite) de tamanhos diferentes?",
          "a": "Porque igualam o denominador (100% em cada turno), permitindo comparar proporções mesmo quando um turno tem muito mais participantes que o outro."
        },
        {
          "q": "5. Um anúncio diz 'o aplicativo causou melhora de 30%' sem grupo de controle. Como reescrever com rigor científico?",
          "a": "'Após o uso do aplicativo, observou-se aumento de 30% no indicador medido; contudo, sem um grupo de comparação controlado, não é possível atribuir esse ganho exclusivamente ao aplicativo.'"
        }
      ]
    },
    {
      "id": "m6",
      "title": "Código Reproduzível: Python (Colab) & Wolfram Language",
      "goal": "Executar análises descritivas, quartis pelas duas convenções, histogramas, simulações e correlação em ambientes científicos.",
      "exercises": []
    },
    {
      "id": "m7",
      "title": "Roteiro de Investigação Ética & Fontes Científicas",
      "goal": "Estruturar uma investigação comunitária de baixo risco em uma página com pergunta, método, resultado, conclusão e limites.",
      "exercises": []
    }
  ],
  "en": [
    {
      "id": "m1",
      "title": "Questions That Become Data",
      "goal": "Distinguish population, census, and sample; classify variables; spot selection bias; and plan ethical data collection.",
      "exercises": [
        {
          "q": "1. A city wants to estimate how many residents use public transit. Identify the population, a census approach, and a sampling approach, noting one limitation for each.",
          "a": "The population is all city residents. A census surveys every household (limitation: high cost, time, and non-response). A stratified random sample by district lowers cost (limitation: sampling error and outdated address lists)."
        },
        {
          "q": "2. Classify each variable: (a) number of siblings; (b) daily screen time in hours and minutes; (c) type of leisure activity; (d) temperature at 2 PM.",
          "a": "(a) Discrete quantitative; (b) Continuous quantitative; (c) Categorical (nominal); (d) Continuous quantitative."
        },
        {
          "q": "3. A poll on transit changes is posted only on a social media page advocating the change. Identify two bias risks and propose a balanced design.",
          "a": "Self-selection bias (only engaged followers reply) and coverage bias (excludes non-users of that platform). Use neutral wording and random or stratified sampling across neighborhoods and hours."
        },
        {
          "q": "4. Write a neutral question asking how community members prefer to receive activity notices, including four balanced options plus 'other'.",
          "a": "Example: 'Through which channel do you prefer receiving community activity notices?' Options: (1) Notice board; (2) Email; (3) Messaging app; (4) Website; (5) Other; (6) Prefer not to answer."
        },
        {
          "q": "5. Someone asks five close friends and claims 'the entire community prefers Option A'. Why is this conclusion unsupported?",
          "a": "Five friends form a tiny convenience sample likely sharing similar routines and views. Generalizing requires broader coverage and probability sampling across diverse groups."
        }
      ]
    },
    {
      "id": "m2",
      "title": "Show Without Misleading: Tables, Charts & Scales",
      "goal": "Compute frequencies and percentages, select appropriate charts, and audit truncated vertical axes.",
      "exercises": [
        {
          "q": "1. In the commuting table (n = 30), why do rounded percentages sum to 100.1%?",
          "a": "Exact fractions sum to 30/30 = 100%. Rounding repeating decimals like 16.666...% to 16.7% and 26.666...% to 26.7% adds a 0.1 percentage-point rounding artifact."
        },
        {
          "q": "2. Choose bar chart, histogram, line graph, or scatter plot for: (a) club preference; (b) participant heights; (c) daily temperature over 30 days; (d) screen time vs. sleep hours.",
          "a": "(a) Bar chart; (b) Histogram; (c) Line graph; (d) Scatter plot."
        },
        {
          "q": "3. A bar chart shows 42 and 46 votes with a vertical axis from 40 to 50. Explain the visual effect and how to fix it.",
          "a": "Truncating at 40 exaggerates a 4-vote gap into a 3-to-1 height ratio (2 vs. 6 units). Bar charts should start at zero to preserve area proportionality."
        },
        {
          "q": "4. In a pie chart, how many degrees correspond to 30% and 20% of a circle?",
          "a": "Since a full circle is 360°: 0.30 × 360° = 108° and 0.20 × 360° = 72°."
        },
        {
          "q": "5. A post claims 'an absolute majority prefers App X' based on 18 voluntary replies. What information is missing?",
          "a": "Exact question wording, sampling frame, non-response rate, and timing. Even for a simple random sample of n = 18, the 95% margin of error is roughly ±23 percentage points, and self-selection bias invalidates generalization."
        }
      ]
    },
    {
      "id": "m3",
      "title": "What Is Typical — and How Much Does It Vary?",
      "goal": "Compute and compare mean, median, mode, quartiles (Q1, Q3), interquartile range (IQR), and standard deviation.",
      "exercises": [
        {
          "q": "1. For the 12 times (8, 10, 10, 11, 12, 13, 13, 14, 15, 16, 17, 31), compute mean, median, mode, and range.",
          "a": "Sum = 170; Mean = 170/12 ≈ 14.17 min; Median = 13 min; Modes = 10 and 13 min; Range = 31 − 8 = 23 min."
        },
        {
          "q": "2. Compute Q1, Q3, and IQR using halves and explain what IQR describes.",
          "a": "Lower half {8,10,10,11,12,13} → Q1 = 10.5 min; Upper half {13,14,15,16,17,31} → Q3 = 15.5 min; IQR = 5 min, measuring the spread of the middle 50% of observations."
        },
        {
          "q": "3. If 31 were replaced by 19, which measures would change and which would stay unchanged?",
          "a": "New sum = 158, mean drops to 13.17 min, range drops to 11 min, and sample SD drops to ≈ 3.21 min. Median (13), modes (10, 13), and quartiles (10.5, 15.5) remain unchanged."
        },
        {
          "q": "4. Two teams average 13 points: Team A ranges from 10 to 16; Team B from 2 to 24. Which is more consistent?",
          "a": "Team A has a smaller range (6 vs. 22). This does not guarantee a smaller standard deviation or IQR; the complete data are needed."
        },
        {
          "q": "5. A report claims 'the mean is 14.17 min, so most people take about 14 min'. Why is this flawed?",
          "a": "The outlier 31 pulls the mean upward. In fact, 7 out of 12 people (58.3%) take 13 minutes or less."
        }
      ]
    },
    {
      "id": "m4",
      "title": "Chance, Simulations & the Normal Curve",
      "goal": "Contrast theoretical vs. experimental probability, run Monte Carlo simulations, and apply the 68–95–99.7 rule carefully.",
      "exercises": [
        {
          "q": "1. A fair spinner has 8 equal sectors, 3 of them blue. Write P(blue) as fraction, decimal, and percentage.",
          "a": "P(blue) = 3/8 = 0.375 = 37.5%."
        },
        {
          "q": "2. Tossing a fair coin 10 times yields 7 heads. Is the coin proven biased?",
          "a": "No. Short sequences naturally fluctuate: getting 7 or more heads in 10 fair tosses has probability 176/1024 ≈ 17.2%."
        },
        {
          "q": "3. On a fair die, compute P(roll > 4) and P(odd roll).",
          "a": "Rolls > 4: {5, 6} → P(>4) = 2/6 = 1/3. Odd rolls: {1, 3, 5} → P(odd) = 3/6 = 1/2."
        },
        {
          "q": "4. An approximately normal variable has mean μ = 50 and SD σ = 5. Estimate the percentage between 45 and 55, and between 40 and 60.",
          "a": "Between 45 and 55 (μ ± 1σ): ≈ 68%. Between 40 and 60 (μ ± 2σ): ≈ 95%, assuming a plausible bell-shaped distribution."
        },
        {
          "q": "5. Describe a simulation to estimate the probability of rolling at least one 6 in four die rolls.",
          "a": "Each trial generates 4 integers from 1 to 6 and counts success if at least one is 6. Over many trials, the proportion converges to 1 − (5/6)⁴ = 671/1296 ≈ 51.8%."
        }
      ]
    },
    {
      "id": "m5",
      "title": "When Two Variables Move Together",
      "goal": "Read scatter plots, interpret linear correlation r, and distinguish association from causation.",
      "exercises": [
        {
          "q": "1. In the temperature vs. sales plot, describe the direction of association and why it does not prove causation.",
          "a": "Positive association (higher temperatures accompany higher sales). It does not prove causation because confounding variables like weekends, holidays, or events may influence both."
        },
        {
          "q": "2. Compare r = 0.78 and r = −0.30. Which shows stronger linear association and which is negative?",
          "a": "r = 0.78 has stronger linear intensity (|0.78| > |−0.30|) and positive direction; r = −0.30 has negative direction and weak linear strength."
        },
        {
          "q": "3. A study finds students who sleep more earn higher grades. Name two potential confounding variables.",
          "a": "Home routine stability, quiet study environment, commute/work hours, and overall health."
        },
        {
          "q": "4. Why are row percentages better than raw counts when comparing preferences between morning and evening shifts of unequal sizes?",
          "a": "Row percentages standardize each shift to 100%, enabling fair comparison regardless of group size differences."
        },
        {
          "q": "5. An ad claims 'the app caused a 30% improvement' without a control group. Rewrite cautiously.",
          "a": "'Following introduction of the app, a 30% increase in the measured metric was observed; without a controlled comparison group, the gain cannot be attributed solely to the app.'"
        }
      ]
    },
    {
      "id": "m6",
      "title": "Reproducible Code: Python (Colab) & Wolfram Language",
      "goal": "Run descriptive statistics, both quartile conventions, histograms, Monte Carlo rolls, and correlation in scientific notebooks.",
      "exercises": []
    },
    {
      "id": "m7",
      "title": "Ethical Investigation Blueprint & Scientific Sources",
      "goal": "Design a low-risk one-page community investigation covering question, method, result, conclusion, and limitations.",
      "exercises": []
    }
  ],
  "es": [
    {
      "id": "m1",
      "title": "Preguntas que se Convierten en Datos",
      "goal": "Distinguir población, censo y muestra; clasificar variables; identificar sesgos y planificar recolecciones éticas.",
      "exercises": [
        {
          "q": "1. Una ciudad quiere estimar cuántos habitantes usan transporte público. Indica población, censo, muestreo y una limitación de cada uno.",
          "a": "Población: habitantes de la ciudad. Censo: encuestar cada hogar (limitación: alto costo y tiempo). Muestra aleatoria estratificada por barrios reduce costos (limitación: error muestral)."
        },
        {
          "q": "2. Clasifica las variables: (a) número de hermanos; (b) tiempo diario de pantalla; (c) tipo de actividad de ocio; (d) temperatura a las 14h.",
          "a": "(a) Cuantitativa discreta; (b) Cuantitativa continua; (c) Categórica nominal; (d) Cuantitativa continua."
        },
        {
          "q": "3. Una encuesta sobre el transporte se publica solo en un perfil que apoya el cambio. Identifica dos sesgos.",
          "a": "Sesgo de autoselección y sesgo de cobertura. Se corrige con pregunta neutra y muestreo aleatorio o estratificado en varios barrios."
        },
        {
          "q": "4. Redacta una pregunta neutra para saber cómo prefiere la comunidad recibir avisos, con 4 opciones y 'otro'.",
          "a": "'¿Por qué canal prefieres recibir avisos de actividades comunitarias?' Opciones: Mural, Correo electrónico, App de mensajería, Sitio web, Otro, Prefiero no responder."
        },
        {
          "q": "5. Alguien entrevista a cinco amigos y concluye que 'toda la comunidad prefiere la opción A'. ¿Por qué falla?",
          "a": "Cinco amigos forman una muestra diminuta por conveniência con hábitos similares; no permite generalizar a toda la población."
        }
      ]
    },
    {
      "id": "m2",
      "title": "Mostrar sin Engañar: Tablas, Gráficos y Escalas",
      "goal": "Calcular frecuencias y porcentajes, elegir el gráfico adecuado y detectar ejes truncados.",
      "exercises": [
        {
          "q": "1. En la tabla de desplazamiento (n = 30), ¿por qué los porcentajes redondeados suman 100.1%?",
          "a": "La suma exacta es 100%, pero el redondeo a un decimal de fracciones periódicas (16.7% y 26.7%) genera una diferencia de 0.1 puntos porcentuales."
        },
        {
          "q": "2. Elige entre barras, histograma, líneas y dispersión para: (a) club favorito; (b) estatura; (c) temperatura en 30 días; (d) tiempo de pantalla y sueño.",
          "a": "(a) Barras; (b) Histograma; (c) Líneas; (d) Dispersión."
        },
        {
          "q": "3. Un gráfico muestra 42 y 46 votos con eje de 40 a 50. Explica el efecto visual.",
          "a": "Amplifica una diferencia de 4 votos a una proporción visual de 3 a 1. Los gráficos de barras deben comenzar en cero."
        },
        {
          "q": "4. ¿Cuántos grados corresponden al 30% y al 20% en un gráfico circular?",
          "a": "0.30 × 360° = 108° y 0.20 × 360° = 72°."
        },
        {
          "q": "5. Una publicación afirma 'la mayoría absoluta prefiere la app X' con 18 respuestas voluntarias. ¿Qué falta?",
          "a": "Falta método de selección, tasa de no respuesta y contexto. Incluso en muestra aleatoria de n = 18, el margen de error al 95% ronda ±23 puntos porcentuales."
        }
      ]
    },
    {
      "id": "m3",
      "title": "Lo Típico y la Variabilidad",
      "goal": "Calcular media, mediana, moda, cuartiles (Q1, Q3), rango intercuartílico (RIC) y desviación estándar.",
      "exercises": [
        {
          "q": "1. Calcula media, mediana, moda y rango de los 12 tiempos.",
          "a": "Media = 14.17 min; Mediana = 13 min; Modas = 10 y 13 min; Rango = 23 min."
        },
        {
          "q": "2. Calcula Q1, Q3 y RIC por mitades y explica su significado.",
          "a": "Q1 = 10.5 min, Q3 = 15.5 min, RIC = 5 min (amplitud del 50% central de los datos)."
        },
        {
          "q": "3. Si 31 cambia a 19, ¿qué medidas cambian y cuáles no?",
          "a": "La media baja a 13.17 min, el rango a 11 min y s a 3.21 min. Mediana, moda y cuartiles no cambian."
        },
        {
          "q": "4. Dos equipos promedian 13 puntos: uno entre 10 y 16; otro entre 2 y 24. ¿Cuál es más homogéneo?",
          "a": "El primer equipo tiene menor rango (6 frente a 22). No garantiza menor desviación estándar ni menor rango intercuartílico; se necesitan todos los datos."
        },
        {
          "q": "5. ¿Por qué una media de 14.17 min no garantiza que la mayoría tarde 14 min?",
          "a": "Porque el valor 31 eleva la media; 7 de 12 personas tardan 13 min o menos."
        }
      ]
    },
    {
      "id": "m4",
      "title": "Azar, Simulaciones y Curva Normal",
      "goal": "Distinguir probabilidad teórica y experimental, simular lanzamientos y usar la regla 68–95–99.7.",
      "exercises": [
        {
          "q": "1. Una ruleta justa tiene 8 sectores iguales y 3 azules. Escribe P(azul) como fracción, decimal y porcentaje.",
          "a": "3/8 = 0.375 = 37.5%."
        },
        {
          "q": "2. Al lanzar una moneda justa 10 veces salen 7 caras. ¿Está trucada?",
          "a": "No necesariamente; obtener 7 o más caras en 10 lanzamientos ocurre con probabilidad 176/1024 ≈ 17.2% por azar."
        },
        {
          "q": "3. En un dado justo, calcula P(> 4) y P(impar).",
          "a": "P(>4) = 2/6 = 1/3; P(impar) = 3/6 = 1/2."
        },
        {
          "q": "4. Una variable normal tiene μ = 50 y σ = 5. Estima el porcentaje entre 45 y 55, y entre 40 y 60.",
          "a": "Entre 45 y 55: ≈ 68%; entre 40 y 60: ≈ 95%."
        },
        {
          "q": "5. Describe una simulación para estimar la probabilidad de obtener al menos un 6 en cuatro lanzamientos.",
          "a": "Generar 4 enteros de 1 a 6 por ensayo y contar éxitos; converge al valor teórico 1 − (5/6)⁴ ≈ 51.8%."
        }
      ]
    },
    {
      "id": "m5",
      "title": "Cuando Dos Variables Caminan Juntas",
      "goal": "Leer diagramas de dispersión, interpretar r y distinguir correlación de causalidad.",
      "exercises": [
        {
          "q": "1. Describe la asociación entre temperatura y ventas y explica por qué no prueba causalidad.",
          "a": "Es positiva, pero factores como fines de semana o festividades pueden influir en ambas variables."
        },
        {
          "q": "2. Compara r = 0.78 y r = −0.30.",
          "a": "r = 0.78 es más intensa y positiva; r = −0.30 es negativa y débil."
        },
        {
          "q": "3. Cita dos variables de confusión entre horas de sueño y calificaciones.",
          "a": "Estabilidad de rutina familiar y tiempo de traslado/trabajo."
        },
        {
          "q": "4. ¿Por qué usar porcentajes por fila entre turnos de distinto tamaño?",
          "a": "Porque estandarizan cada grupo al 100% para compararlos justamente."
        },
        {
          "q": "5. Reescribe con cautela: 'la app causó una mejora del 30%' sin grupo de control.",
          "a": "'Tras usar la app se observó un aumento del 30%, pero sin grupo de comparación no puede atribuirse causalidad directa.'"
        }
      ]
    },
    {
      "id": "m6",
      "title": "Código Reproducible: Python (Colab) y Wolfram Language",
      "goal": "Ejecutar análisis estadísticos completos en Python y Wolfram Language.",
      "exercises": []
    },
    {
      "id": "m7",
      "title": "Guía de Investigación Ética y Referencias",
      "goal": "Diseñar una investigación comunitaria de bajo riesgo en una página.",
      "exercises": []
    }
  ]
};
