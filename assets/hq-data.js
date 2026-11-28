/* WEB-10: extracted verbatim from the existing notebook; six pages in three languages. */
const HQ_DATA = {
  "pt": {
    "kicker": "HQ INTERATIVA • BIOESTATÍSTICA NA AMAZÔNIA",
    "title": "Plantão dos Dados — Volume 1: O Mistério da Amostra Sumida",
    "goal": "Acompanhe a Professora Nara e sua equipe de campo em Parauapebas (PA) para dominar população, amostra, viés, tipos de variáveis, gráficos e probabilidade de forma visual.",
    "pageNames": [
      "Capa",
      "Caso 1: População & Viés",
      "Caso 2: Amostragem",
      "Caso 3: Variáveis",
      "Caso 4: Gráficos",
      "Caso 5: Probabilidade"
    ],
    "pages": [
      {
        "title": "Capa — Uma Aventura de Bioestatística em Parauapebas",
        "caption": "Florestas geram grandes perguntas e boas descobertas! Explore cada página da história e resolva os desafios interativos.",
        "challengeQ": "Antes de avançar: em uma pesquisa de campo na floresta, por que não costumamos contar absolutamente todas as plantas de uma reserva inteira?",
        "options": [
          "Porque fazer um censo total em áreas extensas consome tempo e recursos inviáveis; por isso usamos amostras bem planejadas.",
          "Porque a estatística proíbe contar mais de 10 plantas por dia.",
          "Porque todas as árvores de uma floresta são idênticas."
        ],
        "correctIdx": 0,
        "feedback": "Exato! Quando a população é muito grande ou de difícil acesso, uma amostra representativa permite estimar características do todo com rigor e economia."
      },
      {
        "title": "Caso 1 — População-Alvo, Amostra e o Perigo da Trilha (Viés)",
        "caption": "A equipe delimita parcelas de 1 m² em Parauapebas. Contar apenas plantas perto da trilha seria amostra por conveniência e geraria viés.",
        "challengeQ": "Desafio da HQ (Caso 1): Por que escolher apenas parcelas próximas à trilha pode gerar viés na pesquisa da Professora Nara?",
        "options": [
          "Porque a vegetação perto da trilha sofre pisoteio e mais luz, não representando o interior da área de estudo.",
          "Porque parcelas de 1 m² só existem perto de trilhas.",
          "Porque o sorteio no chapéu exige caminhar apenas em linha reta."
        ],
        "correctIdx": 0,
        "feedback": "Perfeito! Excluir o interior da mata cria viés de seleção: as espécies adaptadas à borda da trilha ficam super-representadas."
      },
      {
        "title": "Caso 2 — Como Escolher a Amostra?",
        "caption": "Três estratégias científicas: Aleatória Simples (sorteio entre todas), Sistemática (início sorteado e passo regular k) e Estratificada (divisão em Floresta e Campo antes do sorteio).",
        "challengeQ": "Desafio da HQ (Caso 2): Dividir a área em dois grupos distintos (Estrato 1: Floresta; Estrato 2: Campo) e sortear parcelas dentro de cada um corresponde a qual método?",
        "options": [
          "Amostragem Aleatória Simples",
          "Amostragem Sistemática",
          "Amostragem Estratificada"
        ],
        "correctIdx": 2,
        "feedback": "Correto! A amostragem estratificada garante que ambientes diferentes (floresta e campo) estejam proporcionalmente representados."
      },
      {
        "title": "Caso 3 — Que Dados Vamos Registrar?",
        "caption": "Na prancheta de campo: 'Espécie' (ex.: Inga edulis) é variável qualitativa nominal; 'Altura da planta (cm)' é variável quantitativa contínua.",
        "challengeQ": "Desafio da HQ (Caso 3): Como classificamos o 'número de indivíduos contados' em uma parcela de 1 m²?",
        "options": [
          "Variável qualitativa nominal",
          "Variável quantitativa discreta (resulta de contagem)",
          "Variável quantitativa contínua"
        ],
        "correctIdx": 1,
        "feedback": "Muito bem! Contagens inteiras (0, 1, 2, 3...) são variáveis quantitativas discretas, enquanto medidas como altura (cm) são contínuas."
      },
      {
        "title": "Caso 4 — Como Organizar e Mostrar os Dados?",
        "caption": "Tabelas organizam registros em linhas e colunas; gráficos de barras comparam categorias; gráficos de linhas acompanham mudanças ao longo do tempo.",
        "challengeQ": "Desafio da HQ (Caso 4): Qual representação é mais indicada para acompanhar a variação da temperatura ou crescimento de uma planta ao longo de vários meses?",
        "options": [
          "Gráfico de linhas",
          "Gráfico de setores sem legenda",
          "Apenas uma lista de nomes soltos"
        ],
        "correctIdx": 0,
        "feedback": "Isso mesmo! Gráficos de linhas evidenciam tendências e mudanças contínuas ao longo do tempo."
      },
      {
        "title": "Caso 5 — O Que Significa Ter Chance?",
        "caption": "Com resultados igualmente prováveis, P(E) = casos favoráveis ÷ casos possíveis. Probabilidade mede a chance a longo prazo, sem garantir o próximo sorteio.",
        "challengeQ": "Desafio da HQ (Caso 5): Em uma urna com 5 fichas de chances iguais (2 vermelhas e 3 azuis), qual é a probabilidade teórica P(vermelha)?",
        "options": [
          "2/5 (ou 40%)",
          "3/5 (ou 60%)",
          "1/5 (ou 20%)"
        ],
        "correctIdx": 0,
        "feedback": "Excelente! São 2 casos favoráveis (vermelhas) em 5 casos possíveis: P(vermelha) = 2/5 = 0,40 = 40%."
      }
    ]
  },
  "en": {
    "kicker": "INTERACTIVE COMIC • BIOSTATISTICS IN THE AMAZON",
    "title": "Data Watch — Volume 1: The Mystery of the Missing Sample",
    "goal": "Follow Prof. Nara and her field team in Parauapebas (Pará, Brazil) to master population, sample, bias, variable types, charts, and probability visually.",
    "pageNames": [
      "Cover",
      "Case 1: Population & Bias",
      "Case 2: Sampling",
      "Case 3: Variables",
      "Case 4: Charts",
      "Case 5: Probability"
    ],
    "pages": [
      {
        "title": "Cover — A Biostatistics Adventure in Parauapebas",
        "caption": "Forests spark great questions and discoveries! Explore each comic page and solve the interactive challenges.",
        "challengeQ": "Before moving on: in a forest field study, why do researchers rarely count every single plant across an entire reserve?",
        "options": [
          "Because a complete census over vast areas requires prohibitive time and resources; a well-designed sample estimates the whole reliably.",
          "Because statistics forbids counting more than 10 plants per day.",
          "Because all trees in a forest are identical."
        ],
        "correctIdx": 0,
        "feedback": "Spot on! When a population is vast or hard to reach, a representative sample estimates population properties accurately and efficiently."
      },
      {
        "title": "Case 1 — Target Population, Sample & Trail Bias",
        "caption": "The team grids 1 m² plots in Parauapebas. Counting only plants near the trail is convenience sampling and introduces selection bias.",
        "challengeQ": "Comic Challenge (Case 1): Why does sampling only plots near the walking trail introduce bias in Prof. Nara's study?",
        "options": [
          "Trailside vegetation experiences foot traffic and higher sunlight, failing to represent the forest interior.",
          "1 m² plots only exist next to trails.",
          "Drawing lots from a hat requires walking in a straight line."
        ],
        "correctIdx": 0,
        "feedback": "Exactly! Excluding the forest interior creates selection bias by over-representing trail-edge species."
      },
      {
        "title": "Case 2 — How Should We Choose the Sample?",
        "caption": "Three scientific methods: Simple Random (equal chance lottery), Systematic (random start + every k-th unit), and Stratified (splitting Forest and Field strata first).",
        "challengeQ": "Comic Challenge (Case 2): Dividing the area into two distinct habitats (Stratum 1: Forest; Stratum 2: Field) and drawing plots within each is which method?",
        "options": [
          "Simple Random Sampling",
          "Systematic Sampling",
          "Stratified Sampling"
        ],
        "correctIdx": 2,
        "feedback": "Correct! Stratified sampling guarantees that distinct environments (forest and field) are proportionally represented."
      },
      {
        "title": "Case 3 — What Data Shall We Record?",
        "caption": "On the field clipboard: 'Species' (e.g., Inga edulis) is a nominal qualitative variable; 'Plant height (cm)' is a continuous quantitative variable.",
        "challengeQ": "Comic Challenge (Case 3): How do we classify the 'number of individual plants counted' inside a 1 m² plot?",
        "options": [
          "Nominal qualitative variable",
          "Discrete quantitative variable (obtained by counting)",
          "Continuous quantitative variable"
        ],
        "correctIdx": 1,
        "feedback": "Well done! Integer counts (0, 1, 2, 3...) are discrete quantitative variables, whereas measurements like height (cm) are continuous."
      },
      {
        "title": "Case 4 — How to Organize and Display Data?",
        "caption": "Tables arrange records in rows and columns; bar charts compare categories; line graphs track changes over time.",
        "challengeQ": "Comic Challenge (Case 4): Which display is best suited to track temperature changes or plant growth over several months?",
        "options": [
          "Line graph",
          "Unlabeled pie chart",
          "A raw list of unsorted names"
        ],
        "correctIdx": 0,
        "feedback": "That's right! Line graphs clearly reveal trends and continuous change across time."
      },
      {
        "title": "Case 5 — What Does Chance Mean?",
        "caption": "With equally likely outcomes, P(E) = favorable outcomes ÷ possible outcomes. Probability describes long-run frequency without guaranteeing a single draw.",
        "challengeQ": "Comic Challenge (Case 5): In a pouch with 5 equally likely tokens (2 red and 3 blue), what is the theoretical probability P(red)?",
        "options": [
          "2/5 (or 40%)",
          "3/5 (or 60%)",
          "1/5 (or 20%)"
        ],
        "correctIdx": 0,
        "feedback": "Excellent! There are 2 favorable red outcomes out of 5 possible outcomes: P(red) = 2/5 = 0.40 = 40%."
      }
    ]
  },
  "es": {
    "kicker": "CÓMIC INTERACTIVO • BIOESTADÍSTICA EN LA AMAZONÍA",
    "title": "Guardia de Datos — Volumen 1: El Misterio de la Muestra Perdida",
    "goal": "Acompaña a la Profesora Nara y su equipo en Parauapebas (Pará, Brasil) para dominar población, muestra, sesgo, variables, gráficos y probabilidad.",
    "pageNames": [
      "Portada",
      "Caso 1: Población y Sesgo",
      "Caso 2: Muestreo",
      "Caso 3: Variables",
      "Caso 4: Gráficos",
      "Caso 5: Probabilidad"
    ],
    "pages": [
      {
        "title": "Portada — Una Aventura de Bioestadística en Parauapebas",
        "caption": "¡Los bosques generan grandes preguntas y descubrimientos! Explora cada página del cómic y resuelve los desafíos.",
        "challengeQ": "Antes de avanzar: en un estudio de campo forestal, ¿por qué no solemos contar absolutamente todas las plantas de toda una reserva?",
        "options": [
          "Porque un censo completo en áreas extensas requiere tiempo y recursos inviables; una muestra bien diseñada estima el total con rigor.",
          "Porque la estadística prohíbe contar más de 10 plantas por día.",
          "Porque todos los árboles de un bosque son idénticos."
        ],
        "correctIdx": 0,
        "feedback": "¡Exacto! Cuando la población es muy grande o de difícil acceso, una muestra representativa permite estimar el conjunto con precisión."
      },
      {
        "title": "Caso 1 — Población Objetivo, Muestra y Sesgo del Sendero",
        "caption": "El equipo delimita parcelas de 1 m² en Parauapebas. Contar solo plantas junto al sendero es muestreo por conveniencia y produce sesgo.",
        "challengeQ": "Desafío del Cómic (Caso 1): ¿Por qué elegir solo parcelas cercanas al sendero puede generar sesgo en el estudio?",
        "options": [
          "Porque la vegetación junto al sendero recibe pisoteo y más luz solar, sin representar el interior del bosque.",
          "Porque las parcelas de 1 m² solo existen junto a los senderos.",
          "Porque sortear papeles exige caminar en línea recta."
        ],
        "correctIdx": 0,
        "feedback": "¡Perfecto! Excluir el interior del bosque crea sesgo de selección al sobrerrepresentar especies del borde."
      },
      {
        "title": "Caso 2 — ¿Cómo Elegir la Muestra?",
        "caption": "Tres métodos científicos: Aleatorio Simple (sorteo general), Sistemático (inicio aleatorio + cada k-ésima parcela) y Estratificado (división en Bosque y Campo).",
        "challengeQ": "Desafío del Cómic (Caso 2): Dividir el área en dos grupos distintos (Estrato 1: Bosque; Estrato 2: Campo) y sortear dentro de cada uno corresponde a:",
        "options": [
          "Muestreo Aleatorio Simple",
          "Muestreo Sistemático",
          "Muestreo Estratificado"
        ],
        "correctIdx": 2,
        "feedback": "¡Correcto! El muestreo estratificado asegura la presencia proporcional de ambientes distintos (bosque y campo)."
      },
      {
        "title": "Caso 3 — ¿Qué Datos Vamos a Registrar?",
        "caption": "En la libreta de campo: 'Especie' (ej.: Inga edulis) es variable cualitativa nominal; 'Altura de la planta (cm)' es cuantitativa continua.",
        "challengeQ": "Desafío del Cómic (Caso 3): ¿Cómo clasificamos el 'número de individuos contados' en una parcela de 1 m²?",
        "options": [
          "Variable cualitativa nominal",
          "Variable cuantitativa discreta (resulta de conteo)",
          "Variable cuantitativa continua"
        ],
        "correctIdx": 1,
        "feedback": "¡Muy bien! Los conteos enteros (0, 1, 2, 3...) son variables cuantitativas discretas, mientras que medidas como la altura son continuas."
      },
      {
        "title": "Caso 4 — ¿Cómo Organizar y Mostrar los Datos?",
        "caption": "Las tablas ordenan registros en filas y columnas; los gráficos de barras comparan categorías; los de líneas siguen cambios en el tiempo.",
        "challengeQ": "Desafío del Cómic (Caso 4): ¿Qué representación es más adecuada para seguir cambios de temperatura o crecimiento a lo largo de varios meses?",
        "options": [
          "Gráfico de líneas",
          "Gráfico circular sin leyenda",
          "Una lista desordenada de nombres"
        ],
        "correctIdx": 0,
        "feedback": "¡Así es! Los gráficos de líneas muestran con claridad tendencias y evolución temporal."
      },
      {
        "title": "Caso 5 — ¿Qué Significa Tener Probabilidad?",
        "caption": "Con resultados equiprobables, P(E) = casos favorables ÷ casos posibles. La probabilidad mide la frecuencia a largo plazo sin garantizar un sorteo aislado.",
        "challengeQ": "Desafío del Cómic (Caso 5): Con 5 fichas de igual probabilidad (2 rojas y 3 azules), ¿cuál es P(roja)?",
        "options": [
          "2/5 (o 40%)",
          "3/5 (o 60%)",
          "1/5 (o 20%)"
        ],
        "correctIdx": 0,
        "feedback": "¡Excelente! Hay 2 casos favorables (rojas) de 5 posibles: P(roja) = 2/5 = 0.40 = 40%."
      }
    ]
  }
};
function getHqSvg(pageIdx, lang) {
  const L = {
    pt: {
      banner: "PLANTÃO DOS DADOS — VOL. 1: O MISTÉRIO DA AMOSTRA SUMIDA",
      p0_sub: "UMA AVENTURA DE BIOESTATÍSTICA • PARAUAPEBAS (PA)",
      p0_tags: "POPULAÇÃO • AMOSTRA • DADOS • VIÉS",
      p1_b1: "Queremos conhecer as plantas de um trecho de vegetação em Parauapebas!",
      p1_b2: "E se contarmos só as plantas perto da trilha? É mais rápido!",
      p1_b3: "Cuidado! Só perto da trilha é conveniência e gera VIÉS.",
      p1_box: "População-alvo: todas as parcelas de 1 m² da área delimitada.",
      p2_t1: "1. ALEATÓRIA SIMPLES", p2_d1: "Sorteamos n parcelas entre N; todas têm a mesma chance.",
      p2_t2: "2. SISTEMÁTICA", p2_d2: "Sorteamos o início e pegamos cada k-ésima parcela.",
      p2_t3: "3. ESTRATIFICADA", p2_d3: "Dividimos em Floresta e Campo e sorteamos em cada estrato.",
      p3_b1: "Espécie (Inga edulis): variável qualitativa nominal.",
      p3_b2: "Altura (cm): quantitativa contínua. Contagem: discreta!",
      p4_b1: "TABELA: organiza registros em linhas e colunas.",
      p4_b2: "BARRAS: compara categorias | LINHAS: mudanças no tempo.",
      p5_b1: "2 fichas vermelhas e 3 azuis (5 no total): P(vermelha) = 2/5 = 40%!",
      p5_b2: "Probabilidade mede a chance a longo prazo, sem garantir um sorteio isolado."
    },
    en: {
      banner: "DATA WATCH — VOL. 1: THE MYSTERY OF THE MISSING SAMPLE",
      p0_sub: "A BIOSTATISTICS ADVENTURE • PARAUAPEBAS (PARÁ, BRAZIL)",
      p0_tags: "POPULATION • SAMPLE • DATA • BIAS",
      p1_b1: "We want to study the plants in a forest plot in Parauapebas!",
      p1_b2: "What if we only count plants right next to the trail? It's faster!",
      p1_b3: "Watch out! Trail-only is convenience sampling and creates BIAS.",
      p1_box: "Target population: all 1 m² grid squares inside the study area.",
      p2_t1: "1. SIMPLE RANDOM", p2_d1: "Draw n plots out of N; every subset has equal chance.",
      p2_t2: "2. SYSTEMATIC", p2_d2: "Pick a random start and select every k-th plot.",
      p2_t3: "3. STRATIFIED", p2_d3: "Split into Forest & Field strata and sample within each.",
      p3_b1: "Species (Inga edulis): nominal qualitative variable.",
      p3_b2: "Height (cm): continuous quantitative. Count: discrete!",
      p4_b1: "TABLE: organizes field records in rows and columns.",
      p4_b2: "BARS: compare categories | LINES: track change over time.",
      p5_b1: "2 red and 3 blue tokens (5 total): P(red) = 2/5 = 40%!",
      p5_b2: "Probability describes long-run chance, not a single draw guarantee."
    },
    es: {
      banner: "GUARDIA DE DATOS — VOL. 1: EL MISTERIO DE LA MUESTRA PERDIDA",
      p0_sub: "UNA AVENTURA DE BIOESTADÍSTICA • PARAUAPEBAS (PARÁ, BRASIL)",
      p0_tags: "POBLACIÓN • MUESTRA • DATOS • SESGO",
      p1_b1: "¡Queremos conocer las plantas de un área de vegetación en Parauapebas!",
      p1_b2: "¿Y si contamos solo las plantas junto al sendero? ¡Es más rápido!",
      p1_b3: "¡Cuidado! Solo junto al sendero es conveniencia y genera SESGO.",
      p1_box: "Población objetivo: todas las parcelas de 1 m² del área delimitada.",
      p2_t1: "1. ALEATORIA SIMPLE", p2_d1: "Sorteamos n parcelas entre N con igual probabilidad.",
      p2_t2: "2. SISTEMÁTICA", p2_d2: "Sorteamos el inicio y tomamos cada k-ésima parcela.",
      p2_t3: "3. ESTRATIFICADA", p2_d3: "Dividimos en Bosque y Campo y sorteamos en cada estrato.",
      p3_b1: "Especie (Inga edulis): variable cualitativa nominal.",
      p3_b2: "Altura (cm): cuantitativa continua. Conteo: discreta.",
      p4_b1: "TABLA: organiza registros en filas y columnas.",
      p4_b2: "BARRAS: compara categorías | LÍNEAS: cambios en el tiempo.",
      p5_b1: "2 fichas rojas y 3 azules (5 en total): P(roja) = 2/5 = 40%.",
      p5_b2: "La probabilidad mide la frecuencia a largo plazo, no un sorteo aislado."
    }
  }[lang];

  if (pageIdx === 0) {
    return `<svg viewBox="0 0 800 340" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#bae6fd"/></linearGradient>
        <linearGradient id="forest" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#15803d"/><stop offset="100%" stop-color="#064e3b"/></linearGradient>
      </defs>
      <rect width="800" height="340" fill="url(#sky)"/>
      <polygon points="0,210 140,120 290,195 450,110 620,185 800,125 800,340 0,340" fill="#1e3a8a" opacity="0.45"/>
      <rect y="195" width="800" height="145" fill="url(#forest)"/>
      <rect x="35" y="22" width="730" height="58" rx="10" fill="#dc2626" stroke="#1e293b" stroke-width="4"/>
      <text x="400" y="58" text-anchor="middle" fill="#fef08a" font-family="Inter, sans-serif" font-weight="900" font-size="23">${L.banner}</text>
      <rect x="130" y="92" width="540" height="34" rx="6" fill="#fef3c7" stroke="#1e293b" stroke-width="2.5"/>
      <text x="400" y="114" text-anchor="middle" fill="#78350f" font-family="Inter, sans-serif" font-weight="800" font-size="14">${L.p0_sub}</text>
      <!-- Grid Plot Illustration -->
      <g transform="translate(260, 155)">
        <rect width="280" height="120" fill="#166534" stroke="#ffffff" stroke-width="3"/>
        <line x1="70" y1="0" x2="70" y2="120" stroke="#fff" stroke-width="2"/>
        <line x1="140" y1="0" x2="140" y2="120" stroke="#fff" stroke-width="2"/>
        <line x1="210" y1="0" x2="210" y2="120" stroke="#fff" stroke-width="2"/>
        <line x1="0" y1="40" x2="280" y2="40" stroke="#fff" stroke-width="2"/>
        <line x1="0" y1="80" x2="280" y2="80" stroke="#fff" stroke-width="2"/>
        <rect x="72" y="2" width="66" height="36" fill="#ef4444" opacity="0.85"/>
        <rect x="212" y="42" width="66" height="36" fill="#ef4444" opacity="0.85"/>
        <rect x="2" y="82" width="66" height="36" fill="#ef4444" opacity="0.85"/>
      </g>
      <rect x="175" y="292" width="450" height="34" rx="17" fill="#0f172a"/>
      <text x="400" y="314" text-anchor="middle" fill="#38bdf8" font-family="Fira Code, monospace" font-weight="700" font-size="14">${L.p0_tags}</text>
    </svg>`;
  }

  if (pageIdx === 1) {
    return `<svg viewBox="0 0 800 320" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="320" fill="#ecfdf5"/>
      <!-- Panel 1 -->
      <rect x="15" y="15" width="375" height="290" rx="8" fill="#d1fae5" stroke="#1e293b" stroke-width="3"/>
      <circle cx="75" cy="115" r="32" fill="#92400e" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="75" cy="118" r="22" fill="#f59e0b"/>
      <rect x="120" y="30" width="255" height="68" rx="12" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
      <text x="132" y="56" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#0f172a">${L.p1_b1.slice(0,36)}</text>
      <text x="132" y="76" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#0f172a">${L.p1_b1.slice(36)}</text>
      <rect x="40" y="175" width="320" height="110" rx="6" fill="#065f46" stroke="#fff" stroke-width="2"/>
      <text x="200" y="235" text-anchor="middle" fill="#fef08a" font-family="Inter,sans-serif" font-size="13" font-weight="800">${L.p1_box}</text>
      <!-- Panel 2 -->
      <rect x="410" y="15" width="375" height="290" rx="8" fill="#fef3c7" stroke="#1e293b" stroke-width="3"/>
      <rect x="428" y="30" width="340" height="64" rx="12" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
      <text x="440" y="56" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#1e293b">${L.p1_b2.slice(0,38)}</text>
      <text x="440" y="76" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#1e293b">${L.p1_b2.slice(38)}</text>
      <rect x="428" y="115" width="340" height="72" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>
      <text x="440" y="144" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#991b1b">${L.p1_b3.slice(0,38)}</text>
      <text x="440" y="166" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#991b1b">${L.p1_b3.slice(38)}</text>
      <path d="M 430 275 Q 590 220 765 265" stroke="#92400e" stroke-width="18" fill="none" stroke-linecap="round"/>
      <text x="598" y="254" text-anchor="middle" fill="#fff" font-family="Fira Code,monospace" font-size="12" font-weight="700">TRILHA / TRAIL</text>
    </svg>`;
  }

  if (pageIdx === 2) {
    return `<svg viewBox="0 0 800 310" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="310" fill="#f8fafc"/>
      <!-- 3 Strategy Panels -->
      <g transform="translate(15,18)">
        <rect width="246" height="274" rx="8" fill="#eff6ff" stroke="#1e293b" stroke-width="3"/>
        <rect x="12" y="12" width="222" height="30" rx="5" fill="#1d4ed8"/>
        <text x="123" y="32" text-anchor="middle" fill="#fff" font-family="Inter,sans-serif" font-weight="800" font-size="13">${L.p2_t1}</text>
        <text x="18" y="65" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#1e293b">${L.p2_d1.slice(0,32)}</text>
        <text x="18" y="83" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#1e293b">${L.p2_d1.slice(32)}</text>
        <g transform="translate(33,105)">
          <rect width="180" height="140" fill="#15803d" stroke="#1e293b" stroke-width="2"/>
          <rect x="15" y="15" width="35" height="35" fill="#ef4444"/><rect x="120" y="45" width="35" height="35" fill="#ef4444"/><rect x="55" y="95" width="35" height="35" fill="#ef4444"/>
        </g>
      </g>
      <g transform="translate(277,18)">
        <rect width="246" height="274" rx="8" fill="#fefce8" stroke="#1e293b" stroke-width="3"/>
        <rect x="12" y="12" width="222" height="30" rx="5" fill="#d97706"/>
        <text x="123" y="32" text-anchor="middle" fill="#fff" font-family="Inter,sans-serif" font-weight="800" font-size="13">${L.p2_t2}</text>
        <text x="18" y="65" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#1e293b">${L.p2_d2.slice(0,32)}</text>
        <text x="18" y="83" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#1e293b">${L.p2_d2.slice(32)}</text>
        <g transform="translate(33,105)">
          <rect width="180" height="140" fill="#15803d" stroke="#1e293b" stroke-width="2"/>
          <rect x="10" y="52" width="32" height="32" fill="#ef4444"/><rect x="52" y="52" width="32" height="32" fill="#ef4444"/><rect x="94" y="52" width="32" height="32" fill="#ef4444"/><rect x="136" y="52" width="32" height="32" fill="#ef4444"/>
        </g>
      </g>
      <g transform="translate(539,18)">
        <rect width="246" height="274" rx="8" fill="#f0fdf4" stroke="#1e293b" stroke-width="3"/>
        <rect x="12" y="12" width="222" height="30" rx="5" fill="#059669"/>
        <text x="123" y="32" text-anchor="middle" fill="#fff" font-family="Inter,sans-serif" font-weight="800" font-size="13">${L.p2_t3}</text>
        <text x="18" y="65" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#1e293b">${L.p2_d3.slice(0,32)}</text>
        <text x="18" y="83" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#1e293b">${L.p2_d3.slice(32)}</text>
        <g transform="translate(33,105)">
          <rect width="88" height="140" fill="#065f46" stroke="#1e293b" stroke-width="2"/>
          <rect x="92" y="0" width="88" height="140" fill="#ca8a04" stroke="#1e293b" stroke-width="2"/>
          <rect x="20" y="25" width="32" height="32" fill="#ef4444"/><rect x="120" y="85" width="32" height="32" fill="#ef4444"/>
        </g>
      </g>
    </svg>`;
  }

  if (pageIdx === 3) {
    return `<svg viewBox="0 0 800 290" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="290" fill="#f0fdf4"/>
      <rect x="20" y="20" width="365" height="250" rx="10" fill="#fff" stroke="#1e293b" stroke-width="3"/>
      <rect x="40" y="38" width="325" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="54" y="67" font-family="Inter,sans-serif" font-weight="800" font-size="13" fill="#0369a1">${L.p3_b1}</text>
      <rect x="95" y="105" width="215" height="145" rx="6" fill="#fefce8" stroke="#1e293b" stroke-width="2"/>
      <text x="202" y="135" text-anchor="middle" font-family="Fira Code,monospace" font-weight="700" font-size="15" fill="#15803d">Inga edulis</text>
      <ellipse cx="202" cy="190" rx="55" ry="22" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
      <rect x="415" y="20" width="365" height="250" rx="10" fill="#fff" stroke="#1e293b" stroke-width="3"/>
      <rect x="435" y="38" width="325" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="448" y="67" font-family="Inter,sans-serif" font-weight="800" font-size="13" fill="#92400e">${L.p3_b2}</text>
      <rect x="575" y="105" width="36" height="145" fill="#facc15" stroke="#1e293b" stroke-width="2"/>
      <text x="593" y="185" text-anchor="middle" font-family="Fira Code,monospace" font-weight="800" font-size="14" fill="#1e293b">42.5 cm</text>
    </svg>`;
  }

  if (pageIdx === 4) {
    return `<svg viewBox="0 0 800 290" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="290" fill="#eff6ff"/>
      <rect x="20" y="20" width="365" height="250" rx="10" fill="#fff" stroke="#1e293b" stroke-width="3"/>
      <text x="202" y="54" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="13" fill="#1e3a8a">${L.p4_b1}</text>
      <g transform="translate(55,75)">
        <rect width="295" height="165" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <rect width="295" height="36" fill="#1e293b"/>
        <line x1="150" y1="0" x2="150" y2="165" stroke="#94a3b8" stroke-width="2"/>
        <line x1="0" y1="80" x2="295" y2="80" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="0" y1="122" x2="295" y2="122" stroke="#cbd5e1" stroke-width="2"/>
      </g>
      <rect x="415" y="20" width="365" height="250" rx="10" fill="#fff" stroke="#1e293b" stroke-width="3"/>
      <text x="597" y="54" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="12.5" fill="#991b1b">${L.p4_b2}</text>
      <g transform="translate(450,90)">
        <rect x="10" y="80" width="26" height="65" fill="#0284c7"/>
        <rect x="46" y="40" width="26" height="105" fill="#dc2626"/>
        <rect x="82" y="60" width="26" height="85" fill="#eab308"/>
        <polyline points="150,120 190,85 230,98 275,35" fill="none" stroke="#16a34a" stroke-width="4"/>
        <circle cx="150" cy="120" r="5" fill="#16a34a"/><circle cx="190" cy="85" r="5" fill="#16a34a"/><circle cx="230" cy="98" r="5" fill="#16a34a"/><circle cx="275" cy="35" r="5" fill="#16a34a"/>
      </g>
    </svg>`;
  }

  return `<svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="280" fill="#fefce8"/>
    <rect x="25" y="20" width="750" height="240" rx="12" fill="#fff" stroke="#1e293b" stroke-width="3"/>
    <text x="400" y="60" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="16" fill="#b91c1c">${L.p5_b1}</text>
    <g transform="translate(215,90)">
      <circle cx="40" cy="40" r="32" fill="#ef4444" stroke="#1e293b" stroke-width="3"/>
      <circle cx="120" cy="40" r="32" fill="#ef4444" stroke="#1e293b" stroke-width="3"/>
      <circle cx="200" cy="40" r="32" fill="#3b82f6" stroke="#1e293b" stroke-width="3"/>
      <circle cx="280" cy="40" r="32" fill="#3b82f6" stroke="#1e293b" stroke-width="3"/>
      <circle cx="360" cy="40" r="32" fill="#3b82f6" stroke="#1e293b" stroke-width="3"/>
    </g>
    <rect x="85" y="185" width="630" height="46" rx="8" fill="#eff6ff" stroke="#005596" stroke-width="2"/>
    <text x="400" y="213" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="13.5" fill="#0f172a">${L.p5_b2}</text>
  </svg>`;
}

