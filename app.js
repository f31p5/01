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

const dataByMode = {
  dax: {
    title: 'DAX',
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

const renderLevels = () => {
  const modeData = dataByMode[currentMode];
  levelGrid.innerHTML = '';

  Object.entries(modeData.levels).forEach(([level, items]) => {
    const card = document.createElement('div');
    card.className = 'level-card';
    card.innerHTML = `
      <h4>${level}</h4>
      <p>${modeData.title} • ${items.length} tópicos</p>
      <ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>
    `;
    levelGrid.appendChild(card);
  });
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
    renderLevels();
    renderFlashcard();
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

renderLevels();
renderFlashcard();
