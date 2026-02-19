'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ArrowUpDown,
  Edit,
  GripVertical,
  Package,
  Plus,
  Save,
  Search,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import Image from 'next/image';
import { useCategoryContent } from './categories-content';

export default function CategoriesContent() {
  const {
    editingCategory,
    formData,
    searchTerm,
    categoriaSelecionada,
    draggedItem,
    sortConfig,
    startIndex,
    totalPages,
    isDialogOpen,
    hasUnsavedChanges,
    currentPage,
    filteredAndSortedCategorias,
    hasUnsavedProductChanges,
    isProdutosDialogOpen,
    itemsPerPage,
    paginatedCategorias,
    produtosDraggedOrder,
    openProdutosDialog,
    removerProdutoDaCategoria,
    handleCancelOrder,
    handleSaveOrder,
    adicionarProdutoNaCategoria,
    setCurrentPage,
    setFormData,
    getProdutosDaCategoria,
    getProdutosDisponiveis,
    handleSort,
    setSearchTerm,
    handleSubmit,
    resetDialog,
    setIsDialogOpen,
    handleDelete,
    handleDragOver,
    handleDragStart,
    handleDrop,
    handleEdit,
    handleProductDragStart,
    handleProductDrop,
    salvarOrdemProdutos,
    setIsProdutosDialogOpen,
  } = useCategoryContent();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Categorias</h1>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetDialog}>
              <Plus className="h-4 w-4 mr-2" />
              Nova Categoria
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingCategory ? 'Editar Categoria' : 'Nova Categoria'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="nome">Nome da Categoria</Label>
                <Input
                  id="nome"
                  value={formData.nome}
                  onChange={(e) =>
                    setFormData({ ...formData, nome: e.target.value })
                  }
                  placeholder="Digite o nome da categoria"
                  required
                />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={resetDialog}>
                  Cancelar
                </Button>
                <Button type="submit">
                  {editingCategory ? 'Atualizar' : 'Criar'}
                </Button>
              </DialogFooter>
            </form>

            {/* Seção de produtos (opcional) */}
            {(editingCategory || formData.nome.trim()) && (
              <div className="space-y-4 pt-6 border-t">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Produtos na Categoria</h3>
                  <Badge variant="outline">
                    {editingCategory
                      ? getProdutosDaCategoria(editingCategory.id).length
                      : 0}{' '}
                    produtos
                  </Badge>
                </div>

                {editingCategory && (
                  <div className="max-h-40 overflow-y-auto">
                    {getProdutosDaCategoria(editingCategory.id).length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        Nenhum produto nesta categoria
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {getProdutosDaCategoria(editingCategory.id)
                          .slice(0, 3)
                          .map((produto) => (
                            <div
                              key={produto.id}
                              className="flex items-center gap-3 p-2 border rounded"
                            >
                              <div className="h-8 w-8 rounded border overflow-hidden">
                                <Image
                                  width={32}
                                  height={32}
                                  src={produto.imagem}
                                  alt={produto.nome}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">
                                  {produto.nome}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  R$ {produto.preco.toFixed(2)}
                                </p>
                              </div>
                            </div>
                          ))}
                        {getProdutosDaCategoria(editingCategory.id).length >
                          3 && (
                          <p className="text-xs text-muted-foreground text-center">
                            +
                            {getProdutosDaCategoria(editingCategory.id).length -
                              3}{' '}
                            produtos
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {editingCategory && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openProdutosDialog(editingCategory)}
                    className="w-full"
                  >
                    <Package className="h-4 w-4 mr-2" />
                    Gerenciar Produtos
                  </Button>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Dialog para gerenciar produtos na categoria */}
      <Dialog
        open={isProdutosDialogOpen}
        onOpenChange={setIsProdutosDialogOpen}
      >
        <DialogContent className="max-w-6xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Produtos na categoria: {categoriaSelecionada?.nome}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {hasUnsavedProductChanges && (
              <Card className="border-warning">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="bg-warning/10">
                      Alterações não salvas
                    </Badge>
                    <Button size="sm" onClick={salvarOrdemProdutos}>
                      <Save className="h-4 w-4 mr-2" />
                      Salvar Ordem
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <Tabs defaultValue="produtos-categoria" className="w-full">
              <TabsList>
                <TabsTrigger value="produtos-categoria">
                  Produtos na Categoria
                </TabsTrigger>
                <TabsTrigger value="adicionar-produtos">
                  Adicionar Produtos
                </TabsTrigger>
              </TabsList>

              <TabsContent value="produtos-categoria" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Produtos da Categoria
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Arraste para reordenar os produtos
                    </p>
                  </CardHeader>
                  <CardContent>
                    {produtosDraggedOrder.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Nenhum produto nesta categoria</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {produtosDraggedOrder.map((produto, index) => (
                          <div
                            key={produto.id}
                            draggable
                            onDragStart={(e) =>
                              handleProductDragStart(e, produto.id)
                            }
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => handleProductDrop(e, produto.id)}
                            className={`flex items-center gap-4 p-4 border rounded-lg cursor-move hover:bg-muted/50 ${
                              draggedItem === produto.id ? 'opacity-50' : ''
                            }`}
                          >
                            <GripVertical className="h-4 w-4 text-muted-foreground" />
                            <Badge variant="outline">{index + 1}</Badge>
                            <div className="h-12 w-12 rounded border overflow-hidden">
                              <Image
                                width={32}
                                height={32}
                                src={produto.imagem}
                                alt={produto.nome}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium">{produto.nome}</h4>
                              <p className="text-sm text-muted-foreground">
                                R$ {produto.preco.toFixed(2)}
                              </p>
                            </div>
                            <Badge
                              variant={produto.ativo ? 'default' : 'secondary'}
                            >
                              {produto.ativo ? 'Ativo' : 'Inativo'}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                removerProdutoDaCategoria(produto.id)
                              }
                              className="text-destructive hover:text-destructive"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="adicionar-produtos" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Produtos Disponíveis
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {
                        'Clique em "Adicionar" para incluir produtos nesta categoria'
                      }
                    </p>
                  </CardHeader>
                  <CardContent>
                    {getProdutosDisponiveis().length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Todos os produtos já estão nesta categoria</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {getProdutosDisponiveis().map((produto) => (
                          <div
                            key={produto.id}
                            className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/50"
                          >
                            <div className="h-12 w-12 rounded border overflow-hidden">
                              <Image
                                width={32}
                                height={32}
                                src={produto.imagem}
                                alt={produto.nome}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium">{produto.nome}</h4>
                              <p className="text-sm text-muted-foreground">
                                R$ {produto.preco.toFixed(2)}
                              </p>
                            </div>
                            <Badge
                              variant={produto.ativo ? 'default' : 'secondary'}
                            >
                              {produto.ativo ? 'Ativo' : 'Inativo'}
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                adicionarProdutoNaCategoria(produto.id)
                              }
                            >
                              <Plus className="h-4 w-4 mr-2" />
                              Adicionar
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </DialogContent>
      </Dialog>

      {hasUnsavedChanges && (
        <Card className="border-warning">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="bg-warning/10">
                  Alterações não salvas
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Você alterou a ordem das categorias
                </span>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={handleCancelOrder}>
                  Cancelar
                </Button>
                <Button size="sm" onClick={handleSaveOrder}>
                  <Save className="h-4 w-4 mr-2" />
                  Salvar Ordem
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Pesquisar categorias..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">Ordem</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('nome')}
                      className="h-auto p-0 font-medium"
                    >
                      Nome
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('dataCriacao')}
                      className="h-auto p-0 font-medium"
                    >
                      Data de Criação
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedCategorias.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8">
                      <div className="text-muted-foreground">
                        {searchTerm
                          ? 'Nenhuma categoria encontrada'
                          : 'Nenhuma categoria cadastrada'}
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedCategorias.map((categoria) => (
                    <TableRow
                      key={categoria.id}
                      draggable={!searchTerm && !sortConfig}
                      onDragStart={(e) => handleDragStart(e, categoria.id)}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, categoria.id)}
                      className={`${
                        draggedItem === categoria.id ? 'opacity-50' : ''
                      } ${!searchTerm && !sortConfig ? 'cursor-move' : ''}`}
                    >
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {!searchTerm && !sortConfig && (
                            <GripVertical className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {categoria.nome}
                      </TableCell>
                      <TableCell>
                        {categoria.dataCriacao.toLocaleDateString('pt-BR')}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openProdutosDialog(categoria)}
                            title="Gerenciar produtos da categoria"
                          >
                            <Package className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(categoria)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(categoria.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4">
              <div className="text-sm text-muted-foreground">
                Mostrando {startIndex + 1} a{' '}
                {Math.min(
                  startIndex + itemsPerPage,
                  filteredAndSortedCategorias.length,
                )}{' '}
                de {filteredAndSortedCategorias.length} categorias
              </div>
              <Pagination>
                <PaginationContent>
                  <PaginationPrevious
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    className={
                      currentPage === 1 ? 'pointer-events-none opacity-50' : ''
                    }
                  />
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          onClick={() => setCurrentPage(page)}
                          isActive={currentPage === page}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ),
                  )}
                  <PaginationNext
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, currentPage + 1))
                    }
                    className={
                      currentPage === totalPages
                        ? 'pointer-events-none opacity-50'
                        : ''
                    }
                  />
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
