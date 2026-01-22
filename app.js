const modeButtons = document.querySelectorAll('.mode-btn');
const tabButtons = document.querySelectorAll('.tab');
const tabPanels = document.querySelectorAll('.tab-panel');
const levelGrid = document.getElementById('levelGrid');
const flashcard = document.getElementById('flashcard');
const cardQuestion = document.getElementById('cardQuestion');
const cardAnswer = document.getElementById('cardAnswer');
const challengePrompt = document.getElementById('challengePrompt');
const completeChallenge = document.getElementById('completeChallenge');
const progressFill = document.getElementById('progressFill');
const questionInput = document.getElementById('questionInput');
const askButton = document.getElementById('askButton');
const qaResponse = document.getElementById('qaResponse');
const lessonTitle = document.getElementById('lessonTitle');
const lessonSubtitle = document.getElementById('lessonSubtitle');
const lessonLevel = document.getElementById('lessonLevel');
const lessonExplanation = document.getElementById('lessonExplanation');
const lessonExample = document.getElementById('lessonExample');
const lessonTip = document.getElementById('lessonTip');
const prevLesson = document.getElementById('prevLesson');
const nextLesson = document.getElementById('nextLesson');
const formulaName = document.getElementById('formulaName');
const formulaSummary = document.getElementById('formulaSummary');
const formulaLevel = document.getElementById('formulaLevel');
const formulaSyntax = document.getElementById('formulaSyntax');
const formulaExplanation = document.getElementById('formulaExplanation');
const formulaExample = document.getElementById('formulaExample');
const exerciseList = document.getElementById('exerciseList');

