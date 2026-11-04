import { Suspense } from "react";

import {
  CandidateCard,
  CandidateShell,
} from "@/features/candidate/components/CandidateShell";
import { CandidateSessionClient } from "@/features/candidate/components/CandidateSessionClient";
import { SessionSkeleton } from "@/features/candidate/components/SessionSkeleton";

export default function CandidateSessionPage() {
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
      <CandidateSessionClient />
    </Suspense>
  );
}
