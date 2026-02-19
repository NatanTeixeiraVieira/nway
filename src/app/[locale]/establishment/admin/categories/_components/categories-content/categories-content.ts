import { useMemo, useState } from 'react';
import { toast } from 'sonner';

type Category = {
  id: string;
  nome: string;
  ordem: number;
  dataCriacao: Date;
};

type Produto = {
  id: string;
  nome: string;
  preco: number;
  imagem: string;
  ativo: boolean;
  categorias: string[];
  ordemNaCategoria: { [categoriaId: string]: number };
};

const ITEMS_PER_PAGE = 5;

const CATEGORIAS_MOCK: Category[] = [
  {
    id: '1',
    nome: 'Eletrônicos',
    ordem: 1,
    dataCriacao: new Date('2024-01-15'),
  },
  { id: '2', nome: 'Roupas', ordem: 2, dataCriacao: new Date('2024-01-16') },
  {
    id: '3',
    nome: 'Casa e Jardim',
    ordem: 3,
    dataCriacao: new Date('2024-01-17'),
  },
  { id: '4', nome: 'Esportes', ordem: 4, dataCriacao: new Date('2024-01-18') },
  { id: '5', nome: 'Livros', ordem: 5, dataCriacao: new Date('2024-01-19') },
  { id: '6', nome: 'Beleza', ordem: 6, dataCriacao: new Date('2024-01-20') },
  {
    id: '7',
    nome: 'Automóveis',
    ordem: 7,
    dataCriacao: new Date('2024-01-21'),
  },
  {
    id: '8',
    nome: 'Brinquedos',
    ordem: 8,
    dataCriacao: new Date('2024-01-22'),
  },
  {
    id: '9',
    nome: 'Ferramentas',
    ordem: 9,
    dataCriacao: new Date('2024-01-23'),
  },
  { id: '10', nome: 'Música', ordem: 10, dataCriacao: new Date('2024-01-24') },
];

const PRODUTOS_MOCK: Produto[] = [
  {
    id: '1',
    nome: 'iPhone 15 Pro',
    preco: 8999.99,
    imagem: '/placeholder.svg',
    ativo: true,
    categorias: ['1'],
    ordemNaCategoria: { '1': 1 },
  },
  {
    id: '2',
    nome: 'Samsung Galaxy S24',
    preco: 6999.99,
    imagem: '/placeholder.svg',
    ativo: true,
    categorias: ['1'],
    ordemNaCategoria: { '1': 2 },
  },
  {
    id: '3',
    nome: 'Camiseta Básica',
    preco: 49.99,
    imagem: '/placeholder.svg',
    ativo: true,
    categorias: ['2'],
    ordemNaCategoria: { '2': 1 },
  },
  {
    id: '4',
    nome: 'Calça Jeans',
    preco: 199.99,
    imagem: '/placeholder.svg',
    ativo: false,
    categorias: ['2'],
    ordemNaCategoria: { '2': 2 },
  },
];

