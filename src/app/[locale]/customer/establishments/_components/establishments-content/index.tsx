'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { FindAllStatesReponse } from '@/types/states';
import { Search, Store } from 'lucide-react';
import EstablishmentCard from '../establishment-card';
import { ALL_OPTION_VALUE, useEstablishments } from './establishments-content';

type Props = {
  states: FindAllStatesReponse;
};

export default function EstablishmentsContent({ states }: Props) {
  const {
    t,
    searchInput,
    setSearchInput,
    stateId,
    cityId,
    states: statesList,
    cities,
    establishments,
    meta,
    isLoading,
    handleStateChange,
    handleCityChange,
    handlePageChange,
  } = useEstablishments({ states });

  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold">{t('title')}</h1>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder={t('searchPlaceholder')}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select
              value={stateId || ALL_OPTION_VALUE}
              onValueChange={handleStateChange}
            >
              <SelectTrigger className="w-full md:w-56">
                <SelectValue placeholder={t('filters.state')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL_OPTION_VALUE}>
                  {t('filters.allStates')}
                </SelectItem>
                {statesList.items.map(({ id, name }) => (
                  <SelectItem key={id} value={id}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={cityId || ALL_OPTION_VALUE}
              onValueChange={handleCityChange}
              disabled={!stateId}
            >
              <SelectTrigger className="w-full md:w-56">
                <SelectValue placeholder={t('filters.city')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL_OPTION_VALUE}>
                  {t('filters.allCities')}
                </SelectItem>
                {cities.map(({ id, name }) => (
                  <SelectItem key={id} value={id}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
      </Card>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }, (_, index) => (
            <Card key={index} className="h-40">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <Skeleton className="h-12 w-12 rounded-md" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-3 w-full mb-1" />
                <Skeleton className="h-3 w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : establishments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
          <Store className="h-12 w-12 mb-4 opacity-50" />
          <p className="text-lg font-medium">{t('emptyState.title')}</p>
          <p className="text-sm">{t('emptyState.description')}</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {establishments.map((establishment) => (
              <EstablishmentCard
                key={establishment.id}
                establishment={establishment}
                t={t}
              />
            ))}
          </div>

          {meta && meta.totalPages > 1 && (
            <Pagination>
              <PaginationContent>
                <PaginationPrevious
                  onClick={() => handlePageChange(Math.max(1, meta.currentPage - 1))}
                  className={
                    meta.currentPage === 1
                      ? 'pointer-events-none opacity-50'
                      : ''
                  }
                />
                {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map(
                  (pageNumber) => (
                    <PaginationItem key={pageNumber}>
                      <PaginationLink
                        onClick={() => handlePageChange(pageNumber)}
                        isActive={meta.currentPage === pageNumber}
                      >
                        {pageNumber}
                      </PaginationLink>
                    </PaginationItem>
                  ),
                )}
                <PaginationNext
                  onClick={() =>
                    handlePageChange(
                      Math.min(meta.totalPages, meta.currentPage + 1),
                    )
                  }
                  className={
                    meta.currentPage === meta.totalPages
                      ? 'pointer-events-none opacity-50'
                      : ''
                  }
                />
              </PaginationContent>
            </Pagination>
          )}
        </>
      )}
    </div>
  );
}
