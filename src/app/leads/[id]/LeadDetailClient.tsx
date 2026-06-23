"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  DoorOpen,
  Mail,
  User,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  CardHeader,
  PageHeader,
  Badge,
  IntentDots,
} from "@/components/ui/primitives";
import { StageBadge } from "@/components/ui/badges";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { getLead } from "@/lib/mock/data";
import { formatDate } from "@/lib/utils";

const channelIcon = {
  phone: Phone,
  wechat: MessageCircle,
  visit: DoorOpen,
  sms: Mail,
};

export default function LeadDetailClient({ id }: { id: string }) {
  const { d, tx } = useI18n();
  const lead = getLead(id);

  if (!lead) return notFound();

  const info: { label: string; value: React.ReactNode }[] = [
    { label: d.common.phone, value: lead.phone },
    { label: d.common.grade, value: tx(lead.grade) },
    { label: d.common.source, value: <Badge tone="muted">{d.source[lead.source]}</Badge> },
    {
      label: d.common.cc,
      value: lead.assignedCC ?? <span className="text-orange">{d.leads.assignCC}</span>,
    },
    { label: d.common.intent, value: <IntentDots value={lead.intent} /> },
    { label: d.common.createdAt, value: formatDate(lead.createdAt) },
    { label: d.common.lastContact, value: formatDate(lead.lastContactAt) },
  ];

  return (
    <div>
      <Link
        href="/leads"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-brand"
      >
        <ArrowLeft size={15} />
        {d.leads.title}
      </Link>

      <PageHeader
        title={`${lead.studentName} · ${lead.parentName}`}
        subtitle={lead.id}
        badge={<StageBadge stage={lead.stage} />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_1fr]">
        {/* Info card */}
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
          </dl>
        </Card>

        {/* Follow-up timeline */}
        <Card>
          <CardHeader
            title={d.leads.followUpHistory}
            icon={<MessageCircle size={18} className="text-brand" />}
          />
          {lead.followUps.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-muted">
              {d.leads.noFollow}
            </p>
          ) : (
            <ol className="relative space-y-5 px-6 py-5">
              {lead.followUps.map((f) => {
                const Icon = channelIcon[f.channel];
                return (
                  <li key={f.id} className="relative pl-8">
                    <span className="absolute left-0 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Icon size={13} />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">
                        {d.channel[f.channel]}
                      </span>
                      <span className="text-xs text-muted">
                        {formatDate(f.date)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-700">
                      {tx(f.summary)}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-brand">
                      <ArrowRight size={12} />
                      {d.leads.nextAction}: {tx(f.nextAction)}
                    </p>
                  </li>
                );
              })}
            </ol>
          )}
        </Card>
      </div>
    </div>
  );
}
