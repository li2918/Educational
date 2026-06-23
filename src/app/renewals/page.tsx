"use client";

import Link from "next/link";
import { BellRing, RefreshCw, Archive, PackagePlus } from "lucide-react";
import {
  Card,
  CardHeader,
  PageHeader,
  Stat,
  Badge,
} from "@/components/ui/primitives";
import { AlertBadge } from "@/components/ui/badges";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { renewals } from "@/lib/mock/data";
import { formatDate, daysUntil, cn } from "@/lib/utils";
import type { AlertLevel } from "@/lib/types";

const columns: { level: AlertLevel; accent: string }[] = [
  { level: "urgent", accent: "border-t-red" },
  { level: "warning", accent: "border-t-orange" },
  { level: "ok", accent: "border-t-green" },
];

export default function RenewalsPage() {
  const { d, tx } = useI18n();

  const pending = renewals.filter((r) => r.status === "pending");
  const urgent = pending.filter((r) => r.alertLevel === "urgent").length;
  const warning = pending.filter((r) => r.alertLevel === "warning").length;
  const completed = renewals.filter((r) => r.status === "completed").length;

  return (
    <div>
      <PageHeader title={d.renewals.title} subtitle={d.renewals.subtitle} />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat
          label={d.alert.urgent}
          value={urgent}
          icon={<BellRing size={20} />}
          tone="red"
        />
        <Stat
          label={d.alert.warning}
          value={warning}
          icon={<BellRing size={20} />}
          tone="orange"
        />
        <Stat
          label={d.renewalStatus.pending}
          value={pending.length}
          icon={<RefreshCw size={20} />}
          tone="brand"
        />
        <Stat
          label={d.studentStatus.completed}
          value={completed}
          icon={<Archive size={20} />}
          tone="green"
        />
      </div>

      {/* Kanban by alert level */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {columns.map(({ level, accent }) => {
          const items = renewals.filter(
            (r) => r.alertLevel === level && r.status === "pending",
          );
          return (
            <Card key={level} className={cn("border-t-4", accent)}>
              <CardHeader
                title={
                  <span className="flex items-center gap-2">
                    <AlertBadge level={level} />
                    <span className="text-sm text-muted">{items.length}</span>
                  </span>
                }
              />
              <div className="space-y-3 p-4">
                {items.length === 0 && (
                  <p className="py-6 text-center text-sm text-muted">
                    {d.common.noData}
                  </p>
                )}
                {items.map((r) => {
                  const days = daysUntil(r.expiryDate);
                  return (
                    <div
                      key={r.studentId}
                      className="rounded-lg border bg-card p-3"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={`/students/${r.studentId}`}
                          className="font-medium hover:text-brand hover:underline"
                        >
                          {r.studentName}
                        </Link>
                        <span className="text-xs text-muted">{r.owner}</span>
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-muted">
                        <span>
                          {d.renewals.remainingHours}:{" "}
                          <span className="font-medium text-slate-700">
                            {r.remainingHours}
                          </span>
                        </span>
                        <span>
                          {d.renewals.daysLeft}:{" "}
                          <span
                            className={cn(
                              "font-medium",
                              days <= 7 ? "text-red" : "text-slate-700",
                            )}
                          >
                            {days}
                          </span>
                        </span>
                        <span className="col-span-2">
                          {d.renewals.expiry}: {formatDate(r.expiryDate)}
                        </span>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <button className="flex flex-1 items-center justify-center gap-1 rounded-md bg-brand px-2 py-1.5 text-xs font-medium text-white hover:opacity-90">
                          <PackagePlus size={13} />
                          {d.renewals.renew}
                        </button>
                        <button className="flex items-center justify-center gap-1 rounded-md border px-2 py-1.5 text-xs font-medium text-muted hover:bg-slate-50">
                          <Archive size={13} />
                          {d.renewals.complete}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>

      <p className="mt-4 flex items-center gap-1.5 text-xs text-muted">
        <BellRing size={13} />
        {tx({
          zh: "系统自动预警 · 演示数据，按钮为静态占位",
          en: "Auto alerts · demo data, buttons are static placeholders",
        })}
      </p>
    </div>
  );
}
