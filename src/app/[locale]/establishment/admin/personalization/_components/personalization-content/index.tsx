'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Image as ImageIcon, Palette, Type, Upload } from 'lucide-react';
import Image from 'next/image';
import { FindAllFonts } from '../../_types/personalization';
import { PersonalizationFormData } from '../../_types/personalization-form-data';
import { usePersonalizationContent } from './personalization-content';

const colorFields: Array<{
  label: string;
  name: keyof PersonalizationFormData;
  description: string;
}> = [
  {
    label: 'Cor Primária',
    name: 'primaryColor',
    description: 'Botões, links, barra de navegação',
  },
  {
    label: 'Cor Secundária',
    name: 'secondaryColor',
    description: 'Botões secundários, badges, ícones',
  },
  {
    label: 'Cor de Destaque',
    name: 'accentColor',
    description: 'CTAs, promoções, elementos chamativos',
  },
  {
    label: 'Cor de Fundo',
    name: 'backgroundColor',
    description: 'Fundo global da aplicação',
  },
  {
    label: 'Cor de Superfície',
    name: 'surfaceColor',
    description: 'Cards, tabelas, modais',
  },
  {
    label: 'Cor do Texto Principal',
    name: 'textPrimaryColor',
    description: 'Títulos, parágrafos, labels',
  },
  {
    label: 'Cor do Texto Secundário',
    name: 'textSecondaryColor',
    description: 'Descrições, legendas, placeholders',
  },
];

const fontSizeOptions: PersonalizationFormData['baseFontSize'][] = [
  '14',
  '16',
  '18',
  '20',
];

export type PersonalizationProps = {
  fonts: FindAllFonts;
};

export function Personalization({ fonts }: PersonalizationProps) {
  const {
    baseFontSize,
    fontFamily,
    form,
    logoPreview,
    faviconPreview,
    isCreating,
    handleSubmit,
  } = usePersonalizationContent({ fonts });
  console.log('🚀 ~ Personalization ~ faviconPreview:', faviconPreview);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Personalização</h1>
        <p className="text-muted-foreground">
          Configure a aparência e identidade visual da sua loja
        </p>
      </div>

      <Form form={form} onSubmit={handleSubmit}>
        <Tabs defaultValue="colors" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="colors">
              <Palette className="h-4 w-4 mr-2" />
              Cores
            </TabsTrigger>
            <TabsTrigger value="typography">
              <Type className="h-4 w-4 mr-2" />
              Tipografia
            </TabsTrigger>
            <TabsTrigger value="visualIdentity">
              <ImageIcon className="h-4 w-4 mr-2" />
              Identidade Visual
            </TabsTrigger>
            <TabsTrigger value="behavior">Comportamento</TabsTrigger>
          </TabsList>

          <TabsContent value="colors" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Paleta de Cores</CardTitle>
                <CardDescription>
                  Personalize as cores principais da sua loja
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {colorFields.map(({ label, name, description }) => (
                    <FormField
                      key={name}
                      control={form.control}
                      name={name}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{label}</FormLabel>
                          <div className="flex gap-2 items-center">
                            <FormControl>
                              <div>
                                <Input
                                  type="color"
                                  value={field.value}
                                  onChange={(e) =>
                                    field.onChange(e.target.value)
                                  }
                                  className="w-20 cursor-pointer"
                                />
                              </div>
                            </FormControl>
                            <FormControl>
                              <Input
                                type="text"
                                value={field.value}
                                onChange={(e) => field.onChange(e.target.value)}
                                placeholder={field.value}
                                className="flex-1"
                              />
                            </FormControl>
                          </div>
                          <FormDescription>{description}</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="typography" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Configurações Tipográficas</CardTitle>
                <CardDescription>
                  Defina a fonte e tamanho base do texto
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="font"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Família Tipográfica</FormLabel>
                      <FormControl>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Selecione uma fonte" />
                          </SelectTrigger>
                          <SelectContent>
                            {fonts.items.map((font) => (
                              <SelectItem key={font.id} value={font.id}>
                                {font.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="baseFontSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tamanho Base da Fonte</FormLabel>
                      <FormControl>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Selecione um tamanho" />
                          </SelectTrigger>
                          <SelectContent>
                            {fontSizeOptions.map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}px
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="p-4 border rounded-lg bg-muted/30">
                  <p className="text-sm font-medium mb-2">
                    Prévia da Tipografia
                  </p>
                  <div
                    style={{
                      fontFamily: fonts.items.find(
                        ({ id }) => id === fontFamily,
                      )?.name,
                      fontSize: `${baseFontSize}px`,
                    }}
                  >
                    <h1 className="text-2xl font-bold mb-2">
                      Título de Exemplo
                    </h1>
                    <p className="mb-2">
                      Este é um parágrafo de exemplo usando a fonte{' '}
                      {fonts.items.find(({ id }) => id === fontFamily)?.name}{' '}
                      com tamanho base de {baseFontSize}px.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Texto secundário de exemplo.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="visualIdentity" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Identidade Visual</CardTitle>
                <CardDescription>
                  Personalize logo, favicon e título da sua loja
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Título do Site</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          {...field}
                          placeholder="Minha Loja"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descrição do Site</FormLabel>
                      <FormControl>
                        <Input type="text" {...field} placeholder="Descrição" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="logo"
                  render={({ field }) => {
                    return (
                      <FormItem>
                        <FormLabel>Logo</FormLabel>
                        <FormControl>
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              field.onChange(e.target.files?.[0] ?? null)
                            }
                          />
                        </FormControl>
                        <FormMessage />
                        <div className="mt-3 w-20 h-20 border rounded-lg flex items-center justify-center bg-muted/30">
                          {logoPreview && (
                            <Image
                              src={logoPreview}
                              alt="Logo"
                              width={80}
                              height={80}
                              className="object-cover"
                            />
                          )}
                          {!logoPreview && (
                            <Upload className="h-8 w-8 text-muted-foreground" />
                          )}
                        </div>
                      </FormItem>
                    );
                  }}
                />

                <FormField
                  control={form.control}
                  name="favicon"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Favicon</FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="image/x-icon,image/png"
                          onChange={(e) =>
                            field.onChange(e.target.files?.[0] ?? null)
                          }
                        />
                      </FormControl>
                      <FormMessage />
                      <div className="mt-3 w-12 h-12 border rounded flex items-center justify-center bg-muted/30">
                        {faviconPreview && (
                          <Image
                            src={faviconPreview}
                            alt="Favicon"
                            width={80}
                            height={80}
                            className="object-cover"
                          />
                        )}
                        {!faviconPreview && (
                          <Upload className="h-8 w-8 text-muted-foreground" />
                        )}
                      </div>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="behavior" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Comportamento das Páginas</CardTitle>
                <CardDescription>
                  Configure o comportamento e exibição de elementos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="showRelatedProducts"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">
                          Mostrar produtos relacionados
                        </FormLabel>
                        <FormDescription>
                          Exibe produtos da mesma categoria na parte inferior da
                          página de detalhes
                        </FormDescription>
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
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex mt-4 justify-end">
          <Button type="submit" size="lg" disabled={isCreating}>
            Salvar Todas as Configurações
          </Button>
        </div>
      </Form>
    </div>
  );
}