const dataByMode = {
  dax: {
    title: 'DAX',
    lessons: [
      {
        title: 'Lição 1: Soma básica',
        level: 'Iniciante',
        subtitle: 'Somar valores é o primeiro passo da análise.',
        explanation:
          'Use SUM para somar uma coluna inteira. É o equivalente ao SOMA do Excel, mas sempre no contexto do filtro atual.',
        example: 'Total Vendas = SUM(Vendas[Valor])',
        tip: 'Comece pelo total geral, depois refine com filtros.',
      },
      {
        title: 'Lição 2: Contexto de filtro',
        level: 'Iniciante',
        subtitle: 'O filtro muda o resultado automaticamente.',
        explanation:
          'Se você filtra por mês, região ou produto, a medida se adapta. Isso é o contexto de filtro do DAX.',
        example: 'Total Vendas = SUM(Vendas[Valor]) // muda com o filtro',
        tip: 'Teste sua medida em um visual com segmentações.',
      },
      {
        title: 'Lição 3: CALCULATE',
        level: 'Intermediário',
        subtitle: 'Controle o filtro com precisão.',
        explanation:
          'CALCULATE altera o contexto de filtro para calcular um novo resultado. É a função mais poderosa do DAX.',
        example:
          'Total Categoria A = CALCULATE([Total Vendas], Vendas[Categoria] = "A")',
        tip: 'Use CALCULATE para criar comparações e metas.',
      },
      {
        title: 'Lição 4: Iteradores',
        level: 'Intermediário',
        subtitle: 'Faça cálculos linha a linha.',
        explanation:
          'SUMX e outras funções com X avaliam uma expressão para cada linha e depois somam o resultado.',
        example: 'Receita = SUMX(Vendas, Vendas[Quantidade] * Vendas[Preço])',
        tip: 'Iteradores são ótimos para cálculos de margem.',
      },
      {
        title: 'Lição 5: Inteligência de tempo',
        level: 'Avançado',
        subtitle: 'Compare períodos com facilidade.',
        explanation:
          'Funções como TOTALYTD e SAMEPERIODLASTYEAR ajudam a criar análises de tempo com uma tabela calendário.',
        example: 'Total Ano = TOTALYTD([Total Vendas], Calendario[Data])',
        tip: 'Marque a tabela calendário como tabela de datas.',
      },
    ],
    levels: {
      Iniciante: [
        'SUM',
        'AVERAGE',
        'COUNT',
        'COUNTROWS',
        'DISTINCTCOUNT',
        'MIN',
        'MAX',
        'DIVIDE',
        'IF',
        'SWITCH',
        'AND',
        'OR',
        'NOT',
        'COALESCE',
        'CONCATENATE',
        'FORMAT',
        'LEFT',
        'RIGHT',
        'MID',
        'LEN',
        'TRIM',
        'UPPER',
        'LOWER',
        'DATE',
        'TODAY',
        'NOW',
        'YEAR',
        'MONTH',
        'DAY',
        'WEEKNUM',
        'EOMONTH',
        'RELATED',
        'RELATEDTABLE',
        'LOOKUPVALUE',
        'ISBLANK',
        'BLANK',
        'VALUE',
        'CALCULATE',
        'FILTER',
        'ALL',
        'ALLEXCEPT',
        'ALLSELECTED',
        'KEEPFILTERS',
      ],
      Intermediário: [
        'SUMX',
        'AVERAGEX',
        'MINX',
        'MAXX',
        'COUNTX',
        'DISTINCTCOUNTNOBLANK',
        'RANKX',
        'TOPN',
        'GENERATE',
        'GENERATESERIES',
        'ADDCOLUMNS',
        'SELECTCOLUMNS',
        'SUMMARIZE',
        'SUMMARIZECOLUMNS',
        'GROUPBY',
        'VALUES',
        'CROSSJOIN',
        'NATURALINNERJOIN',
        'NATURALLEFTOUTERJOIN',
        'TREATAS',
        'REMOVEFILTERS',
        'ISFILTERED',
        'HASONEVALUE',
        'HASONEFILTER',
        'ISINSCOPE',
        'SELECTEDVALUE',
        'USERELATIONSHIP',
        'CROSSFILTER',
        'PATH',
        'PATHITEM',
        'PATHITEMREVERSE',
        'PATHLENGTH',
        'CONTAINS',
        'CONTAINSSTRING',
        'CONTAINSSTRINGEXACT',
        'SEARCH',
        'REPLACE',
        'SUBSTITUTE',
        'DATEDIFF',
        'DATEADD',
        'DATESINPERIOD',
        'DATESBETWEEN',
        'ENDOFMONTH',
        'ENDOFYEAR',
        'STARTOFMONTH',
        'STARTOFYEAR',
        'SAMEPERIODLASTYEAR',
        'PARALLELPERIOD',
        'TOTALMTD',
        'TOTALQTD',
        'TOTALYTD',
        'OPENINGBALANCEMONTH',
        'CLOSINGBALANCEMONTH',
        'OPENINGBALANCEYEAR',
        'CLOSINGBALANCEYEAR',
        'ROLLING',
      ],
      Avançado: [
        'CALCULATETABLE',
        'FILTERS',
        'KEEPFILTERS + SUMX',
        'VAR + RETURN',
        'EARLIER',
        'EARLIEST',
        'SUMX + RELATED',
        'RANKX + ALLSELECTED',
        'TOPN + SUMMARIZECOLUMNS',
        'CROSSJOIN + TREATAS',
        'UNION',
        'INTERSECT',
        'EXCEPT',
        'DATATABLE',
        'ROW',
        'INDEX',
        'OFFSET',
        'WINDOW',
        'ORDERBY',
        'PARTITIONBY',
        'MATCHBY',
        'SUBSTITUTEWITHINDEX',
        'PERCENTILE.INC',
        'PERCENTILE.EXC',
        'MEDIANX',
        'GEOMEAN',
        'STDEV.P',
        'STDEV.S',
        'VAR.P',
        'VAR.S',
        'NORM.DIST',
        'NORM.INV',
        'T.DIST',
        'T.TEST',
        'FINV',
        'XIRR',
        'XNPV',
        'IRR',
        'NPV',
        'DAX Studio: Performance Analyzer (boas práticas)',
        'Modelo estrela + tabelas de calendário',
      ],
    },
    flashcards: [
      {
        q: 'Como somar os valores de itens vendidos?',
        a: 'Total Itens = SUM(Vendas[Quantidade])',
      },
      {
        q: 'Como calcular média de preço?',
        a: 'Preço Médio = AVERAGE(Vendas[Preco])',
      },
      {
        q: 'Como calcular total respeitando filtro de categoria?',
        a: 'Total Categoria = CALCULATE(SUM(Vendas[Valor]), Vendas[Categoria] = "A")',
      },
    ],
    challenge:
      'Crie uma medida que calcule o total do mês atual usando TOTALMTD e uma tabela calendário.',
  },
  powerquery: {
    title: 'Power Query',
    lessons: [
      {
        title: 'Lição 1: Carregar e limpar',
        level: 'Iniciante',
        subtitle: 'Comece com dados organizados.',
        explanation:
          'Power Query transforma dados antes de chegar ao modelo. Use Table.SelectRows e Table.TransformColumnTypes para limpar.',
        example: 'Table.TransformColumnTypes(Fonte, {{"Data", type date}})',
        tip: 'Renomeie etapas para deixar claro o que está acontecendo.',
      },
      {
        title: 'Lição 2: Filtrar e reduzir',
        level: 'Iniciante',
        subtitle: 'Menos dados, mais performance.',
        explanation:
          'Filtrar linhas e remover colunas desnecessárias melhora desempenho e deixa a base mais leve.',
        example: 'Table.SelectRows(Fonte, each [Status] = "Ativo")',
        tip: 'Faça filtros cedo na consulta.',
      },
      {
        title: 'Lição 3: Mesclar tabelas',
        level: 'Intermediário',
        subtitle: 'Combine informações de fontes diferentes.',
        explanation:
          'Use Table.Join para trazer colunas de outra tabela com base em uma chave comum.',
        example:
          'Table.Join(Vendas, "ClienteId", Clientes, "ClienteId", JoinKind.LeftOuter)',
        tip: 'Confirme se a chave está com o mesmo tipo nas duas tabelas.',
      },
      {
        title: 'Lição 4: Agrupar',
        level: 'Intermediário',
        subtitle: 'Resuma dados no pré-processamento.',
        explanation:
          'Table.Group permite criar agregações antes do modelo, útil para bases grandes.',
        example:
          'Table.Group(Vendas, {"Regiao"}, {{"Total", each List.Sum([Valor]), type number}})',
        tip: 'Agrupar cedo pode acelerar o modelo.',
      },
      {
        title: 'Lição 5: Automatizar',
        level: 'Avançado',
        subtitle: 'Transformações dinâmicas com listas.',
        explanation:
          'Funções como List.Generate e List.Transform ajudam a criar colunas e tabelas dinâmicas.',
        example: 'List.Transform({1..12}, each Date.AddMonths(#date(2024,1,1), _-1))',
        tip: 'Liste o resultado para checar antes de virar tabela.',
      },
    ],
    levels: {
      Iniciante: [
        'Table.SelectRows',
        'Table.SelectColumns',
        'Table.AddColumn',
        'Table.RemoveColumns',
        'Table.RenameColumns',
        'Table.TransformColumnTypes',
        'Table.ReplaceValue',
        'Table.Distinct',
        'Table.Sort',
        'Table.Group',
        'List.Sum',
        'List.Average',
        'List.Min',
        'List.Max',
        'Text.Trim',
        'Text.Upper',
        'Text.Lower',
        'Text.Split',
        'Text.Combine',
        'Date.From',
        'Date.Year',
        'Date.Month',
        'Date.Day',
        'Number.Round',
        'Number.Abs',
        'Value.ReplaceType',
        'Excel.CurrentWorkbook',
        'Csv.Document',
      ],
      Intermediário: [
        'Table.Join',
        'Table.NestedJoin',
        'Table.ExpandTableColumn',
        'Table.AddIndexColumn',
        'Table.Buffer',
        'Table.PromoteHeaders',
        'Table.DemoteHeaders',
        'Table.Combine',
        'Table.Unpivot',
        'Table.Pivot',
        'Table.FillDown',
        'Table.FillUp',
        'Table.Profile',
        'Table.Schema',
        'Table.ColumnNames',
        'Table.RowCount',
        'Table.FromList',
        'Record.Field',
        'Record.ToTable',
        'List.Generate',
        'List.Transform',
        'List.RemoveNulls',
        'Text.Replace',
        'Text.Select',
        'Text.Remove',
        'Date.AddDays',
        'Date.AddMonths',
        'Date.AddYears',
        'Date.EndOfMonth',
        'Duration.Days',
      ],
      Avançado: [
        'Table.FuzzyJoin',
        'Table.FuzzyGroup',
        'Table.ReplaceErrorValues',
        'Table.TransformColumns',
        'Table.TransformRows',
        'Table.Partition',
        'Table.SplitColumn',
        'Table.ToList',
        'Table.View',
        'Table.AddKey',
        'Table.RemoveDuplicates',
        'Table.RemoveMatchingRows',
        'Table.ReorderColumns',
        'Table.Repeat',
        'Table.AlternateRows',
        'Table.Transpose',
        'Table.CombineColumns',
        'List.Accumulate',
        'List.Buffer',
        'List.Zip',
        'List.PositionOf',
        'List.Last',
        'Binary.Buffer',
        'Binary.Combine',
        'Binary.Decompress',
        'Expression.Evaluate',
        'Lines.FromBinary',
        'Json.Document',
        'OData.Feed',
        'Web.Contents',
      ],
    },
    flashcards: [
      {
        q: 'Como filtrar linhas onde Status = "Ativo"?',
        a: 'Table.SelectRows(Fonte, each [Status] = "Ativo")',
      },
      {
        q: 'Como trocar tipo de coluna para data?',
        a: 'Table.TransformColumnTypes(Fonte, {{"Data", type date}})',
      },
      {
        q: 'Como agrupar por cliente e somar vendas?',
        a: 'Table.Group(Fonte, {"Cliente"}, {{"Total", each List.Sum([Valor]), type number}})',
      },
    ],
    challenge:
      'Monte uma consulta que carregue CSV, promova cabeçalhos e remova colunas vazias.',
  },
  logica: {
    title: 'Lógica de Dados',
    lessons: [
      {
        title: 'Lição 1: Modelo estrela',
        level: 'Iniciante',
        subtitle: 'Organize fatos e dimensões.',
        explanation:
          'O modelo estrela separa fatos (vendas) de dimensões (produto, cliente). Isso facilita filtros e desempenho.',
        example: 'Fato Vendas + Dim Produto + Dim Cliente + Dim Data',
        tip: 'Prefira relacionamentos 1:* sempre que possível.',
      },
      {
        title: 'Lição 2: Hierarquia de processamento',
        level: 'Iniciante',
        subtitle: 'Entenda a ordem do fluxo.',
        explanation:
          'A sequência é: Power Query transforma, o modelo relaciona, DAX calcula, visual mostra.',
        example: 'ETL → Modelo → Medidas → Visual',
        tip: 'Problemas de dados geralmente começam na etapa de ETL.',
      },
      {
        title: 'Lição 3: Contexto e granularidade',
        level: 'Intermediário',
        subtitle: 'O detalhe certo evita erros.',
        explanation:
          'Granularidade é o nível de detalhe. Misturar níveis gera totais errados.',
        example: 'Vendas por dia vs Vendas por mês',
        tip: 'Defina a granularidade da tabela fato.',
      },
      {
        title: 'Lição 4: Governança',
        level: 'Avançado',
        subtitle: 'Padronize e documente.',
        explanation:
          'Crie documentação, dicionário de dados e versionamento de métricas para confiabilidade.',
        example: 'Tabela de medidas + descrição + responsável',
        tip: 'Documente tudo que vira KPI.',
      },
      {
        title: 'Lição 5: Performance',
        level: 'Avançado',
        subtitle: 'Modelos rápidos encantam.',
        explanation:
          'Reduzir cardinalidade e usar agregações melhora a performance do relatório.',
        example: 'Tabela agregada de vendas por mês',
        tip: 'Use DAX Studio para identificar gargalos.',
      },
    ],
    levels: {
      Iniciante: [
        'Entender diferença entre medidas e colunas calculadas',
        'Modelo estrela (fato + dimensões)',
        'Chaves primárias e estrangeiras',
        'Relacionamentos 1:* e *:*',
        'Ordem de execução no Power BI: Power Query → Modelo → DAX → Visual',
        'Boas práticas de nomenclatura',
        'Padronização de datas e moedas',
        'Documentar medidas com comentários',
      ],
      Intermediário: [
        'Contexto de linha vs contexto de filtro',
        'Hierarquia de filtros (visual, página, relatório)',
        'Granularidade e normalização',
        'Calendário marcado como tabela de datas',
        'Segurança em nível de linha (RLS)',
        'Performance: reduzir cardinalidade',
        'Separar medidas em tabela dedicada',
        'Versionamento de métricas',
      ],
      Avançado: [
        'Analisar dependências entre tabelas',
        'Uso de tabelas agregadas',
        'Incremental refresh',
        'Documentar lineage e dicionário de dados',
        'Governança: camadas Bronze/Prata/Ouro',
        'Tratamento de dados com Power Query + DAX',
        'Diagnóstico de performance com DAX Studio',
        'Padrões de modelagem (Star Schema, Snowflake)',
      ],
    },
    flashcards: [
      {
        q: 'O que vem primeiro: Power Query ou DAX?',
        a: 'Primeiro Power Query para transformar dados, depois o modelo e por fim DAX.',
      },
      {
        q: 'Qual a vantagem do modelo estrela?',
        a: 'Simplifica relacionamentos, melhora performance e facilita análises.',
      },
      {
        q: 'Por que reduzir cardinalidade?',
        a: 'Melhora performance e reduz tamanho do modelo.',
      },
    ],
    challenge:
      'Desenhe um modelo estrela para vendas com dimensões de Produto, Cliente e Data.',
  },
};

