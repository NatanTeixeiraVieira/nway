import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Translator } from '@/types/validations';
import { Store } from 'lucide-react';
import Image from 'next/image';
import { EstablishmentSearchItem } from '../../_types/establishment-search';

type Props = {
  establishment: EstablishmentSearchItem;
  t: Translator;
};

export default function EstablishmentCard({ establishment, t }: Props) {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-start gap-3">
          <div className="h-12 w-12 shrink-0 rounded-md border overflow-hidden flex items-center justify-center bg-muted">
            {establishment.logoImagePath ? (
              <Image
                src={establishment.logoImagePath}
                alt={establishment.name}
                width={48}
                height={48}
                className="h-full w-full object-cover"
              />
            ) : (
              <Store className="h-5 w-5 text-muted-foreground" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <CardTitle className="truncate">{establishment.name}</CardTitle>
              <Badge
                className={
                  establishment.isOpenNow ? 'bg-green-600 text-white' : ''
                }
                variant={establishment.isOpenNow ? 'default' : 'secondary'}
              >
                {establishment.isOpenNow ? t('badge.open') : t('badge.closed')}
              </Badge>
            </div>
            <CardDescription>
              {establishment.city.name} - {establishment.state.uf}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        {establishment.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {establishment.description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