export const useCategoryContent = () => {
  const [categorias, setCategorias] = useState<Category[]>(CATEGORIAS_MOCK);
  const [produtos, setProdutos] = useState<Produto[]>(PRODUTOS_MOCK);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({ nome: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Category;
    direction: 'asc' | 'desc';
  } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [originalOrder, setOriginalOrder] = useState<Category[]>([]);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const [isProdutosDialogOpen, setIsProdutosDialogOpen] = useState(false);
  const [categoriaSelecionada, setCategoriaSelecionada] =
    useState<Category | null>(null);
  const [produtosDraggedOrder, setProdutosDraggedOrder] = useState<Produto[]>(
    [],
  );
  const [hasUnsavedProductChanges, setHasUnsavedProductChanges] =
    useState(false);

  const filteredAndSortedCategorias = useMemo(() => {
    let result = [...categorias];

    if (searchTerm) {
      result = result.filter((categoria) =>
        categoria.nome.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (sortConfig) {
      result.sort((a, b) => {
        if (sortConfig.key === 'dataCriacao') {
          const aValue = a[sortConfig.key].getTime();
          const bValue = b[sortConfig.key].getTime();
          return sortConfig.direction === 'asc'
            ? aValue - bValue
            : bValue - aValue;
        }

        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    } else {
      result.sort((a, b) => a.ordem - b.ordem);
    }

    return result;
  }, [categorias, searchTerm, sortConfig]);

  const totalPages = Math.ceil(
    filteredAndSortedCategorias.length / ITEMS_PER_PAGE,
  );
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCategorias = filteredAndSortedCategorias.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const handleSort = (key: keyof Category) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === 'asc'
    ) {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nome.trim()) {
      toast.error('Nome da categoria é obrigatório');
      return;
    }

    if (editingCategory) {
      // Editar categoria existente
      setCategorias((prev) =>
        prev.map((cat) =>
          cat.id === editingCategory.id
            ? { ...cat, nome: formData.nome.trim() }
            : cat,
        ),
      );
      toast.success('Categoria atualizada com sucesso!');
    } else {
      // Criar nova categoria
      const newCategory: Category = {
        id: Date.now().toString(),
        nome: formData.nome.trim(),
        ordem: categorias.length + 1,
        dataCriacao: new Date(),
      };
      setCategorias((prev) => [...prev, newCategory]);
      toast.success('Categoria criada com sucesso!');
    }

    setFormData({ nome: '' });
    setEditingCategory(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (categoria: Category) => {
    setEditingCategory(categoria);
    setFormData({ nome: categoria.nome });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setCategorias((prev) => prev.filter((cat) => cat.id !== id));
    toast.success('Categoria removida com sucesso!');
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedItem(id);
    setOriginalOrder([...categorias]);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();

    if (!draggedItem || draggedItem === targetId) return;

    const draggedIndex = categorias.findIndex((cat) => cat.id === draggedItem);
    const targetIndex = categorias.findIndex((cat) => cat.id === targetId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    const newCategorias = [...categorias];
    const [draggedCategory] = newCategorias.splice(draggedIndex, 1);
    newCategorias.splice(targetIndex, 0, draggedCategory);

    // Atualizar ordens
    const updatedCategorias = newCategorias.map((cat, index) => ({
      ...cat,
      ordem: index + 1,
    }));

    setCategorias(updatedCategorias);
    setHasUnsavedChanges(true);
    setDraggedItem(null);
  };

  const handleSaveOrder = () => {
    setOriginalOrder([]);
    setHasUnsavedChanges(false);
    toast.success('Ordem das categorias salva com sucesso!');
  };

  const handleCancelOrder = () => {
    if (originalOrder.length > 0) {
      setCategorias(originalOrder);
      setOriginalOrder([]);
      setHasUnsavedChanges(false);
      toast.info('Alterações na ordem canceladas');
    }
  };

  const resetDialog = () => {
    setEditingCategory(null);
    setFormData({ nome: '' });
    setIsDialogOpen(false);
  };

  // Funções para gerenciar produtos na categoria
  const getProdutosDaCategoria = (categoriaId: string) => {
    return produtos
      .filter((produto) => produto.categorias.includes(categoriaId))
      .sort(
        (a, b) =>
          (a.ordemNaCategoria[categoriaId] || 0) -
          (b.ordemNaCategoria[categoriaId] || 0),
      );
  };

  const getProdutosDisponiveis = () => {
    const produtosJaNaCategoria = categoriaSelecionada
      ? getProdutosDaCategoria(categoriaSelecionada.id).map((p) => p.id)
      : [];
    return produtos.filter(
      (produto) => !produtosJaNaCategoria.includes(produto.id),
    );
  };

  const openProdutosDialog = (categoria: Category) => {
    setCategoriaSelecionada(categoria);
    const produtosDaCategoria = getProdutosDaCategoria(categoria.id);
    setProdutosDraggedOrder(produtosDaCategoria);
    setIsProdutosDialogOpen(true);
    setHasUnsavedProductChanges(false);
  };

  const adicionarProdutoNaCategoria = (produtoId: string) => {
    if (!categoriaSelecionada) return;

    const produto = produtos.find((p) => p.id === produtoId);
    if (!produto) return;

    const produtoAtualizado = {
      ...produto,
      categorias: [...produto.categorias, categoriaSelecionada.id],
      ordemNaCategoria: {
        ...produto.ordemNaCategoria,
        [categoriaSelecionada.id]: produtosDraggedOrder.length + 1,
      },
    };

    setProdutos(
      produtos.map((p) => (p.id === produtoId ? produtoAtualizado : p)),
    );
    setProdutosDraggedOrder([...produtosDraggedOrder, produtoAtualizado]);
    setHasUnsavedProductChanges(true);
    toast.success('Produto adicionado à categoria!');
  };

  const removerProdutoDaCategoria = (produtoId: string) => {
    if (!categoriaSelecionada) return;

    const produto = produtos.find((p) => p.id === produtoId);
    if (!produto) return;

    const novasCategorias = produto.categorias.filter(
      (catId) => catId !== categoriaSelecionada.id,
    );
    const novaOrdem = { ...produto.ordemNaCategoria };
    delete novaOrdem[categoriaSelecionada.id];

    const produtoAtualizado = {
      ...produto,
      categorias: novasCategorias,
      ordemNaCategoria: novaOrdem,
    };

    setProdutos(
      produtos.map((p) => (p.id === produtoId ? produtoAtualizado : p)),
    );
    setProdutosDraggedOrder(
      produtosDraggedOrder.filter((p) => p.id !== produtoId),
    );
    setHasUnsavedProductChanges(true);
    toast.success('Produto removido da categoria!');
  };

  const handleProductDragStart = (e: React.DragEvent, produtoId: string) => {
    setDraggedItem(produtoId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleProductDrop = (e: React.DragEvent, targetProdutoId: string) => {
    e.preventDefault();

    if (
      !draggedItem ||
      draggedItem === targetProdutoId ||
      !categoriaSelecionada
    )
      return;

    const draggedIndex = produtosDraggedOrder.findIndex(
      (p) => p.id === draggedItem,
    );
    const targetIndex = produtosDraggedOrder.findIndex(
      (p) => p.id === targetProdutoId,
    );

    if (draggedIndex === -1 || targetIndex === -1) return;

    const newOrder = [...produtosDraggedOrder];
    const [draggedProduto] = newOrder.splice(draggedIndex, 1);
    newOrder.splice(targetIndex, 0, draggedProduto);

    // Atualizar ordens
    const updatedOrder = newOrder.map((produto, index) => ({
      ...produto,
      ordemNaCategoria: {
        ...produto.ordemNaCategoria,
        [categoriaSelecionada.id]: index + 1,
      },
    }));

    setProdutosDraggedOrder(updatedOrder);
    setHasUnsavedProductChanges(true);
    setDraggedItem(null);
  };

  const salvarOrdemProdutos = () => {
    if (!categoriaSelecionada) return;

    const produtosAtualizados = produtos.map((produto) => {
      const produtoNaOrdem = produtosDraggedOrder.find(
        (p) => p.id === produto.id,
      );
      if (produtoNaOrdem) {
        return {
          ...produto,
          ordemNaCategoria: produtoNaOrdem.ordemNaCategoria,
        };
      }
      return produto;
    });

    setProdutos(produtosAtualizados);
    setHasUnsavedProductChanges(false);
    toast.success('Ordem dos produtos salva com sucesso!');
  };

  return {
    isDialogOpen,
    editingCategory,
    formData,
    isProdutosDialogOpen,
    categoriaSelecionada,
    hasUnsavedProductChanges,
    produtosDraggedOrder,
    draggedItem,
    hasUnsavedChanges,
    searchTerm,
    itemsPerPage: ITEMS_PER_PAGE,
    paginatedCategorias,
    sortConfig,
    totalPages,
    startIndex,
    filteredAndSortedCategorias,
    currentPage,
    handleSaveOrder,
    handleCancelOrder,
    handleDelete,
    handleEdit,
    handleDrop,
    handleDragOver,
    handleDragStart,
    handleProductDrop,
    handleProductDragStart,
    salvarOrdemProdutos,
    setIsProdutosDialogOpen,
    handleSort,
    setSearchTerm,
    setCurrentPage,
    adicionarProdutoNaCategoria,
    getProdutosDisponiveis,
    removerProdutoDaCategoria,
    openProdutosDialog,
    getProdutosDaCategoria,
    setFormData,
    setIsDialogOpen,
    resetDialog,
    handleSubmit,
  };
};
