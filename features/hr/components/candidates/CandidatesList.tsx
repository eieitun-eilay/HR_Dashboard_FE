"use client";

import { useMemo, useState } from "react";

import { DataTable, type DataTablePagination } from "@/common/components/DataTable";
import { candidateColumns } from "./columns";
import { useCandidates } from "@/features/hr/hooks/useCandidates";

const PAGE_SIZE = 10;

export function CandidatesList() {
  const [page, setPage] = useState(1);

  const {
    data: allCandidates,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useCandidates();

  const { pageData, meta } = useMemo(() => {
    const total = allCandidates.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * PAGE_SIZE;

    return {
      pageData: allCandidates.slice(start, start + PAGE_SIZE),
      meta: {
        page: safePage,
        limit: PAGE_SIZE,
        total,
        totalPages,
      } satisfies DataTablePagination,
    };
  }, [allCandidates, page]);

  return (
    <DataTable
      columns={candidateColumns}
      data={pageData}
      isLoading={isLoading}
      isFetching={isFetching}
      isError={isError}
      errorMessage="Failed to load candidates. Please try again."
      emptyMessage="No candidates found."
      pagination={meta}
      onPageChange={setPage}
      onRetry={() => refetch()}
    />
  );
}
