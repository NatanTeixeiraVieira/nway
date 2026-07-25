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
} from '@/components/ui/alert-dialog';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, FileText, Loader2, Search, UserX } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';
import { settingsService } from './_services/settings.service';

const settingsSchema = z.object({
  name: z.string().min(1, 'Nome do site é obrigatório'),
  description: z
    .string()
    .max(160, 'Descrição deve ter no máximo 160 caracteres'),
  slug: z
    .string()
    .min(1, 'Slug é obrigatório')
    .regex(
      /^[a-z0-9-]+$/,
      'Slug deve conter apenas letras minúsculas, números e hífens',
    ),
});

type SettingsFormData = z.infer<typeof settingsSchema>;

const ESTABLISHMENT_SETTINGS_QUERY_KEY = ['establishment-settings'];

const Settings = () => {
  const queryClient = useQueryClient();
  const [deactivateDialogOpen, setDeactivateDialogOpen] = useState(false);

  const form = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      name: '',
      description: '',
      slug: '',
    },
  });

  const { data, isLoading } = useQuery({
    queryKey: ESTABLISHMENT_SETTINGS_QUERY_KEY,
    queryFn: async () => {
      const response = await settingsService.findAllEstablishmentSettings();
      return response.data;
    },
  });

  useEffect(() => {
    if (data) {
      form.reset({
        name: data.name,
        description: data.description ?? '',
        slug: data.slug,
      });
    }
  }, [data, form]);

  const router = useRouter();

  const updateMutation = useMutation({
    mutationFn: settingsService.update,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ESTABLISHMENT_SETTINGS_QUERY_KEY,
      });
      toast.success('Configurações salvas com sucesso!');
    },
    onError: () => {
      toast.error('Erro ao salvar configurações');
    },
  });

  const deactivateAccountMutation = useMutation({
    mutationFn: settingsService.deactivateAccount,
    onSuccess: async () => {
      setDeactivateDialogOpen(false);
      toast.success('Conta desativada com sucesso');
      router.push('/establishment/login');
    },
    onError: () => {
      toast.error('Erro ao salvar configurações');
    },
  });

  const onSubmit = (formData: SettingsFormData) => {
    updateMutation.mutate({
      name: formData.name,
      description:
        formData.description.trim() === '' ? null : formData.description,
      slug: formData.slug,
    });
  };

  const handleDeactivateAccount = () => {
    deactivateAccountMutation.mutate();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Configurações</h1>
        <p className="text-muted-foreground">
          Configure as informações de SEO, indexação e conta do seu
          estabelecimento
        </p>
      </div>

      <Tabs defaultValue="seo" className="space-y-4">
        <TabsList>
          <TabsTrigger value="seo" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            SEO
          </TabsTrigger>
          <TabsTrigger value="account" className="flex items-center gap-2">
            <UserX className="h-4 w-4" />
            Conta
          </TabsTrigger>
        </TabsList>

        <Form
          form={form}
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6"
        >
          <TabsContent value="seo" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Informações Básicas do Site
                </CardTitle>
                <CardDescription>
                  Configure as informações principais que aparecerão nos
                  resultados de busca
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {isLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <>
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome do Site</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Ex: Minha Loja Online"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Nome que aparecerá no título das páginas
                          </FormDescription>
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
                            <Textarea
                              placeholder="Descreva sua loja em poucas palavras..."
                              className="min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Descrição que aparecerá nos resultados de busca
                            (máximo 160 caracteres)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="slug"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Slug da URL</FormLabel>
                          <FormControl>
                            <Input placeholder="minha-loja-online" {...field} />
                          </FormControl>
                          <FormDescription>
                            Nome que aparecerá na URL (apenas letras minúsculas,
                            números e hífens)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}
              </CardContent>
            </Card>
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={isLoading || updateMutation.isPending}
              >
                {updateMutation.isPending && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {updateMutation.isPending
                  ? 'Salvando...'
                  : 'Salvar Configurações'}
              </Button>
            </div>
          </TabsContent>
        </Form>

        <TabsContent value="account" className="space-y-4">
          <Card className="border-orange-200 dark:border-orange-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
                <AlertTriangle className="h-5 w-5" />
                Desativar Conta
              </CardTitle>
              <CardDescription>
                Desative temporariamente sua conta. Você poderá reativá-la
                fazendo login novamente.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 rounded-lg p-4">
                <h4 className="font-medium mb-2">
                  O que acontece quando você desativa sua conta:
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Sua loja ficará invisível para os clientes</li>
                  <li>• Você não poderá receber novos pedidos</li>
                  <li>• Seus dados serão mantidos e preservados</li>
                  <li>• Você pode reativar a qualquer momento fazendo login</li>
                </ul>
              </div>
              <Button
                variant="outline"
                className="border-orange-300 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400 dark:hover:bg-orange-950/20"
                onClick={() => setDeactivateDialogOpen(true)}
              >
                Desativar Conta
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog Desativar Conta */}
      <AlertDialog
        open={deactivateDialogOpen}
        onOpenChange={setDeactivateDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              Desativar Conta
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-3">
              <p>
                Tem certeza que deseja desativar sua conta? Sua loja ficará
                invisível para os clientes e você não poderá receber novos
                pedidos.
              </p>
              <p className="font-medium">
                Você poderá reativar sua conta a qualquer momento fazendo login
                novamente.
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeactivateAccount}
              className="bg-orange-600 hover:bg-orange-700"
            >
              Confirmar Desativação
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Settings;