const qaTemplates = [
  {
    keywords: ['somar', 'total', 'soma', 'somar itens'],
    response: `Sugestão DAX:\nTotal = SUM(Tabela[Coluna])\n\nSe precisar por categoria:\nTotal Categoria = CALCULATE(SUM(Tabela[Coluna]), Tabela[Categoria] = "X")`,
  },
  {
    keywords: ['media', 'média'],
    response: 'Sugestão DAX:\nMedia = AVERAGE(Tabela[Coluna])',
  },
  {
    keywords: ['contar', 'quantidade', 'qtde'],
    response: 'Sugestão DAX:\nQuantidade = COUNTROWS(Tabela)',
  },
  {
    keywords: ['filtro', 'filtrar'],
    response: 'Sugestão Power Query:\nTable.SelectRows(Fonte, each [Coluna] = "Valor")',
  },
  {
    keywords: ['juntar', 'mesclar', 'relacionar'],
    response: 'Sugestão Power Query:\nTable.Join(Fonte1, "Chave", Fonte2, "Chave", JoinKind.LeftOuter)',
  },
  {
    keywords: ['data', 'datas', 'mês', 'ano'],
    response: 'Sugestão DAX:\nTotal Mês = TOTALMTD([Medida], Calendario[Data])',
  },
  {
    keywords: ['ranking', 'top'],
    response: 'Sugestão DAX:\nRanking = RANKX(ALL(Tabela[Categoria]), [Medida])',
  },
  {
    keywords: ['texto', 'concatenar', 'juntar texto'],
    response: 'Sugestão DAX:\nTexto = CONCATENATE(Tabela[Coluna1], " - " & Tabela[Coluna2])',
  },
];

