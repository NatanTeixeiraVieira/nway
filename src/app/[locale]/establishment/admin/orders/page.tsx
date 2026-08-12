'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import OrdersListContent from './_components/orders-list-content';
import OrdersStatusContent from './_components/orders-status-content';

const Pedidos = () => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gestão de Pedidos</h1>
      </div>

      <Tabs defaultValue="pedidos" className="space-y-6">
        <TabsList>
          <TabsTrigger value="pedidos">Lista de Pedidos</TabsTrigger>
          <TabsTrigger value="status">Status de Pedidos</TabsTrigger>
        </TabsList>

        <TabsContent value="status">
          <OrdersStatusContent />
        </TabsContent>

        <TabsContent value="pedidos">
          <OrdersListContent />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Pedidos;
