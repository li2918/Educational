"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  User,
  ClipboardCheck,
  Phone,
  Users,
  BookOpen,
  CalendarCheck,
} from "lucide-react";
import {
  Card,
  CardHeader,
  PageHeader,
  Badge,
} from "@/components/ui/primitives";
import { StudentStatusBadge } from "@/components/ui/badges";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { getStudent } from "@/lib/mock/data";
import { formatCNY, formatDate, cn } from "@/lib/utils";
import type { TeachingEvent } from "@/lib/types";

const eventIcon: Record<TeachingEvent["type"], typeof ClipboardCheck> = {
  test: ClipboardCheck,
  visit: Phone,
  parent_meeting: Users,
  service: BookOpen,
};

const eventTone: Record<TeachingEvent["type"], "brand" | "green" | "orange"> = {
  test: "brand",
  visit: "green",
  parent_meeting: "orange",
  service: "green",
};

export default function StudentDetailClient({ id }: { id: string }) {
  const { d, tx } = useI18n();
  const s = getStudent(id);

  if (!s) return notFound();

  const remaining = s.packageHours - s.consumedHours;
  const pct = Math.round((s.consumedHours / s.packageHours) * 100);

  const info: { label: string; value: React.ReactNode }[] = [
    { label: d.common.phone, value: s.phone },
    { label: d.common.grade, value: tx(s.grade) },
    { label: d.common.homeroom, value: s.homeroom },
    { label: d.students.enrollDate, value: formatDate(s.enrollDate) },
    { label: d.students.contract, value: formatCNY(s.contractAmount) },
  ];

  return (
    <div>
      <Link
        href="/students"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-brand"
      >
        <ArrowLeft size={15} />
        {d.students.title}
      </Link>

      <PageHeader
        title={`${s.name} · ${s.parentName}`}
        subtitle={s.id}
        badge={<StudentStatusBadge status={s.status} />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_1fr]">
        <div className="space-y-6">
          {/* Info */}
          <Card>
            <CardHeader
              title={d.common.detail}
              icon={<User size={18} className="text-brand" />}
            />
            <dl className="divide-y">
              {info.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between px-5 py-2.5 text-sm"
                >
                  <dt className="text-muted">{row.label}</dt>
                  <dd className="font-medium">{row.value}</dd>
                </div>
              ))}
              <div className="px-5 py-2.5 text-sm">
                <dt className="text-muted">{d.students.subjects}</dt>
                <dd className="mt-1.5 flex gap-1">
                  {s.subjects.map((sub) => (
                    <Badge key={sub.en} tone="brand">
                      {tx(sub)}
                    </Badge>
                  ))}
                </dd>
              </div>
            </dl>
          </Card>

          {/* Hours */}
          <Card className="p-5">
            <div className="text-sm font-semibold">{d.students.hours}</div>
            <div className="mt-3 flex items-end justify-between text-sm">
              <span className="text-muted">
                {d.students.consumed}: {s.consumedHours}
              </span>
              <span
                className={cn(
                  "font-semibold",
                  remaining <= 12 ? "text-orange" : "text-green",
                )}
              >
                {d.students.remaining}: {remaining}
              </span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-100">
              <div
                className={cn(
                  "h-2 rounded-full",
                  remaining <= 12 ? "bg-orange" : "bg-green",
                )}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-1 text-right text-xs text-muted">
              {s.consumedHours}/{s.packageHours} ({pct}%)
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Teaching plan */}
          <Card>
            <CardHeader
              title={d.students.teachingPlan}
              icon={<BookOpen size={18} className="text-green" />}
            />
            <p className="px-5 py-4 text-sm text-slate-700">
              {tx(s.teachingPlan)}
            </p>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader
              title={d.students.timeline}
              icon={<CalendarCheck size={18} className="text-brand" />}
            />
            <ol className="space-y-5 px-6 py-5">
              {s.events
                .slice()
                .sort((a, b) => (a.date < b.date ? 1 : -1))
                .map((e) => {
                  const Icon = eventIcon[e.type];
                  return (
                    <li key={e.id} className="relative pl-9">
                      <span className="absolute left-0 top-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <Icon size={14} />
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={eventTone[e.type]}>
                          {d.eventType[e.type]}
                        </Badge>
                        <span className="font-medium">{tx(e.title)}</span>
                        <span className="text-xs text-muted">
                          {formatDate(e.date)}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-600">
                        {tx(e.detail)}
                      </p>
                    </li>
                  );
                })}
            </ol>
          </Card>
        </div>
      </div>
    </div>
  );
}