let currentMode = 'dax';
let progress = 45;
let flashcardIndex = 0;
let lessonIndex = 0;
let selectedFormula = null;

const formulaDetails = {
  dax: {
    SUM: {
      summary: 'Soma valores numéricos.',
      syntax: 'SUM(Tabela[Coluna])',
      explanation:
        'Use SUM para somar uma coluna inteira, respeitando o contexto de filtros do relatório.',
      example: 'Total Vendas = SUM(Vendas[Valor])',
    },
    CALCULATE: {
      summary: 'Recalcula uma medida com novos filtros.',
      syntax: 'CALCULATE([Medida], Filtro1, Filtro2)',
      explanation:
        'CALCULATE altera o contexto de filtro, permitindo cenários como comparar categorias ou períodos.',
      example:
        'Total Categoria A = CALCULATE([Total Vendas], Vendas[Categoria] = "A")',
    },
    FILTER: {
      summary: 'Filtra uma tabela com uma condição.',
      syntax: 'FILTER(Tabela, Condição)',
      explanation:
        'FILTER retorna uma tabela filtrada, útil em conjunto com CALCULATE e iteradores.',
      example: 'Tabela Ativos = FILTER(Clientes, Clientes[Status] = "Ativo")',
    },
    SUMX: {
      summary: 'Soma expressão linha a linha.',
      syntax: 'SUMX(Tabela, Expressão)',
      explanation:
        'SUMX avalia uma expressão para cada linha e soma os resultados, ideal para multiplicações.',
      example: 'Receita = SUMX(Vendas, Vendas[Quantidade] * Vendas[Preço])',
    },
  },
  powerquery: {
    'Table.SelectRows': {
      summary: 'Filtra linhas em uma tabela.',
      syntax: 'Table.SelectRows(Fonte, each [Coluna] = "Valor")',
      explanation:
        'Use Table.SelectRows para manter apenas linhas que atendem a uma condição.',
      example: 'Table.SelectRows(Fonte, each [Status] = "Ativo")',
    },
    'Table.AddColumn': {
      summary: 'Adiciona uma nova coluna calculada.',
      syntax: 'Table.AddColumn(Fonte, "NovaColuna", each ...)',
      explanation:
        'Crie colunas derivadas antes do modelo para reduzir cálculos no DAX.',
      example: 'Table.AddColumn(Vendas, "Ano", each Date.Year([Data]))',
    },
  },
  logica: {
    'Modelo estrela (fato + dimensões)': {
      summary: 'Estrutura o modelo em fatos e dimensões.',
      syntax: 'Fato Vendas + Dimensões (Produto, Cliente, Data)',
      explanation:
        'Separar fatos e dimensões simplifica relacionamentos e melhora a performance.',
      example: 'Fato Vendas ligado a Dim Produto, Dim Cliente e Dim Data.',
    },
  },
};

