"use client";

import {
  ShieldCheck,
  Users,
  Clock,
  UserPlus,
  CalendarClock,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { StatCard } from "@/common/components/StatCard";
import {
  ActivityItem,
  ActivityList,
  type ActivityTone,
} from "@/common/components/ActivityItem";
import { DashboardLayout } from "@/common/layout/DashboardLayout";



const PLACEHOLDER_STATS = {
  roles: 0,
  candidates: 0,
  pending: 0,
};

interface ActivityRow {
  id: string;
  title: string;
  description?: string;
  icon: typeof UserPlus;
  tone: ActivityTone;
  timestamp: string;
}

const PLACEHOLDER_ACTIVITIES: ActivityRow[] = [
  {
    id: "1",
    title: "New application received",
    description: "Jane Doe applied for Senior Engineer",
    icon: UserPlus,
    tone: "blue",
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    title: "Interview scheduled",
    description: "John Smith · Round 2 · Video call",
    icon: CalendarClock,
    tone: "purple",
    timestamp: "5 hours ago",
  },
  {
    id: "3",
    title: "Evaluation completed",
    description: "Alice Johnson scored 8.5 / 10",
    icon: CheckCircle2,
    tone: "green",
    timestamp: "1 day ago",
  },
  {
    id: "4",
    title: "Application status updated",
    description: "Mark Lee moved to Rejected",
    icon: RotateCcw,
    tone: "amber",
    timestamp: "2 days ago",
  },
];



export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Welcome back!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Roles"
          value={PLACEHOLDER_STATS.roles}
          icon={ShieldCheck}
          tone="blue"
          href="/hr/roles"
        />
        <StatCard
          label="Candidates"
          value={PLACEHOLDER_STATS.candidates}
          icon={Users}
          tone="green"
          href="/hr/candidates"
        />
        <StatCard
          label="Pending Evals"
          value={PLACEHOLDER_STATS.pending}
          icon={Clock}
          tone="amber"
        />
      </div>

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
          Recent Activities
        </h2>

        <ActivityList>
          {PLACEHOLDER_ACTIVITIES.map((activity) => (
            <ActivityItem
              key={activity.id}
              title={activity.title}
              description={activity.description}
              icon={activity.icon}
              tone={activity.tone}
              timestamp={activity.timestamp}
            />
          ))}
        </ActivityList>
      </div>


    </DashboardLayout>
  );
}
