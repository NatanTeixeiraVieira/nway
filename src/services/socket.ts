import { io, Socket } from 'socket.io-client';

let establishmentSocket: Socket | null = null;

function getSocketOrigin(): string {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';

  return apiBaseUrl.replace(/\/api\/?$/, '');
}

export function getEstablishmentSocket(): Socket {
  if (!establishmentSocket) {
    establishmentSocket = io(getSocketOrigin(), {
      withCredentials: true,
      autoConnect: false,
    });
  }

  return establishmentSocket;
}
