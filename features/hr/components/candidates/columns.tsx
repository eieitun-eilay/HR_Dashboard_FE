"use client";

import type { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye } from "lucide-react";

import { InviteLinkButton } from "./InviteLinkButton";
import type { CandidateListItem } from "@/features/hr/types";

function Dash() {
  return <span className="text-neutral-400 dark:text-neutral-500">—</span>;
}

export const candidateColumns: ColumnDef<CandidateListItem>[] = [
  {
    accessorKey: "full_name",
    header: "Candidate",
    cell: ({ row }) => (
      <div className="min-w-[160px]">
        <p className="font-medium text-neutral-900 dark:text-white">
          {row.original.full_name}
        </p>
        {row.original.email && (
          <p className="mt-0.5 truncate text-xs text-neutral-500 dark:text-neutral-400">
            {row.original.email}
          </p>
        )}
      </div>
    ),
  },

  {
    accessorKey: "phone",
    header: "Phone",
    cell: ({ getValue }) => {
      const value = getValue() as string | null;
      return value ? (
        <span className="whitespace-nowrap tabular-nums">{value}</span>
      ) : (
        <Dash />
      );
    },
  },

  {
    accessorKey: "roles",
    header: "Roles",
    cell: ({ getValue }) => {
      const roles = getValue() as CandidateListItem["roles"];
      if (!roles || roles.length === 0) return <Dash />;
      return (
        <div className="flex flex-wrap gap-1">
          {roles.map((role) => (
            <span
              key={role.id}
              className={
                "inline-flex items-center rounded-full px-2 py-0.5 " +
                "text-xs font-medium " +
                "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
              }
            >
              {role.title}
            </span>
          ))}
        </div>
      );
    },
  },

  {
    id: "actions",
    header: "",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <InviteLinkButton
          candidateId={row.original.id}
          roleId={row.original.roles[0]?.id ?? 0}
          candidateName={row.original.full_name}
        />
        <Link
          href={`/hr/candidates/${row.original.id}`}
          className={
            "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 " +
            "text-xs font-medium transition-colors " +
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 " +
            "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 " +
            "dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
          }
        >
          <Eye className="h-3.5 w-3.5" />
          View
        </Link>
      </div>
    ),
  },
];
