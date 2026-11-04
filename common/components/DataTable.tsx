"use client";

import { useEffect, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { AlertCircle } from "lucide-react";
import { cn } from "@/common/utils/cn";
import { Pagination } from "./Pagination";



export interface DataTablePagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface DataTableProps<TData> {
  columns: ColumnDef<TData, any>[];
  data: TData[];

  isLoading?: boolean;
  isFetching?: boolean;
  isError?: boolean;
  errorMessage?: string;
  emptyMessage?: string;
  skeletonRowCount?: number;

  pagination?: DataTablePagination;
  onPageChange?: (page: number) => void;
  onRetry?: () => void;

  className?: string;
}



function SkeletonRow({ colCount }: { colCount: number }) {
  return (
    <tr className="border-b border-neutral-100 dark:border-neutral-800">
      {Array.from({ length: colCount }).map((_, i) => (
        <td key={i} className="px-4 py-3.5">
          <div
            className={cn(
              "h-4 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700",
              i === 0 ? "w-28" : i === 1 ? "w-20" : "w-16",
            )}
          />
        </td>
      ))}
    </tr>
  );
}


function TableFooter({
  pagination,
  onPageChange,
}: {
  pagination: DataTablePagination;
  onPageChange?: (page: number) => void;
}) {
  const { page, limit, total, totalPages } = pagination;
  const first = total === 0 ? 0 : (page - 1) * limit + 1;
  const last  = Math.min(page * limit, total);

  return (
    <div className="flex flex-col gap-3 border-t border-neutral-200 px-4 py-3
                    sm:flex-row sm:items-center sm:justify-between
                    dark:border-neutral-700">
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Showing{" "}
        <span className="font-medium text-neutral-700 dark:text-neutral-300">
          {first}–{last}
        </span>{" "}
        of{" "}
        <span className="font-medium text-neutral-700 dark:text-neutral-300">
          {total}
        </span>
      </p>

      {totalPages > 1 && onPageChange && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
}


export function DataTable<TData>(props: DataTableProps<TData>) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  if (!mounted) {
    return <TableSkeleton {...props} />;
  }

  return <TableInner {...props} />;
}



function TableSkeleton<TData>({
  columns,
  skeletonRowCount = 5,
  className,
}: DataTableProps<TData>) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-neutral-200 bg-white",
        "dark:border-neutral-800 dark:bg-neutral-900",
        className,
      )}
      aria-busy="true"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-neutral-50 dark:bg-neutral-800/50">
            <tr className="border-b border-neutral-200 dark:border-neutral-700">
              {columns.map((_, i) => (
                <th key={i} className="px-4 py-3">
                  <div className="h-3 w-20 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {Array.from({ length: skeletonRowCount }).map((_, rowIdx) => (
              <SkeletonRow key={rowIdx} colCount={columns.length} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}



function TableInner<TData>({
  columns,
  data,
  isLoading = false,
  isFetching = false,
  isError = false,
  errorMessage = "Failed to load data.",
  emptyMessage = "No records found.",
  skeletonRowCount = 5,
  pagination,
  onPageChange,
  onRetry,
  className,
}: DataTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const colCount = columns.length;
  const showFooter = !isLoading && !isError && pagination != null;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-neutral-200 bg-white",
        "dark:border-neutral-800 dark:bg-neutral-900",
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-neutral-50 dark:bg-neutral-800/50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className="border-b border-neutral-200 dark:border-neutral-700"
              >
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 text-left font-medium text-neutral-500 dark:text-neutral-400"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody
            className={cn(
              "divide-y divide-neutral-100 dark:divide-neutral-800",
              isFetching && !isLoading && "opacity-60 transition-opacity",
            )}
          >
            {isLoading &&
              Array.from({ length: skeletonRowCount }).map((_, i) => (
                <SkeletonRow key={i} colCount={colCount} />
              ))}

            {!isLoading && isError && (
              <tr>
                <td colSpan={colCount} className="px-4 py-10 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500 dark:bg-red-950/50">
                      <AlertCircle className="h-5 w-5" />
                    </span>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {errorMessage}
                    </p>
                    {onRetry && (
                      <button
                        type="button"
                        onClick={onRetry}
                        className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-sm font-medium text-neutral-700
                                   hover:bg-neutral-50
                                   focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
                                   dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
                      >
                        Retry
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            )}

            {!isLoading && !isError && data.length === 0 && (
              <tr>
                <td
                  colSpan={colCount}
                  className="px-4 py-10 text-center text-sm text-neutral-500 dark:text-neutral-400"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}

            {!isLoading &&
              !isError &&
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/40"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-4 py-3.5 text-neutral-700 dark:text-neutral-300"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {showFooter && (
        <TableFooter
          pagination={pagination}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
}