const getDefaultSyntax = (mode, name) => {
  if (mode === 'powerquery') {
    return `${name}(Fonte)`;
  }
  if (mode === 'logica') {
    return `Conceito: ${name}`;
  }
  return `${name}(Tabela[Coluna])`;
};

const getDefaultExample = (mode, name) => {
  if (mode === 'powerquery') {
    return `${name}(Fonte, ...)`;
  }
  if (mode === 'logica') {
    return `Aplicação: ${name} no modelo de dados.`;
  }
  return `Medida = ${name}(Tabela[Coluna])`;
};

const getFormulaDetail = (mode, name, level) => {
  const details = formulaDetails[mode]?.[name];
  if (details) {
    return details;
  }
  const modeLabel = dataByMode[mode].title;
  return {
    summary: `${name} em ${modeLabel}.`,
    syntax: getDefaultSyntax(mode, name),
    explanation:
      `Use ${name} para construir análises em ${modeLabel}. Ajuste os argumentos conforme a necessidade do seu cenário.`,
    example: getDefaultExample(mode, name),
  };
};

const shuffle = (items) => items.sort(() => Math.random() - 0.5);

const buildExercises = (mode, name, level) => {
  const allFormulas = Object.values(dataByMode[mode].levels).flat();
  const distractors = shuffle(allFormulas.filter((item) => item !== name)).slice(0, 2);
  const syntax =
    mode === 'powerquery'
      ? `${name}(Fonte)`
      : mode === 'logica'
      ? `Conceito: ${name}`
      : `${name}(Tabela[Coluna])`;
  const syntaxOptions = shuffle([
    syntax,
    `${distractors[0] || name}(Tabela[Coluna])`,
    `${distractors[1] || name}(Tabela[Coluna])`,
  ]);

  return [
    {
      type: 'complete-select',
      title: 'Complete a fórmula com a função correta.',
      prompt: `___(Tabela[Coluna])`,
      options: shuffle([name, ...(distractors.length ? distractors : ['SUM', 'AVERAGE'])]),
      answer: name,
    },
    {
      type: 'syntax-select',
      title: 'Escolha a sintaxe correta.',
      prompt: `Qual opção representa a sintaxe base de ${name}?`,
      options: syntaxOptions,
      answer: syntax,
    },
    {
      type: 'argument-select',
      title: 'Complete o argumento principal.',
      prompt: `${name}(______)`,
      options:
        mode === 'powerquery'
          ? ['Fonte', 'Tabela[Coluna]', 'Calendario[Data]']
          : ['Tabela[Coluna]', 'Fonte', 'Lista[Valores]'],
      answer: mode === 'powerquery' ? 'Fonte' : 'Tabela[Coluna]',
    },
    {
      type: 'complete-input',
      title: 'Digite o nome da função.',
      prompt: 'Complete: ____ é a função destacada nesta lição.',
      answer: name,
    },
    {
      type: 'write-formula',
      title: 'Escreva a fórmula completa.',
      prompt: 'Monte a fórmula base usando a função aprendida.',
      answer: syntax,
    },
  ];
};

