import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, Users } from 'lucide-react';
import RolesContent from './_components/roles-content';
import UsersContent from './_components/users-content';

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Usuários e Permissões</h1>
        <p className="text-muted-foreground">
          Gerencie roles e usuários do sistema
        </p>
      </div>

      <Tabs defaultValue="roles" className="space-y-6">
        <TabsList>
          <TabsTrigger value="roles" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Roles
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Usuários
          </TabsTrigger>
        </TabsList>

        <TabsContent value="roles" className="space-y-6">
          <RolesContent />
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <UsersContent />
        </TabsContent>
      </Tabs>
    </div>
  );
}
