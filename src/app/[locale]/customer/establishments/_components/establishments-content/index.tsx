'use client';

import { Icon } from '@/components/icon';
import { PageHeading } from '@/components/page-heading';
import { SearchField } from '@/components/search-field';
import { Card } from '@/components/ui/card';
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
    <div className="mx-auto max-w-[1240px] px-8 py-11">
      <div className="flex min-w-0 flex-col gap-6">
        <PageHeading
          eyebrow={
            meta
              ? t('resultsCount').replace('{count}', String(meta.totalItems))
              : undefined
          }
          title={t('title')}
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <SearchField
            containerClassName="w-full sm:w-[320px]"
            placeholder={t('searchPlaceholder')}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />

          <Select
            value={stateId || ALL_OPTION_VALUE}
            onValueChange={handleStateChange}
          >
            <SelectTrigger className="w-full sm:w-52">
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
            <SelectTrigger className="w-full sm:w-52">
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

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <Skeleton key={index} className="h-44 w-full rounded-xl" />
            ))}
          </div>
        ) : establishments.length === 0 ? (
          <Card className="text-muted-foreground flex flex-col items-center justify-center gap-1 py-20 text-center">
            <Icon name="Store" className="mb-3 size-12 opacity-40" />
            <p className="text-foreground text-lg font-medium">
              {t('emptyState.title')}
            </p>
            <p className="text-sm">{t('emptyState.description')}</p>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
                    onClick={() =>
                      handlePageChange(Math.max(1, meta.currentPage - 1))
                    }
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
    </div>
  );
}