const renderLevels = () => {
  const modeData = dataByMode[currentMode];
  levelGrid.innerHTML = '';

  Object.entries(modeData.levels).forEach(([level, items]) => {
    const card = document.createElement('div');
    card.className = 'level-card';
    card.innerHTML = `
      <h4>${level}</h4>
      <p>${modeData.title} • ${items.length} tópicos</p>
      <ul>
        ${items
          .map(
            (item) =>
              `<li><button class="formula-item" data-formula="${item}" data-level="${level}">${item}</button></li>`
          )
          .join('')}
      </ul>
    `;
    levelGrid.appendChild(card);
  });

  levelGrid.querySelectorAll('.formula-item').forEach((button) => {
    button.addEventListener('click', () => {
      const formula = button.dataset.formula;
      const level = button.dataset.level;
      selectFormula(formula, level);
      levelGrid
        .querySelectorAll('.formula-item')
        .forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
    });

    if (selectedFormula && button.dataset.formula === selectedFormula) {
      button.classList.add('active');
    }
  });
};

const renderFormulaDetail = (formula, level) => {
  const detail = getFormulaDetail(currentMode, formula, level);
  formulaName.textContent = formula;
  formulaSummary.textContent = detail.summary;
  formulaLevel.textContent = level;
  formulaSyntax.textContent = detail.syntax;
  formulaExplanation.textContent = detail.explanation;
  formulaExample.textContent = detail.example;
  exerciseList.innerHTML = '';

  const exercises = buildExercises(currentMode, formula, level);
  exercises.forEach((exercise, index) => {
    const card = document.createElement('div');
    card.className = 'exercise-card';
    card.innerHTML = `
      <h6>Exercício ${index + 1}: ${exercise.title}</h6>
      <p>${exercise.prompt}</p>
    `;

    if (exercise.type.endsWith('select')) {
      const options = document.createElement('div');
      options.className = 'exercise-options';
      exercise.options.forEach((option) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = option;
        btn.addEventListener('click', () => {
          const isCorrect = option === exercise.answer;
          btn.classList.add(isCorrect ? 'correct' : 'wrong');
        });
        options.appendChild(btn);
      });
      card.appendChild(options);
    } else {
      const inputWrap = document.createElement('div');
      inputWrap.className = 'exercise-input';
      inputWrap.innerHTML = `
        <input type="text" placeholder="Digite sua resposta" />
        <button type="button">Verificar</button>
      `;
      const feedback = document.createElement('div');
      feedback.className = 'exercise-feedback';
      const input = inputWrap.querySelector('input');
      const button = inputWrap.querySelector('button');
      button.addEventListener('click', () => {
        const value = input.value.trim();
        feedback.textContent =
          value.toLowerCase() === exercise.answer.toLowerCase()
            ? '✅ Resposta correta!'
            : `❌ Quase lá! Resposta esperada: ${exercise.answer}`;
      });
      card.appendChild(inputWrap);
      card.appendChild(feedback);
    }

    exerciseList.appendChild(card);
  });
};

