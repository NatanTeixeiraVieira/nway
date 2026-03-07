'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from '@/components/ui/command';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import {
  CalendarIcon,
  Check,
  ChevronsUpDown,
  DollarSign,
  Edit,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Percent,
  Plus,
  Search,
  Settings,
  Tag,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

// Mock data para categorias
const mockCategorias = [
  { id: '1', nome: 'Eletrônicos', ordem: 1 },
  { id: '2', nome: 'Roupas', ordem: 2 },
  { id: '3', nome: 'Casa e Jardim', ordem: 3 },
  { id: '4', nome: 'Esportes', ordem: 4 },
];

// Schema de validação para produto
const produtoSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  descricao: z.string().min(1, 'Descrição é obrigatória'),
  preco: z.number().min(0, 'Preço deve ser positivo'),
  ativo: z.boolean(),
  categorias: z.array(z.string()).min(1, 'Selecione pelo menos uma categoria'),
  promocao: z
    .object({
      ativa: z.boolean(),
      tipo: z.enum(['porcentagem', 'valor']),
      desconto: z.number().min(0),
      precoPromocional: z.number().optional(),
      mostrarPrecoAntigo: z.boolean(),
      dataInicio: z.date().optional(),
      dataFim: z.date().optional(),
    })
    .optional(),
});

type ProdutoFormData = z.infer<typeof produtoSchema>;

interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  imagens: string[];
  ativo: boolean;
  categorias: string[];
  ordem: number;
  promocao?: {
    ativa: boolean;
    tipo: 'porcentagem' | 'valor';
    desconto: number;
    precoPromocional?: number;
    mostrarPrecoAntigo: boolean;
    dataInicio?: Date;
    dataFim?: Date;
  };
  createdAt: Date;
}

