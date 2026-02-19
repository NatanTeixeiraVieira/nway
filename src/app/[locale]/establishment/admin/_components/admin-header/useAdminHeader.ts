// type Notification = {
//   id: string;
//   title: string;
//   description: string;
//   createdAt: Date;
//   read: boolean;
// };

export const useAdminHeader = () => {
  // const [notifications, setNotifications] = useState<Notification[]>([
  //   {
  //     id: '1',
  //     title: 'Novo pedido recebido',
  //     description:
  //       'Você recebeu um novo pedido de João Silva. O pedido inclui 2 produtos e o valor total é R$ 45,90. Verifique os detalhes na seção de pedidos.',
  //     createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 min ago
  //     read: false,
  //   },
  //   {
  //     id: '2',
  //     title: 'Produto em falta no estoque',
  //     description:
  //       "O produto 'Pizza Margherita' está com estoque baixo (apenas 3 unidades restantes). Considere repor o estoque.",
  //     createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2h ago
  //     read: false,
  //   },
  //   {
  //     id: '3',
  //     title: 'Atualização do sistema',
  //     description:
  //       'Uma nova atualização está disponível com melhorias de performance e correções de bugs.',
  //     createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
  //     read: true,
  //   },
  // ]);
  // const [selectedNotification, setSelectedNotification] =
  //   useState<Notification | null>(null);
  // const [isNotificationDialogOpen, setIsNotificationDialogOpen] =
  //   useState(false);
  // const [isSendDialogOpen, setIsSendDialogOpen] = useState(false);
  // const [newNotification, setNewNotification] = useState({
  //   title: '',
  //   description: '',
  // });
  // const unreadCount = notifications.filter((n) => !n.read).length;
  // const markAsRead = (id: string) => {
  //   setNotifications((prev) =>
  //     prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
  //   );
  // };
  // const openNotificationDetail = (notification: Notification) => {
  //   markAsRead(notification.id);
  //   setSelectedNotification(notification);
  //   setIsNotificationDialogOpen(true);
  // };
  // const sendNotification = () => {
  //   if (!newNotification.title || !newNotification.description) {
  //     toast.error('Erro', {
  //       description: 'Preencha título e descrição',
  //     });
  //     return;
  //   }
  //   const notification: Notification = {
  //     id: Date.now().toString(),
  //     title: newNotification.title,
  //     description: newNotification.description,
  //     createdAt: new Date(),
  //     read: false,
  //   };
  //   setNotifications((prev) => [notification, ...prev]);
  //   setNewNotification({ title: '', description: '' });
  //   setIsSendDialogOpen(false);
  //   toast.success('Sucesso', {
  //     description: 'Notificação enviada com sucesso!',
  //   });
  // };
  // const truncateText = (text: string, maxLength: number = 60) => {
  //   return text.length > maxLength
  //     ? text.substring(0, maxLength) + '...'
  //     : text;
  // };
  // const formatTimeAgo = (date: Date) => {
  //   const now = new Date();
  //   const diffMs = now.getTime() - date.getTime();
  //   const diffMins = Math.floor(diffMs / (1000 * 60));
  //   const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  //   const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  //   if (diffMins < 60) {
  //     return `${diffMins}m atrás`;
  //   } else if (diffHours < 24) {
  //     return `${diffHours}h atrás`;
  //   } else {
  //     return `${diffDays}d atrás`;
  //   }
  // };
};
