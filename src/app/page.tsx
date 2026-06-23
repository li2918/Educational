"use client";

import Link from "next/link";
import {
  ClipboardList,
  TrendingUp,
  GraduationCap,
  BellRing,
  Wallet,
  ChevronRight,
  Phone,
  MessageCircle,
  DoorOpen,
  Mail,
} from "lucide-react";
import {
  Card,
  CardHeader,
  Stat,
  PageHeader,
  Badge,
} from "@/components/ui/primitives";
import { AlertBadge, TrialStatusBadge } from "@/components/ui/badges";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import {
  leads,
  students,
  trials,
  renewals,
  funnelCounts,
} from "@/lib/mock/data";
import { formatCNY, formatDate } from "@/lib/utils";

const channelIcon = {
  phone: Phone,
  wechat: MessageCircle,
  visit: DoorOpen,
  sms: Mail,
};

export default function DashboardPage() {
  const { d, tx } = useI18n();

  const activeLeads = leads.filter(
    (l) => l.stage !== "deal" && l.stage !== "lost",
  ).length;
  const closed = leads.filter((l) => l.stage === "deal").length;
  const decided = leads.filter(
    (l) => l.stage === "deal" || l.stage === "lost",
  ).length;
  const conversion = decided ? Math.round((closed / decided) * 100) : 0;
  const activeStudents = students.filter((s) => s.status !== "completed").length;
  const alerts = renewals.filter(
    (r) => r.status === "pending" && r.alertLevel !== "ok",
  );
  const revenue = students.reduce((sum, s) => sum + s.contractAmount, 0);

  const funnel = funnelCounts();
  const funnelMax = Math.max(...funnel.map((f) => f.count), 1);

  const recentFollowUps = leads
    .flatMap((l) => l.followUps.map((f) => ({ lead: l, follow: f })))
    .sort((a, b) => (a.follow.date < b.follow.date ? 1 : -1))
    .slice(0, 4);

  const upcomingTrials = trials
    .filter((t) => t.status === "booked" || t.status === "scheduled")
    .sort((a, b) => (a.scheduledAt < b.scheduledAt ? -1 : 1));

  return (
    <div>
      <PageHeader title={d.dashboard.title} subtitle={d.dashboard.subtitle} />

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <Stat
          label={d.dashboard.kpiLeads}
          value={activeLeads}
          icon={<ClipboardList size={20} />}
          tone="brand"
        />
        <Stat
          label={d.dashboard.kpiConversion}
          value={`${conversion}%`}
          icon={<TrendingUp size={20} />}
          tone="green"
        />
        <Stat
          label={d.dashboard.kpiStudents}
          value={activeStudents}
          icon={<GraduationCap size={20} />}
          tone="brand"
        />
        <Stat
          label={d.dashboard.kpiRenewal}
          value={alerts.length}
          icon={<BellRing size={20} />}
          tone="orange"
        />
        <Stat
          label={d.dashboard.kpiRevenue}
          value={formatCNY(revenue)}
          icon={<Wallet size={20} />}
          tone="green"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Funnel */}
        <Card className="lg:col-span-2">
          <CardHeader
            title={d.dashboard.funnel}
            icon={<TrendingUp size={18} className="text-brand" />}
          />
          <div className="space-y-3 p-5">
            {funnel.map((f) => (
              <div key={f.stage} className="flex items-center gap-3">
                <div className="w-24 shrink-0 text-sm text-muted">
                  {d.stage[f.stage]}
                </div>
                <div className="h-7 flex-1 rounded-md bg-slate-100">
                  <div
                    className="flex h-7 items-center justify-end rounded-md bg-brand px-2 text-xs font-medium text-white"
                    style={{
                      width: `${Math.max((f.count / funnelMax) * 100, 8)}%`,
                    }}
                  >
                    {f.count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Renewal alerts */}
        <Card>
          <CardHeader
            title={d.dashboard.renewalAlerts}
            icon={<BellRing size={18} className="text-orange" />}
            action={
              <Link
                href="/renewals"
                className="flex items-center text-xs font-medium text-brand hover:underline"
              >
                {d.dashboard.viewAll}
                <ChevronRight size={14} />
              </Link>
            }
          />
          <ul className="divide-y">
            {alerts.map((r) => (
              <li
                key={r.studentId}
                className="flex items-center justify-between px-5 py-3"
              >
                <div>
                  <Link
                    href={`/students/${r.studentId}`}
                    className="font-medium hover:text-brand hover:underline"
                  >
                    {r.studentName}
                  </Link>
                  <div className="text-xs text-muted">
                    {d.renewals.remainingHours}: {r.remainingHours} ·{" "}
                    {formatDate(r.expiryDate)}
                  </div>
                </div>
                <AlertBadge level={r.alertLevel} />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent follow-ups */}
        <Card>
          <CardHeader
            title={d.dashboard.recentFollowUps}
            icon={<MessageCircle size={18} className="text-brand" />}
            action={
              <Link
                href="/leads"
                className="flex items-center text-xs font-medium text-brand hover:underline"
              >
                {d.dashboard.viewAll}
                <ChevronRight size={14} />
              </Link>
            }
          />
          <ul className="divide-y">
            {recentFollowUps.map(({ lead, follow }) => {
              const Icon = channelIcon[follow.channel];
              return (
                <li key={follow.id} className="flex gap-3 px-5 py-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Icon size={15} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/leads/${lead.id}`}
                        className="font-medium hover:text-brand hover:underline"
                      >
                        {lead.studentName}
                      </Link>
                      <span className="text-xs text-muted">
                        {formatDate(follow.date)}
                      </span>
                    </div>
                    <p className="truncate text-sm text-slate-600">
                      {tx(follow.summary)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        {/* Upcoming trials */}
        <Card>
          <CardHeader
            title={d.dashboard.todayTrials}
            icon={<GraduationCap size={18} className="text-green" />}
            action={
              <Link
                href="/trials"
                className="flex items-center text-xs font-medium text-brand hover:underline"
              >
                {d.dashboard.viewAll}
                <ChevronRight size={14} />
              </Link>
            }
          />
          <ul className="divide-y">
            {upcomingTrials.map((t) => (
              <li
                key={t.id}
                className="flex items-center justify-between px-5 py-3"
              >
                <div>
                  <div className="font-medium">{t.studentName}</div>
                  <div className="text-xs text-muted">
                    {tx(t.subject)} · {t.teacher} · {t.classroom}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted">
                    {t.scheduledAt.replace("T", " ")}
                  </div>
                  <TrialStatusBadge status={t.status} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Phase legend */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            ["acquire", "acquireDesc", "brand"],
            ["convert", "convertDesc", "orange"],
            ["serve", "serveDesc", "green"],
            ["renew", "renewDesc", "red"],
          ] as const
        ).map(([k, desc, tone], i) => (
          <Card key={k} className="p-4">
            <div className="flex items-center gap-2">
              <Badge tone={tone}>{i + 1}</Badge>
              <span className="font-semibold">{d.phases[k]}</span>
            </div>
            <p className="mt-2 text-xs text-muted">{d.phases[desc]}</p>
          </Card>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        {tx({
          zh: "演示数据，仅用于静态原型展示",
          en: "Demo data for static prototype only",
        })}
      </p>
    </div>
  );
}