const selectFormula = (formula, level) => {
  selectedFormula = formula;
  renderFormulaDetail(formula, level);
};

const renderLesson = () => {
  const lessons = dataByMode[currentMode].lessons;
  const lesson = lessons[lessonIndex % lessons.length];
  lessonTitle.textContent = lesson.title;
  lessonSubtitle.textContent = lesson.subtitle;
  lessonLevel.textContent = lesson.level;
  lessonExplanation.textContent = lesson.explanation;
  lessonExample.textContent = lesson.example;
  lessonTip.textContent = lesson.tip;
  prevLesson.disabled = lessonIndex === 0;
  nextLesson.textContent =
    lessonIndex === lessons.length - 1 ? 'Revisar do início' : 'Próxima lição';
};

const renderFlashcard = () => {
  const cards = dataByMode[currentMode].flashcards;
  const card = cards[flashcardIndex % cards.length];
  cardQuestion.textContent = card.q;
  cardAnswer.textContent = card.a;
  challengePrompt.textContent = dataByMode[currentMode].challenge;
};

const updateProgress = (increase) => {
  progress = Math.min(100, progress + increase);
  progressFill.style.width = `${progress}%`;
};

modeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    modeButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    currentMode = button.dataset.mode;
    lessonIndex = 0;
    renderLevels();
    renderLesson();
    renderFlashcard();
    const firstLevel = Object.keys(dataByMode[currentMode].levels)[0];
    const firstFormula = dataByMode[currentMode].levels[firstLevel][0];
    selectFormula(firstFormula, firstLevel);
  });
});

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    tabButtons.forEach((btn) => btn.classList.remove('active'));
    tabPanels.forEach((panel) => panel.classList.remove('active'));
    button.classList.add('active');
    document.getElementById(button.dataset.tab).classList.add('active');
  });
});

