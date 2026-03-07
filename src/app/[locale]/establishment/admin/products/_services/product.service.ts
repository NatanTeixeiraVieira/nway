import {
  CreateProductRequest,
  FindProductsPaginated,
  Product,
  UpdateProductRequest,
} from '../_types/product';

// Mock data for categories
const mockCategories = [
  { id: '1', name: 'Eletrônicos', order: 1 },
  { id: '2', name: 'Roupas', order: 2 },
  { id: '3', name: 'Casa e Jardim', order: 3 },
  { id: '4', name: 'Esportes', order: 4 },
];

// Mock data for products
let mockProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro',
    description: 'Smartphone Apple com câmera profissional',
    price: 8999.99,
    images: ['/placeholder.svg', '/placeholder.svg'],
    active: true,
    categories: ['1'],
    order: 1,
    promotion: {
      active: true,
      type: 'percentage',
      discount: 10,
      promotionalPrice: 8099.99,
      showOldPrice: true,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Camiseta Básica',
    description: 'Camiseta 100% algodão',
    price: 49.99,
    images: ['/placeholder.svg'],
    active: true,
    categories: ['2'],
    order: 1,
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Mesa de Jantar',
    description: 'Mesa de madeira para 6 pessoas',
    price: 1299.99,
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    active: false,
    categories: ['3'],
    order: 1,
    createdAt: new Date(),
  },
];

export const productService = {
  async getAll(page = 1, limit = 10): Promise<FindProductsPaginated> {
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const items = mockProducts.slice(startIndex, endIndex);

    return {
      items,
      meta: {
        total: mockProducts.length,
        page,
        limit,
        totalPages: Math.ceil(mockProducts.length / limit),
      },
    };
  },

  async getById(id: string): Promise<Product | null> {
    return mockProducts.find((p) => p.id === id) || null;
  },

  async create(data: CreateProductRequest): Promise<Product> {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: data.name,
      description: data.description,
      price: data.price,
      active: data.active,
      categories: data.categories,
      images: data.images,
      order:
        mockProducts.filter((p) =>
          data.categories.some((cat) => p.categories.includes(cat)),
        ).length + 1,
      createdAt: new Date(),
      promotion: data.promotion,
    };
    mockProducts.push(newProduct);
    return newProduct;
  },

  async update(data: UpdateProductRequest): Promise<Product> {
    const index = mockProducts.findIndex((p) => p.id === data.id);
    if (index === -1) throw new Error('Product not found');

    const updatedProduct = { ...mockProducts[index], ...data };
    mockProducts[index] = updatedProduct;
    return updatedProduct;
  },

  async delete(id: string): Promise<void> {
    mockProducts = mockProducts.filter((p) => p.id !== id);
  },

  async toggleStatus(id: string): Promise<Product> {
    const product = mockProducts.find((p) => p.id === id);
    if (!product) throw new Error('Product not found');

    product.active = !product.active;
    return product;
  },

  getCategories() {
    return mockCategories;
  },
};