// Mock data para produtos
const mockProdutos: Produto[] = [
  {
    id: '1',
    nome: 'iPhone 15 Pro',
    descricao: 'Smartphone Apple com câmera profissional',
    preco: 8999.99,
    imagens: ['/placeholder.svg', '/placeholder.svg'],
    ativo: true,
    categorias: ['1'],
    ordem: 1,
    promocao: {
      ativa: true,
      tipo: 'porcentagem',
      desconto: 10,
      precoPromocional: 8099.99,
      mostrarPrecoAntigo: true,
      dataInicio: new Date(),
      dataFim: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
    createdAt: new Date(),
  },
  {
    id: '2',
    nome: 'Camiseta Básica',
    descricao: 'Camiseta 100% algodão',
    preco: 49.99,
    imagens: ['/placeholder.svg'],
    ativo: true,
    categorias: ['2'],
    ordem: 1,
    createdAt: new Date(),
  },
  {
    id: '3',
    nome: 'Mesa de Jantar',
    descricao: 'Mesa de madeira para 6 pessoas',
    preco: 1299.99,
    imagens: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    ativo: false,
    categorias: ['3'],
    ordem: 1,
    createdAt: new Date(),
  },
];

const Produtos = () => {
  const [produtos, setProdutos] = useState<Produto[]>(mockProdutos);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'active' | 'inactive'
  >('all');
  const [categoriaFilter, setCategoriaFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduto, setEditingProduto] = useState<Produto | null>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [isPromocaoDialogOpen, setIsPromocaoDialogOpen] = useState(false);
  const [produtoParaPromocao, setProdutoParaPromocao] =
    useState<Produto | null>(null);
  const [openCategorias, setOpenCategorias] = useState(false);

  const form = useForm<ProdutoFormData>({
    resolver: zodResolver(produtoSchema),
    defaultValues: {
      nome: '',
      descricao: '',
      preco: 0,
      ativo: true,
      categorias: [],
      promocao: {
        ativa: false,
        tipo: 'porcentagem',
        desconto: 0,
        mostrarPrecoAntigo: true,
      },
    },
  });

  // Filtros e paginação
  const filteredProdutos = useMemo(() => {
    return produtos.filter((produto) => {
      const matchesSearch =
        produto.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        produto.descricao.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && produto.ativo) ||
        (statusFilter === 'inactive' && !produto.ativo);
      const matchesCategoria =
        categoriaFilter === 'all' ||
        produto.categorias.includes(categoriaFilter);

      return matchesSearch && matchesStatus && matchesCategoria;
    });
  }, [produtos, searchTerm, statusFilter, categoriaFilter]);

  const totalPages = Math.ceil(filteredProdutos.length / itemsPerPage);
  const paginatedProdutos = filteredProdutos.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleSubmit = (data: ProdutoFormData) => {
    const promocaoAtiva =
      data.promocao?.ativa &&
      data.promocao?.tipo &&
      data.promocao?.desconto !== undefined;
    const promocaoData = promocaoAtiva
      ? {
          ativa: data.promocao!.ativa,
          tipo: data.promocao!.tipo,
          desconto: data.promocao!.desconto,
          mostrarPrecoAntigo: data.promocao!.mostrarPrecoAntigo,
          dataInicio: data.promocao!.dataInicio,
          dataFim: data.promocao!.dataFim,
        }
      : undefined;

    if (editingProduto) {
      setProdutos(
        produtos.map((p) =>
          p.id === editingProduto.id
            ? {
                ...p,
                ...data,
                imagens: uploadedImages.length > 0 ? uploadedImages : p.imagens,
                promocao: promocaoData,
              }
            : p,
        ),
      );
      toast.success('Produto atualizado com sucesso!');
    } else {
      const novoProduto: Produto = {
        id: Date.now().toString(),
        nome: data.nome,
        descricao: data.descricao,
        preco: data.preco,
        ativo: data.ativo,
        categorias: data.categorias,
        imagens: uploadedImages,
        ordem:
          produtos.filter((p) =>
            data.categorias.some((cat) => p.categorias.includes(cat)),
          ).length + 1,
        createdAt: new Date(),
        promocao: promocaoData,
      };
      setProdutos([...produtos, novoProduto]);
      toast.success('Produto criado com sucesso!');
    }

    setIsDialogOpen(false);
    setEditingProduto(null);
    setUploadedImages([]);
    form.reset();
  };

  const handleEdit = (produto: Produto) => {
    setEditingProduto(produto);
    setUploadedImages(produto.imagens);
    form.reset({
      nome: produto.nome,
      descricao: produto.descricao,
      preco: produto.preco,
      ativo: produto.ativo,
      categorias: produto.categorias,
      promocao: produto.promocao || {
        ativa: false,
        tipo: 'porcentagem',
        desconto: 0,
        mostrarPrecoAntigo: true,
      },
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setProdutos(produtos.filter((p) => p.id !== id));
    toast.success('Produto excluído com sucesso!');
  };

  const toggleStatus = (id: string) => {
    setProdutos(
      produtos.map((p) => (p.id === id ? { ...p, ativo: !p.ativo } : p)),
    );
    const produto = produtos.find((p) => p.id === id);
    toast.success(
      `Produto ${produto?.ativo ? 'desativado' : 'ativado'} com sucesso!`,
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).slice(0, 8 - uploadedImages.length);
      const imageUrls = newImages.map((file) => URL.createObjectURL(file));
      setUploadedImages([...uploadedImages, ...imageUrls]);
    }
  };

  const removeImage = (index: number) => {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index));
  };

  const moveImage = (fromIndex: number, toIndex: number) => {
    const newImages = [...uploadedImages];
    const [movedImage] = newImages.splice(fromIndex, 1);
    newImages.splice(toIndex, 0, movedImage);
    setUploadedImages(newImages);
  };

  const openPromocaoDialog = (produto: Produto) => {
    setProdutoParaPromocao(produto);
    setIsPromocaoDialogOpen(true);
  };

  const calcularPrecoPromocional = (
    preco: number,
    tipo: 'porcentagem' | 'valor',
    desconto: number,
  ) => {
    return tipo === 'porcentagem'
      ? preco - (preco * desconto) / 100
      : preco - desconto;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Produtos</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingProduto(null);
                setUploadedImages([]);
                form.reset();
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Novo Produto
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingProduto ? 'Editar Produto' : 'Novo Produto'}
              </DialogTitle>
            </DialogHeader>

            <Form
              form={form}
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-6"
            >
              <Tabs defaultValue="produto" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="produto">Produto</TabsTrigger>
                  <TabsTrigger value="imagens">Imagens</TabsTrigger>
                  <TabsTrigger value="promocao">Promoção</TabsTrigger>
                </TabsList>

                <TabsContent value="produto" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="nome"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="preco"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preço</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.01"
                              {...field}
                              onChange={(e) =>
                                field.onChange(parseFloat(e.target.value))
                              }
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="descricao"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Descrição</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={3} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="ativo"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Produto Ativo
                            </FormLabel>
                            <div className="text-sm text-muted-foreground">
                              Produto visível no site
                            </div>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="categorias"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Categorias</FormLabel>
                          <Popover
                            open={openCategorias}
                            onOpenChange={setOpenCategorias}
                          >
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  role="combobox"
                                  aria-expanded={openCategorias}
                                  className="justify-between h-auto min-h-10 p-3"
                                >
                                  <div className="flex flex-wrap gap-1">
                                    {field.value.length === 0 ? (
                                      <span className="text-muted-foreground">
                                        Selecionar categorias...
                                      </span>
                                    ) : (
                                      <>
                                        {field.value.map((categoriaId) => {
                                          const categoria = mockCategorias.find(
                                            (c) => c.id === categoriaId,
                                          );
                                          return (
                                            <Badge
                                              key={categoriaId}
                                              variant="secondary"
                                              className="text-xs"
                                            >
                                              {categoria?.nome}
                                              <button
                                                type="button"
                                                className="ml-1 hover:bg-secondary-foreground/20 rounded-full"
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  field.onChange(
                                                    field.value.filter(
                                                      (id) =>
                                                        id !== categoriaId,
                                                    ),
                                                  );
                                                }}
                                              >
                                                <X className="h-3 w-3" />
                                              </button>
                                            </Badge>
                                          );
                                        })}
                                      </>
                                    )}
                                  </div>
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-full p-0"
                              align="start"
                            >
                              <Command>
                                <CommandInput placeholder="Buscar categorias..." />
                                <CommandEmpty>
                                  Nenhuma categoria encontrada.
                                </CommandEmpty>
                                <CommandGroup className="max-h-64 overflow-y-auto">
                                  {mockCategorias.map((categoria) => (
                                    <CommandItem
                                      key={categoria.id}
                                      value={categoria.nome}
                                      onSelect={() => {
                                        if (
                                          field.value.includes(categoria.id)
                                        ) {
                                          field.onChange(
                                            field.value.filter(
                                              (id) => id !== categoria.id,
                                            ),
                                          );
                                        } else {
                                          field.onChange([
                                            ...field.value,
                                            categoria.id,
                                          ]);
                                        }
                                      }}
                                    >
                                      <Check
                                        className={`mr-2 h-4 w-4 ${
                                          field.value.includes(categoria.id)
                                            ? 'opacity-100'
                                            : 'opacity-0'
                                        }`}
                                      />
                                      {categoria.nome}
                                    </CommandItem>
                                  ))}
                                </CommandGroup>
                              </Command>
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="imagens" className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium">
                        Imagens do Produto
                      </h3>
                      <span className="text-sm text-muted-foreground">
                        {uploadedImages.length}/8 imagens
                      </span>
                    </div>

                    {uploadedImages.length < 8 && (
                      <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
                        <div className="text-center">
                          <Upload className="mx-auto h-12 w-12 text-muted-foreground/50" />
                          <div className="mt-4">
                            <label
                              htmlFor="image-upload"
                              className="cursor-pointer"
                            >
                              <span className="mt-2 block text-sm font-medium text-primary hover:text-primary/80">
                                Clique para fazer upload
                              </span>
                              <input
                                id="image-upload"
                                type="file"
                                multiple
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageUpload}
                              />
                            </label>
                            <p className="mt-2 text-xs text-muted-foreground">
                              PNG, JPG até 10MB (máximo 8 imagens)
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {uploadedImages.length > 0 && (
                      <div className="grid grid-cols-4 gap-4">
                        {uploadedImages.map((image, index) => (
                          <div key={index} className="relative group">
                            <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                              <Image
                                width={100}
                                height={100}
                                src={image}
                                alt={`Produto ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                              <Button
                                type="button"
                                size="sm"
                                variant="secondary"
                                onClick={() => removeImage(index)}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="secondary"
                                disabled={index === 0}
                                onClick={() => moveImage(index, index - 1)}
                              >
                                ↑
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="secondary"
                                disabled={index === uploadedImages.length - 1}
                                onClick={() => moveImage(index, index + 1)}
                              >
                                ↓
                              </Button>
                            </div>
                            {index === 0 && (
                              <Badge
                                className="absolute top-2 left-2"
                                variant="secondary"
                              >
                                Principal
                              </Badge>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="promocao" className="space-y-4">
                  <FormField
                    control={form.control}
                    name="promocao.ativa"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            Promoção Ativa
                          </FormLabel>
                          <div className="text-sm text-muted-foreground">
                            Ativar promoção para este produto
                          </div>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  {form.watch('promocao.ativa') && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="promocao.tipo"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Tipo de Desconto</FormLabel>
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="porcentagem">
                                    <div className="flex items-center gap-2">
                                      <Percent className="w-4 h-4" />
                                      Porcentagem
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="valor">
                                    <div className="flex items-center gap-2">
                                      <DollarSign className="w-4 h-4" />
                                      Valor fixo
                                    </div>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="promocao.desconto"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>
                                {form.watch('promocao.tipo') === 'porcentagem'
                                  ? 'Desconto (%)'
                                  : 'Desconto (R$)'}
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  step={
                                    form.watch('promocao.tipo') ===
                                    'porcentagem'
                                      ? '1'
                                      : '0.01'
                                  }
                                  {...field}
                                  onChange={(e) =>
                                    field.onChange(parseFloat(e.target.value))
                                  }
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="promocao.dataInicio"
                          render={({ field }) => (
                            <FormItem className="flex flex-col">
                              <FormLabel>Data de Início (opcional)</FormLabel>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <FormControl>
                                    <Button
                                      variant="outline"
                                      className={cn(
                                        'w-full pl-3 text-left font-normal',
                                        !field.value && 'text-muted-foreground',
                                      )}
                                    >
                                      {field.value ? (
                                        format(field.value, 'dd/MM/yyyy')
                                      ) : (
                                        <span>Selecione a data</span>
                                      )}
                                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                  </FormControl>
                                </PopoverTrigger>
                                <PopoverContent
                                  className="w-auto p-0"
                                  align="start"
                                >
                                  <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    initialFocus
                                    className="pointer-events-auto"
                                  />
                                </PopoverContent>
                              </Popover>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="promocao.dataFim"
                          render={({ field }) => (
                            <FormItem className="flex flex-col">
                              <FormLabel>Data de Fim (opcional)</FormLabel>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <FormControl>
                                    <Button
                                      variant="outline"
                                      className={cn(
                                        'w-full pl-3 text-left font-normal',
                                        !field.value && 'text-muted-foreground',
                                      )}
                                    >
                                      {field.value ? (
                                        format(field.value, 'dd/MM/yyyy')
                                      ) : (
                                        <span>Selecione a data</span>
                                      )}
                                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                  </FormControl>
                                </PopoverTrigger>
                                <PopoverContent
                                  className="w-auto p-0"
                                  align="start"
                                >
                                  <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    initialFocus
                                    className="pointer-events-auto"
                                  />
                                </PopoverContent>
                              </Popover>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="promocao.mostrarPrecoAntigo"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                              <FormLabel className="text-base">
                                Mostrar Preço Antigo
                              </FormLabel>
                              <div className="text-sm text-muted-foreground">
                                Exibir preço original riscado
                              </div>
                            </div>
                            <FormControl>
                              <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />

                      {(form.watch('promocao.desconto') ?? 0) > 0 &&
                        form.watch('preco') > 0 && (
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-sm">
                                Preview da Promoção
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  {form.watch(
                                    'promocao.mostrarPrecoAntigo',
                                  ) && (
                                    <span className="text-sm text-muted-foreground line-through">
                                      R$ {form.watch('preco').toFixed(2)}
                                    </span>
                                  )}
                                  <span className="text-lg font-bold text-primary">
                                    R${' '}
                                    {calcularPrecoPromocional(
                                      form.watch('preco'),
                                      form.watch('promocao.tipo')!,
                                      form.watch('promocao.desconto')!,
                                    ).toFixed(2)}
                                  </span>
                                </div>
                                <Badge variant="destructive">
                                  {form.watch('promocao.tipo') === 'porcentagem'
                                    ? `${form.watch('promocao.desconto')}% OFF`
                                    : `R$ ${form.watch('promocao.desconto')} OFF`}
                                </Badge>
                              </div>
                            </CardContent>
                          </Card>
                        )}
                    </>
                  )}
                </TabsContent>
              </Tabs>

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false);
                    setEditingProduto(null);
                    setUploadedImages([]);
                    form.reset();
                  }}
                >
                  Cancelar
                </Button>
                <Button type="submit">
                  {editingProduto ? 'Atualizar' : 'Criar'} Produto
                </Button>
              </div>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select
              value={statusFilter}
              onValueChange={(value: any) => setStatusFilter(value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="active">Ativos</SelectItem>
                <SelectItem value="inactive">Inativos</SelectItem>
              </SelectContent>
            </Select>

            <Select value={categoriaFilter} onValueChange={setCategoriaFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                {mockCategorias.map((categoria) => (
                  <SelectItem key={categoria.id} value={categoria.id}>
                    {categoria.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setCategoriaFilter('all');
                setCurrentPage(1);
              }}
            >
              Limpar Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabela de Produtos */}
      <Card>
        <CardHeader>
          <CardTitle>Produtos ({filteredProdutos.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Categorias</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Promoção</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedProdutos.map((produto) => (
                <TableRow key={produto.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={produto.imagens[0]} />
                        <AvatarFallback>
                          <ImageIcon className="h-6 w-6" />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{produto.nome}</div>
                        <div className="text-sm text-muted-foreground">
                          {produto.descricao.length > 50
                            ? `${produto.descricao.substring(0, 50)}...`
                            : produto.descricao}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {produto.imagens.length} imagem
                          {produto.imagens.length !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {produto.promocao?.ativa ? (
                        <>
                          {produto.promocao.mostrarPrecoAntigo && (
                            <div className="text-sm text-muted-foreground line-through">
                              R$ {produto.preco.toFixed(2)}
                            </div>
                          )}
                          <div className="font-bold text-primary">
                            R${' '}
                            {calcularPrecoPromocional(
                              produto.preco,
                              produto.promocao.tipo,
                              produto.promocao.desconto,
                            ).toFixed(2)}
                          </div>
                        </>
                      ) : (
                        <div className="font-medium">
                          R$ {produto.preco.toFixed(2)}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {produto.categorias.map((catId) => {
                        const categoria = mockCategorias.find(
                          (c) => c.id === catId,
                        );
                        return categoria ? (
                          <Badge
                            key={catId}
                            variant="secondary"
                            className="text-xs"
                          >
                            {categoria.nome}
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={produto.ativo ? 'default' : 'secondary'}>
                      {produto.ativo ? 'Ativo' : 'Inativo'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {produto.promocao?.ativa ? (
                      <Badge variant="destructive" className="text-xs">
                        {produto.promocao.tipo === 'porcentagem'
                          ? `${produto.promocao.desconto}% OFF`
                          : `R$ ${produto.promocao.desconto} OFF`}
                      </Badge>
                    ) : (
                      <span className="text-sm text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => toggleStatus(produto.id)}
                      >
                        {produto.ativo ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openPromocaoDialog(produto)}
                      >
                        <Tag className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEdit(produto)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="sm" variant="ghost">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Confirmar exclusão
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              Tem certeza que deseja excluir o produto &quot;
                              {produto.nome}&quot;? Esta ação não pode ser
                              desfeita.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(produto.id)}
                            >
                              Excluir
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Paginação */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-muted-foreground">
                Mostrando {(currentPage - 1) * itemsPerPage + 1} a{' '}
                {Math.min(currentPage * itemsPerPage, filteredProdutos.length)}{' '}
                de {filteredProdutos.length} produtos
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Anterior
                </Button>
                <span className="text-sm">
                  Página {currentPage} de {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Próxima
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog de Promoção Rápida */}
      <Dialog
        open={isPromocaoDialogOpen}
        onOpenChange={setIsPromocaoDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Gerenciar Promoção</DialogTitle>
          </DialogHeader>
          {produtoParaPromocao && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 border rounded-lg">
                <Avatar>
                  <AvatarImage src={produtoParaPromocao.imagens[0]} />
                  <AvatarFallback>
                    <ImageIcon className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{produtoParaPromocao.nome}</div>
                  <div className="text-sm text-muted-foreground">
                    R$ {produtoParaPromocao.preco.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">
                  Para configurar promoções detalhadas, use o botão
                  &quot;Editar&quot; na tabela.
                </p>
                <Button
                  onClick={() => {
                    setIsPromocaoDialogOpen(false);
                    handleEdit(produtoParaPromocao);
                  }}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Configurar Promoção
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Produtos;
