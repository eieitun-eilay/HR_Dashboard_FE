import { Suspense } from "react";

import {
  CandidateCard,
  CandidateShell,
} from "@/features/candidate/components/CandidateShell";
import { CandidateCompleteClient } from "@/features/candidate/components/CandidateCompleteClient";
import { SessionSkeleton } from "@/features/candidate/components/SessionSkeleton";

export default function CandidateCompletePage() {
  return (
    <Suspense
      fallback={
        <CandidateShell>
          <CandidateCard>
            <SessionSkeleton />
          </CandidateCard>
        </CandidateShell>
      }
    >
      <CandidateCompleteClient />
    </Suspense>
  );
}
