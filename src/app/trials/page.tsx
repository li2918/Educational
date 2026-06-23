"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarClock } from "lucide-react";
import {
  PageHeader,
  DataTable,
  Th,
  Td,
  Badge,
} from "@/components/ui/primitives";
import { TrialStatusBadge } from "@/components/ui/badges";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { trials } from "@/lib/mock/data";
import type { TrialStatus } from "@/lib/types";

const STATUSES: TrialStatus[] = ["booked", "scheduled", "completed", "no_show"];

const resultTone = {
  interested: "green",
  neutral: "orange",
  declined: "red",
} as const;

export default function TrialsPage() {
  const { d, tx } = useI18n();
  const [status, setStatus] = useState<TrialStatus | "all">("all");

  const filtered = trials
    .filter((t) => status === "all" || t.status === status)
    .sort((a, b) => (a.scheduledAt < b.scheduledAt ? -1 : 1));

  return (
    <div>
      <PageHeader title={d.trials.title} subtitle={d.trials.subtitle} />

      <div className="mb-4">
        <div className="mb-1.5 text-xs font-medium text-muted">
          {d.trials.filterStatus}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[{ value: "all", label: d.common.all }, ...STATUSES.map((s) => ({ value: s, label: d.trialStatus[s] }))].map(
            (o) => (
              <button
                key={o.value}
                onClick={() => setStatus(o.value as TrialStatus | "all")}
                className={
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors " +
                  (status === o.value
                    ? "bg-brand text-white"
                    : "bg-card border text-slate-600 hover:bg-brand-soft hover:text-brand")
                }
              >
                {o.label}
              </button>
            ),
          )}
        </div>
      </div>

      <DataTable>
        <thead>
          <tr>
            <Th>{tx({ zh: "学员", en: "Student" })}</Th>
            <Th>{d.common.subject}</Th>
            <Th>{d.common.teacher}</Th>
            <Th>{d.common.classroom}</Th>
            <Th>{d.common.time}</Th>
            <Th>{d.common.status}</Th>
            <Th>{d.common.result}</Th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((t) => (
            <tr
              key={t.id}
              className="border-t transition-colors hover:bg-brand-soft/40"
            >
              <Td>
                <Link
                  href={`/leads/${t.leadId}`}
                  className="font-medium text-slate-900 hover:text-brand hover:underline"
                >
                  {t.studentName}
                </Link>
              </Td>
              <Td className="text-slate-600">{tx(t.subject)}</Td>
              <Td className="text-slate-600">{t.teacher}</Td>
              <Td className="text-slate-600">{t.classroom}</Td>
              <Td className="text-slate-600">
                {t.scheduledAt.replace("T", " ")}
              </Td>
              <Td>
                <TrialStatusBadge status={t.status} />
              </Td>
              <Td>
                {t.result ? (
                  <Badge tone={resultTone[t.result]}>
                    {d.trialResult[t.result]}
                  </Badge>
                ) : (
                  <span className="text-muted">—</span>
                )}
              </Td>
            </tr>
          ))}
        </tbody>
      </DataTable>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
        <CalendarClock size={13} />
        {filtered.length} {d.common.records}
      </p>
    </div>
  );
}
