"use client";

import { DashboardLayout } from "@/common/layout/DashboardLayout";
import { CandidatesList } from "@/features/hr/components/candidates/CandidatesList";

export default function CandidatesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Candidates
          </h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Track invitation, assessment, and scoring status for every applicant.
          </p>
        </div>

        <CandidatesList />
      </div>
    </DashboardLayout>
  );
}
