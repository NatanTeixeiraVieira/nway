export const ptBR = {
  // ─── Ações gerais ───────────────────────────────────────────────────────────
  add: 'Adicionar',
  delete: 'Excluir',
  duplicate: 'Duplicar',
  rename: 'Renomear',
  remove: 'Remover',
  clear: 'Limpar',
  select: 'Selecionar',
  selectList: 'Selecionar da lista',
  search: 'Buscar',
  update: 'Atualizar',
  updated: 'Atualizado!',
  confirm: 'Confirmar',
  cancel: 'Cancelar',
  enable: 'Ativar',
  disable: 'Desativar',
  upload: 'Enviar',
  close: 'Fechar',
  load: 'Carregar',
  copy: 'Copiar',
  save: 'Salvar',
  error: 'Erro',
  current: 'Atual',
  toggleCss: 'Alternar CSS',
  selectTarget: 'Componente alvo',
  noCode: 'Nenhum código disponível',
  noItems: 'Nenhum item encontrado',
  confirmAction: 'Deseja confirmar esta ação?',
  eyeDropper: 'Conta-gotas',
  noEyeDropper: 'Conta-gotas não suportado',
  unauthorized: 'Projeto não autorizado',
  notItemsFound: 'Nenhum item encontrado',

  // ─── Ações do editor ────────────────────────────────────────────────────────
  actions: {
    componentOutline: { title: 'Contorno do componente' },
    preview: { title: 'Pré-visualizar' },
    fullscreen: { title: 'Tela cheia' },
    showCode: {
      title: 'Código',
      exportButton: 'Exportar para ZIP',
    },
    undo: { title: 'Desfazer' },
    redo: { title: 'Refazer' },
    save: { title: 'Salvar projeto' },
    store: { title: 'Salvar conteúdo' },
    open: { title: 'Abrir projeto' },
    importCode: {
      title: 'Importar código',
      parseError: 'Erro de análise',
      content: 'Cole aqui seu HTML/CSS e clique em Importar',
      button: 'Importar',
    },
    clearCanvas: {
      title: 'Limpar página',
      content: 'Tem certeza que deseja limpar a página?',
    },
    about: { title: 'Sobre' },
    embed: { title: 'Incorporar Studio' },
    newProject: { title: 'Carregar projeto' },
    installApp: {
      title: 'Instalar app',
      installed: 'App instalado',
    },
  },

  // ─── Modais ─────────────────────────────────────────────────────────────────
  modals: {
    styleCatalog: {
      title: 'Catálogo de estilos',
      noStyles: 'Nenhum estilo encontrado',
    },
    openProject: { title: 'Abrir projeto' },
  },

  // ─── Plugin manager ─────────────────────────────────────────────────────────
  pluginManager: {
    plugins: 'Plugins',
    all: 'Disponíveis',
    installed: 'Instalados',
    install: 'Instalar',
    uninstall: 'Desinstalar',
    allPlugins: 'Todos os plugins',
    updateStudio: 'Reinicie o Studio para aplicar atualizações de plugins',
  },

  // ─── Estilos globais ────────────────────────────────────────────────────────
  globalStyleManager: {
    notFound: 'Nenhum estilo global encontrado',
    globalStyles: 'Estilos Globais',
  },

  // ─── Gerenciador de páginas ──────────────────────────────────────────────────
  pageManager: {
    pages: 'Páginas',
    page: 'Página',
    newPage: 'Nova Página',
    add: 'Adicionar página',
    rename: 'Renomear',
    duplicate: 'Duplicar',
    copy: 'Copiar',
    delete: 'Excluir',
    deletePage: 'Excluir Página',
    confirmDelete: 'Tem certeza que deseja excluir a página?',
    homePage: 'Página inicial',
    settings: {
      label: 'Configurações',
      title: 'Configurações da página',
      global: 'Configurações globais',
      fields: {
        name: { label: 'Título' },
        slug: {
          label: 'Slug',
          description:
            'O slug é a versão amigável para URL do nome. Geralmente todo em minúsculas com letras, números e hífens.',
        },
        favicon: {
          label: 'Favicon',
          description:
            'O favicon é o pequeno ícone que aparece na aba do navegador.',
        },
        title: {
          label: 'Nome no Menu',
          description:
            'O nome do menu é o nome da página que aparece na aba do navegador.',
        },
        description: {
          label: 'Descrição',
          description: 'A descrição é um resumo curto do conteúdo da página.',
        },
        keywords: {
          label: 'Palavras-chave',
          description:
            'Palavras-chave são termos que descrevem o conteúdo da página.',
        },
        socialTitle: {
          label: 'Título para redes sociais',
          description:
            'O título que aparece nas redes sociais ao compartilhar a página.',
        },
        socialImage: {
          label: 'Imagem para redes sociais',
          description:
            'A imagem que aparece nas redes sociais ao compartilhar a página.',
        },
        socialDescription: {
          label: 'Descrição para redes sociais',
          description:
            'Resumo curto do conteúdo da página exibido nas redes sociais.',
        },
        customCodeHead: {
          label: 'HTML personalizado no head',
          description:
            'Adicione HTML personalizado (ex.: metatags, folhas de estilo, scripts) a ser incluído na seção <head> da página.',
        },
        customCodeBody: {
          label: 'HTML personalizado no body',
          description:
            'Adicione HTML personalizado (ex.: scripts, códigos de rastreamento) a ser incluído antes da tag de fechamento </body>.',
        },
      },
    },
  },

  // ─── Gerenciador de projetos ─────────────────────────────────────────────────
  projectManager: {
    existentProjects: 'Seus projetos',
    templates: 'Modelos',
    notAvailable: 'Nenhum projeto disponível',
    projectType: 'Tipo de projeto',
    projectName: 'Nome do projeto',
    pages: 'Páginas',
  },

  templates: {
    notFound: 'Nenhum modelo encontrado',
  },

  // ─── Storage ─────────────────────────────────────────────────────────────────
  storageManager: {
    errorLoad: 'Falha ao carregar o projeto',
    errorStore: 'Falha ao salvar o projeto',
    // GrapesJS core
    recover: 'Deseja recuperar as alterações não salvas?',
  },

  // ─── Assets ──────────────────────────────────────────────────────────────────
  assetManager: {
    // SDK strings
    addUrl: 'Adicionar URL',
    projectAssets: 'Arquivos deste projeto',
    userAssets: 'Arquivos de todos os projetos',
    errorLoad: 'Falha ao carregar arquivos',
    errorUpload: 'Falha ao enviar',
    errorDelete: 'Falha ao excluir',
    deleteConfirmQuestion: 'Excluir arquivo?',
    deleteConfirmExplanation:
      'Isso afetará projetos existentes e publicados que dependem deste arquivo, caso existam.',
    assetTypes: {
      all: 'Todos',
      image: 'Imagens',
    },
    noProvider: 'Arquivos do projeto',
    // GrapesJS core strings
    addButton: 'Adicionar imagem',
    inputPlh: 'http://caminho/para/a/imagem.jpg',
    modalTitle: 'Selecionar imagem',
    uploadTitle: 'Arraste arquivos aqui ou clique para enviar',
  },

  // ─── Fontes ──────────────────────────────────────────────────────────────────
  fontManager: {
    addFontToProject: 'Adicionar fonte ao projeto',
    projectFonts: 'Fontes do projeto',
    emptyProjectFonts: 'Nenhuma fonte neste projeto.',
    selectFont: 'Selecionar uma fonte',
  },

  // ─── Blocos ──────────────────────────────────────────────────────────────────
  blockManager: {
    notFound: 'Nenhum bloco encontrado',
    blocks: 'Blocos',
    add: 'Adicionar mais blocos',
    search: 'Buscar...',
    labels: {
      section: 'Seção',
      column1: '1 Coluna',
      column2: '2 Colunas',
      column3: '3 Colunas',
      'column3-7': '2 Colunas 3/7',
      gridRow: 'Grade',
      heading: 'Título',
      divider: 'Divisor',
      imageBox: 'Caixa de imagem',
      linkBox: 'Caixa de link',
      text: 'Texto',
      link: 'Link',
      image: 'Imagem',
      video: 'Vídeo',
      map: 'Mapa',
      icon: 'Ícone',
      form: 'Formulário',
      input: 'Campo de texto',
      textarea: 'Área de texto',
      select: 'Seleção',
      button: 'Botão',
      label: 'Rótulo',
      checkbox: 'Caixa de seleção',
      radio: 'Rádio',
      navbar: 'Barra de navegação',
      table: 'Tabela',
      accordion: 'Acordeão',
      'accordion-group': 'Grupo de acordeão',
      slider: 'Slider',
      lightbox: 'Lightbox',
      lightGallery: 'Galeria',
      iconify: 'Ícone',
      listPages: 'Lista de páginas',
    },
    categories: {
      Basic: 'Básico',
      Forms: 'Formulários',
      Extra: 'Extra',
      Layout: 'Layout',
    },
    types: {
      regular: 'Regular',
      symbols: 'Símbolos',
    },
    symbols: {
      notFound: 'Nenhum símbolo encontrado',
      instancesProject: 'Instância(s) no projeto',
      delete: 'Excluir símbolo',
      deleteConfirm:
        'Tem certeza que deseja excluir o símbolo? Todas as instâncias no projeto serão desvinculadas.',
    },
  },

  // ─── Componentes DOM ─────────────────────────────────────────────────────────
  domComponents: {
    names: {
      // SDK
      section: 'Seção',
      gridRow: 'Linha',
      gridColumn: 'Coluna',
      heading: 'Título',
      divider: 'Divisor',
      imageBox: 'Caixa de imagem',
      linkBox: 'Caixa de link',
      // GrapesJS core
      '': 'Caixa',
      wrapper: 'Corpo',
      text: 'Texto',
      comment: 'Comentário',
      image: 'Imagem',
      video: 'Vídeo',
      label: 'Rótulo',
      link: 'Link',
      map: 'Mapa',
      tfoot: 'Rodapé da tabela',
      tbody: 'Corpo da tabela',
      thead: 'Cabeçalho da tabela',
      table: 'Tabela',
      row: 'Linha da tabela',
      cell: 'Célula da tabela',
    },
  },

  // ─── Propriedades / Traits ────────────────────────────────────────────────────
  traitManager: {
    empty: 'Selecione um componente para ver suas propriedades',
    notFound: 'Nenhuma propriedade disponível',
    panelLabel: 'Propriedades',
    // GrapesJS core
    label: 'Configurações do componente',
    categories: {},
    traits: {
      labels: {
        loading: 'Carregamento lento',
        target: 'Abrir em nova aba',
        showList: 'Mostrar lista de elementos',
        customAttributes: 'Atributos personalizados',
      },
      attributes: {
        id: { placeholder: 'ex.: meu-id' },
        alt: { placeholder: 'ex.: Descrição da imagem' },
        title: { placeholder: 'ex.: Título do elemento' },
        href: { placeholder: 'ex.: https://google.com' },
      },
      options: {
        target: {
          false: 'Esta janela',
          _blank: 'Nova janela',
        },
      },
    },
  },

  // ─── Dispositivos ────────────────────────────────────────────────────────────
  deviceManager: {
    allDevices: 'Todos os dispositivos',
    // GrapesJS core
    device: 'Dispositivo',
    devices: {
      desktop: 'Desktop',
      tablet: 'Tablet',
      mobileLandscape: 'Mobile Paisagem',
      mobilePortrait: 'Mobile Retrato',
    },
  },

  // ─── Painéis (GrapesJS core) ─────────────────────────────────────────────────
  panels: {
    buttons: {
      titles: {
        preview: 'Pré-visualizar',
        fullscreen: 'Tela cheia',
        'sw-visibility': 'Ver componentes',
        'export-template': 'Ver código',
        'open-sm': 'Abrir gerenciador de estilos',
        'open-tm': 'Configurações',
        'open-layers': 'Abrir gerenciador de camadas',
        'open-blocks': 'Abrir blocos',
      },
    },
  },

  // ─── Seletores ────────────────────────────────────────────────────────────────
  selectorManager: {
    noSelecton: 'Nenhum elemento selecionado.',
    selectFromCanvas: 'Selecione um elemento no canvas.',
    selectFromList: 'Escolha um estilo do Catálogo de Estilos.',
    selectCustom: 'Adicione um seletor de estilo personalizado.',
    selection: 'Seleção',
    selector: 'Seletor',
    addNewSelector: 'Adicionar novo seletor',
    removeSelector: 'Remover seletor',
    target: 'Alvo',
    device: 'Dispositivo',
    state: 'Estado',
    deleteStyle: 'Excluir estilo',
    showCSS: 'Mostrar código CSS',
    searchStyle: 'Buscar estilo',
    applyOnSelector: 'Aplicar alterações de estilo nos Seletores',
    noSelectors: 'Nenhum Seletor aplicado',
    applyOnComponents: 'Aplicar alterações de estilo nos Componentes',
    noComponents: 'Nenhum Componente selecionado',
    currentSelection: 'A seleção atual cujos estilos estão sendo exibidos',
    // GrapesJS core
    label: 'Classes',
    selected: 'Selecionado',
    emptyState: '- Estado -',
    states: {
      hover: 'Hover',
      active: 'Clique',
      'nth-of-type(2n)': 'Par/Ímpar',
    },
  },

  // ─── Camadas ──────────────────────────────────────────────────────────────────
  layerManager: {
    layers: 'Camadas',
  },

  // ─── Data Sources ─────────────────────────────────────────────────────────────
  dataSources: {
    confirm: 'Confirmar',
    clearDataValue: 'Limpar valor de dado',
    connectDataValue: 'Conectar valor de dado',
    variable: 'Variável',
    defaultValue: 'Valor padrão',
    variablePath: 'Caminho da variável',
    selectVariablePath: 'Selecionar caminho da variável',
    openPathExplorer: 'Abrir explorador de caminho',
    closePathExplorer: 'Fechar explorador de caminho',
    toggleResolvedPath: 'Alternar caminho resolvido',
    items: '{length} item(ns)',
    properties: '{length} propriedade(s)',
    editVariable: 'Editar variável',
    editCondition: 'Editar condição',
    editCollection: 'Editar coleção',
    condition: 'Condição',
    conditionTrue: 'Condição verdadeira',
    conditionFalse: 'Condição falsa',
    conditionAnd: 'E',
    conditionOr: 'OU',
    conditionElse: 'Senão',
    addCondition: 'Adicionar condição',
    deleteCondition: 'Excluir condição',
    operator: 'Operador',
    leftValue: 'Valor esquerdo',
    rightValue: 'Valor direito',
    ifTrue: 'Valor se verdadeiro',
    ifFalse: 'Valor se falso',
    valueTrue: 'Verdadeiro',
    valueFalse: 'Falso',
    collection: 'Coleção',
    collectionItem: 'Item da coleção',
    collectionId: 'ID da coleção',
    collectionStartIndex: 'Índice inicial',
    collectionEndIndex: 'Índice final',
    collectionUpToEndIndex: 'Todos',
    collections: {
      __rootData: 'Dados da página',
    },
    variableTypes: {
      currentItem: 'Item atual',
      prevItem: 'Item anterior',
      nextItem: 'Próximo item',
    },
    operators: {
      '=': '= (Igual)',
      '!=': '!= (Diferente)',
      '>': '> (Maior que)',
      '>=': '>= (Maior ou igual)',
      '<': '< (Menor que)',
      '<=': '<= (Menor ou igual)',
      contains: 'Contém',
      startsWith: 'Começa com',
      endsWith: 'Termina com',
      matchesRegex: 'Corresponde a regex',
      equalsIgnoreCase: 'Igual (ignorar maiúsculas)',
      trimEquals: 'Igual sem espaços',
      and: 'E',
      or: 'OU',
      xor: 'XOR',
      equals: 'Igual',
      isDefined: 'Está definido',
      isNull: 'É nulo',
      isUndefined: 'É indefinido',
      isTruthy: 'É verdadeiro',
      isFalsy: 'É falso',
      isDefaultValue: 'É valor padrão',
      isArray: 'É array',
      isObject: 'É objeto',
      isString: 'É texto',
      isNumber: 'É número',
      isBoolean: 'É booleano',
    },
  },

  // ─── Estilos ──────────────────────────────────────────────────────────────────
  styleManager: {
    empty: 'Selecione um componente para editar estilos',
    notFound: 'Nenhum estilo disponível',
    panelLabel: 'Estilos',
    // GrapesJS core
    layer: 'Camada',
    fileButton: 'Imagens',
    sectors: {
      general: 'Geral',
      layout: 'Layout',
      typography: 'Tipografia',
      decorations: 'Decorações',
      extra: 'Extra',
      flex: 'Flex',
      dimension: 'Dimensão',
      size: 'Tamanho',
      space: 'Espaçamento',
      position: 'Posição',
      effects: 'Efeitos',
      background: 'Fundo',
      borders: 'Bordas',
    },
    layout: {
      flexChild: 'Filho flex',
      display: {
        tips: {
          block:
            'Block gera uma caixa em bloco, criando quebras de linha antes e depois no fluxo normal.',
          inline:
            'Inline gera caixas em linha que não criam quebras de linha. Geralmente é o padrão para texto.',
          'inline-block':
            'Inline-block é semelhante ao inline, mas permite definir largura e altura.',
          flex: 'Flex organiza os filhos em eixo vertical/horizontal.',
          none: 'O elemento fica oculto no layout',
        },
      },
      direction: {
        title: {
          row: 'Horizontal',
          'row-reverse': 'Horizontal invertido',
          column: 'Vertical',
          'column-reverse': 'Vertical invertido',
        },
      },
      justify: {
        title: {
          start: 'Início',
          center: 'Centro',
          end: 'Fim',
          spaceBetween: 'Espaço entre',
          spaceAround: 'Espaço ao redor',
          spaceEvenly: 'Espaço uniforme',
        },
      },
      align: {
        title: {
          stretch: 'Esticar',
          start: 'Início',
          center: 'Centro',
          end: 'Fim',
        },
      },
      alignContent: {
        title: {
          start: 'Início',
          center: 'Centro',
          end: 'Fim',
          spaceBetween: 'Espaço entre',
          spaceAround: 'Espaço ao redor',
          stretch: 'Esticar',
        },
      },
      alignSelf: {
        title: {
          auto: 'Automático',
          start: 'Início',
          center: 'Centro',
          end: 'Fim',
          stretch: 'Esticar',
        },
      },
      flex: {
        title: {
          auto: 'Automático',
          fillContainer: 'Preencher container',
          hugContents: 'Ajustar ao conteúdo',
        },
      },
    },
    effects: {
      boxShadow: {
        xOffset: 'Deslocamento X',
        yOffset: 'Deslocamento Y',
        blur: 'Desfoque',
        spread: 'Expansão',
        color: 'Cor',
      },
      textShadow: {
        xOffset: 'Deslocamento X',
        yOffset: 'Deslocamento Y',
        blur: 'Desfoque',
        color: 'Cor',
      },
      filter: { type: 'Tipo', value: 'Valor' },
      backdropFilter: { type: 'Tipo', value: 'Valor' },
      transition: {
        type: 'Tipo',
        easing: 'Suavização',
        duration: 'Duração',
        delay: 'Atraso',
      },
      transform: { type: 'Tipo', value: 'Valor' },
      childrenTransform: 'Transformação dos filhos',
    },
    position: {
      tips: {
        static: 'Posição padrão',
        relative:
          'Semelhante ao estático, mas pode ser movido em relação a si mesmo',
        absolute: 'Posição absoluta, relativa ao pai não-estático mais próximo',
        fixed:
          'Posição fixa (mesmo com a página rolando), relativa à janela do navegador',
        sticky:
          'Elemento mantido no lugar ao rolar, com base na distância indicada',
      },
      presets: {
        title: 'Predefinições',
        options: {
          topLeft: 'Superior esquerdo',
          topRight: 'Superior direito',
          bottomLeft: 'Inferior esquerdo',
          bottomRight: 'Inferior direito',
          left: 'Esquerda',
          right: 'Direita',
          bottom: 'Inferior',
          top: 'Superior',
          full: 'Total',
        },
      },
    },
    properties: {
      // SDK properties
      'margin-top': 'Superior',
      'margin-right': 'Direita',
      'margin-bottom': 'Inferior',
      'margin-left': 'Esquerda',
      'padding-top': 'Superior',
      'padding-right': 'Direita',
      'padding-bottom': 'Inferior',
      'padding-left': 'Esquerda',
      'border-top-left-radius': 'Superior esquerdo',
      'border-top-right-radius': 'Superior direito',
      'border-bottom-right-radius': 'Inferior direito',
      'border-bottom-left-radius': 'Inferior esquerdo',
      'mix-blend-mode': 'Modo de mistura',
      'transform-style': 'Tipo',
      'backface-visibility': 'Face traseira',
      'perspective-origin': 'Origem da perspectiva',
      'perspective-origin-x': 'Esquerda',
      'perspective-origin-y': 'Superior',
      'transform-origin-x': 'Esquerda',
      'transform-origin-y': 'Superior',
      'align-items': 'Alinhar',
      'align-self': 'Alinhar',
      'justify-content': 'Justificar',
      'row-gap': 'Linha',
      'column-gap': 'Coluna',
      'font-family': 'Fonte',
      'font-size': 'Tamanho',
      'font-weight': 'Peso',
      'letter-spacing': 'Espaçamento',
      'text-align': 'Alinhar',
      'text-decoration': 'Decoração',
      'text-transform': 'Transformar',
      'white-space': 'Quebra',
      'border-top-width': 'Superior',
      'border-right-width': 'Direita',
      'border-bottom-width': 'Inferior',
      'border-left-width': 'Esquerda',
      'border-top-style': 'Superior',
      'border-right-style': 'Direita',
      'border-bottom-style': 'Inferior',
      'border-left-style': 'Esquerda',
      'border-top-color': 'Superior',
      'border-right-color': 'Direita',
      'border-bottom-color': 'Inferior',
      'border-left-color': 'Esquerda',
      'background-position': 'Posição',
      'background-position-x': 'Esquerda',
      'background-position-y': 'Superior',
      'background-size': 'Tamanho',
      'background-size-x': 'Esquerda',
      'background-size-y': 'Superior',
      'background-repeat': 'Repetição',
      'background-attachment': 'Fixação',
      'background-origin': 'Origem',
      'background-clip': 'Recorte',
      'overflow-x': 'X',
      'overflow-y': 'Y',
      // GrapesJS core sub-properties
      'text-shadow-h': 'X',
      'text-shadow-v': 'Y',
      'text-shadow-blur': 'Desfoque',
      'text-shadow-color': 'Cor',
      'box-shadow-h': 'X',
      'box-shadow-v': 'Y',
      'box-shadow-blur': 'Desfoque',
      'box-shadow-spread': 'Expansão',
      'box-shadow-color': 'Cor',
      'box-shadow-type': 'Tipo',
      'margin-top-sub': 'Superior',
      'margin-right-sub': 'Direita',
      'margin-bottom-sub': 'Inferior',
      'margin-left-sub': 'Esquerda',
      'padding-top-sub': 'Superior',
      'padding-right-sub': 'Direita',
      'padding-bottom-sub': 'Inferior',
      'padding-left-sub': 'Esquerda',
      'border-width-sub': 'Largura',
      'border-style-sub': 'Estilo',
      'border-color-sub': 'Cor',
      'border-top-left-radius-sub': 'Superior esquerdo',
      'border-top-right-radius-sub': 'Superior direito',
      'border-bottom-right-radius-sub': 'Inferior direito',
      'border-bottom-left-radius-sub': 'Inferior esquerdo',
      'transform-rotate-x': 'Rotacionar X',
      'transform-rotate-y': 'Rotacionar Y',
      'transform-rotate-z': 'Rotacionar Z',
      'transform-scale-x': 'Escala X',
      'transform-scale-y': 'Escala Y',
      'transform-scale-z': 'Escala Z',
      'transition-property-sub': 'Propriedade',
      'transition-duration-sub': 'Duração',
      'transition-timing-function-sub': 'Temporização',
      'background-image-sub': 'Imagem',
      'background-repeat-sub': 'Repetição',
      'background-position-sub': 'Posição',
      'background-attachment-sub': 'Fixação',
      'background-size-sub': 'Tamanho',
      width: 'Largura',
      height: 'Altura',
      'min-width': 'Largura mínima',
      'min-height': 'Altura mínima',
      'max-width': 'Largura máxima',
      'max-height': 'Altura máxima',
      color: 'Cor',
      'line-height': 'Altura da linha',
      'vertical-align': 'Alinhamento vertical',
      direction: 'Direção',
      'background-color': 'Cor de fundo',
      position: 'Posição',
      display: 'Exibição',
    },
    options: {
      '__background-type': {
        image: 'Imagem',
        gradient: 'Gradiente',
        color: 'Cor',
      },
      display: {
        block: 'Bloco',
        inline: 'Em linha',
        'inline-block': 'Bloco em linha',
        flex: 'Flex',
        none: 'Nenhum',
      },
      overflow: {
        visible: 'Visível',
        hidden: 'Oculto',
        scroll: 'Rolagem',
        auto: 'Automático',
      },
      'flex-wrap': {
        nowrap: 'Sem quebra',
        wrap: 'Com quebra',
        'wrap-reverse': 'Quebra inversa',
      },
      'font-weight': {
        normal: 'Normal',
      },
      'vertical-align': {
        baseline: 'Base',
      },
      'text-transform': {
        none: 'Nenhum',
      },
      direction: {
        ltr: 'Esquerda para direita',
        rtl: 'Direita para esquerda',
      },
      position: {
        static: 'Estático',
        relative: 'Relativo',
        absolute: 'Absoluto',
        fixed: 'Fixo',
        sticky: 'Fixo ao rolar',
      },
      'background-clip': {
        'border-box': 'Caixa de borda',
        'padding-box': 'Caixa de padding',
        'content-box': 'Caixa de conteúdo',
      },
    },
  },

  // ─── YouTube Asset Provider (plugin) ─────────────────────────────────────────
  youtubeAssetProvider: {
    searchBtn: 'Buscar no YouTube',
    modalTitle: 'Selecionar Vídeo do YouTube',
    providerLabel: 'Vídeos do YouTube',
  },
} as const;
