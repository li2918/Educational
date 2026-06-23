"use client";

import { useState } from "react";
import Link from "next/link";
import { ClipboardList, Plus, ChevronRight } from "lucide-react";
import {
  PageHeader,
  DataTable,
  Th,
  Td,
  Badge,
  IntentDots,
} from "@/components/ui/primitives";
import { StageBadge } from "@/components/ui/badges";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { leads } from "@/lib/mock/data";
import type { LeadStage, LeadSource } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const STAGES: LeadStage[] = [
  "new",
  "assigned",
  "following",
  "trial_booked",
  "trial_done",
  "deal",
  "lost",
];
const SOURCES: LeadSource[] = [
  "online_ad",
  "referral",
  "offline_event",
  "walk_in",
  "social",
];

export default function LeadsPage() {
  const { d, tx } = useI18n();
  const [stage, setStage] = useState<LeadStage | "all">("all");
  const [source, setSource] = useState<LeadSource | "all">("all");

  const filtered = leads.filter(
    (l) =>
      (stage === "all" || l.stage === stage) &&
      (source === "all" || l.source === source),
  );

  return (
    <div>
      <PageHeader
        title={d.leads.title}
        subtitle={d.leads.subtitle}
        badge={
          <button className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-sm font-medium text-white hover:opacity-90">
            <Plus size={16} />
            {d.leads.newLead}
          </button>
        }
      />

      {/* Filters */}
      <div className="mb-4 flex flex-wrap gap-4">
        <FilterGroup
          label={d.leads.filterStage}
          value={stage}
          onChange={(v) => setStage(v as LeadStage | "all")}
          options={STAGES.map((s) => ({ value: s, label: d.stage[s] }))}
          allLabel={d.common.all}
        />
        <FilterGroup
          label={d.leads.filterSource}
          value={source}
          onChange={(v) => setSource(v as LeadSource | "all")}
          options={SOURCES.map((s) => ({ value: s, label: d.source[s] }))}
          allLabel={d.common.all}
        />
      </div>

      <DataTable>
        <thead>
          <tr>
            <Th>{tx({ zh: "学员 / 家长", en: "Student / Parent" })}</Th>
            <Th>{d.common.grade}</Th>
            <Th>{d.common.source}</Th>
            <Th>{d.common.stage}</Th>
            <Th>{d.common.cc}</Th>
            <Th>{d.common.intent}</Th>
            <Th>{d.common.lastContact}</Th>
            <Th> </Th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((l) => (
            <tr
              key={l.id}
              className="border-t transition-colors hover:bg-brand-soft/40"
            >
              <Td>
                <Link
                  href={`/leads/${l.id}`}
                  className="font-medium text-slate-900 hover:text-brand hover:underline"
                >
                  {l.studentName}
                </Link>
                <div className="text-xs text-muted">
                  {l.parentName} · {l.phone}
                </div>
              </Td>
              <Td className="text-slate-600">{tx(l.grade)}</Td>
              <Td>
                <Badge tone="muted">{d.source[l.source]}</Badge>
              </Td>
              <Td>
                <StageBadge stage={l.stage} />
              </Td>
              <Td className="text-slate-600">
                {l.assignedCC ?? (
                  <span className="text-orange">{d.leads.assignCC}</span>
                )}
              </Td>
              <Td>
                <IntentDots value={l.intent} />
              </Td>
              <Td className="text-slate-600">{formatDate(l.lastContactAt)}</Td>
              <Td>
                <Link href={`/leads/${l.id}`} className="text-brand">
                  <ChevronRight size={16} />
                </Link>
              </Td>
            </tr>
          ))}
        </tbody>
      </DataTable>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
        <ClipboardList size={13} />
        {filtered.length} {d.common.records}
      </p>
    </div>
  );
}

function FilterGroup({
  label,
  value,
  onChange,
  options,
  allLabel,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  allLabel: string;
}) {
  const all = [{ value: "all", label: allLabel }, ...options];
  return (
    <div>
      <div className="mb-1.5 text-xs font-medium text-muted">{label}</div>
      <div className="flex flex-wrap gap-1.5">
        {all.map((o) => (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={
              "rounded-full px-3 py-1 text-xs font-medium transition-colors " +
              (value === o.value
                ? "bg-brand text-white"
                : "bg-card border text-slate-600 hover:bg-brand-soft hover:text-brand")
            }
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