flashcard.addEventListener('click', () => {
  flashcard.classList.toggle('flipped');
  if (flashcard.classList.contains('flipped')) {
    updateProgress(3);
  }
});

completeChallenge.addEventListener('click', () => {
  updateProgress(10);
  completeChallenge.textContent = 'Desafio concluído! 🎉';
  completeChallenge.disabled = true;
});

askButton.addEventListener('click', () => {
  const question = questionInput.value.toLowerCase();
  const match = qaTemplates.find((template) =>
    template.keywords.some((keyword) => question.includes(keyword))
  );

  qaResponse.textContent =
    match?.response ||
    'Sugestão geral: descreva a fonte de dados, filtre com Table.SelectRows ou use CALCULATE para ajustar filtros. Tente explicar o objetivo com mais detalhes.';
});

prevLesson.addEventListener('click', () => {
  if (lessonIndex > 0) {
    lessonIndex -= 1;
    renderLesson();
  }
});

nextLesson.addEventListener('click', () => {
  const lessons = dataByMode[currentMode].lessons;
  lessonIndex = lessonIndex === lessons.length - 1 ? 0 : lessonIndex + 1;
  renderLesson();
  updateProgress(5);
});

renderLevels();
renderLesson();
renderFlashcard();
const initialLevel = Object.keys(dataByMode[currentMode].levels)[0];
const initialFormula = dataByMode[currentMode].levels[initialLevel][0];
selectFormula(initialFormula, initialLevel);
