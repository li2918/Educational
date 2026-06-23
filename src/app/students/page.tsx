"use client";

import Link from "next/link";
import { GraduationCap, ChevronRight } from "lucide-react";
import {
  PageHeader,
  DataTable,
  Th,
  Td,
  Badge,
} from "@/components/ui/primitives";
import { StudentStatusBadge } from "@/components/ui/badges";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { students } from "@/lib/mock/data";
import { formatCNY, formatDate, cn } from "@/lib/utils";

export default function StudentsPage() {
  const { d, tx } = useI18n();

  return (
    <div>
      <PageHeader title={d.students.title} subtitle={d.students.subtitle} />

      <DataTable>
        <thead>
          <tr>
            <Th>{tx({ zh: "学员 / 家长", en: "Student / Parent" })}</Th>
            <Th>{d.common.grade}</Th>
            <Th>{d.students.subjects}</Th>
            <Th>{d.common.homeroom}</Th>
            <Th>{d.students.hours}</Th>
            <Th>{d.students.contract}</Th>
            <Th>{d.common.status}</Th>
            <Th> </Th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => {
            const remaining = s.packageHours - s.consumedHours;
            const pct = Math.round((s.consumedHours / s.packageHours) * 100);
            return (
              <tr
                key={s.id}
                className="border-t transition-colors hover:bg-brand-soft/40"
              >
                <Td>
                  <Link
                    href={`/students/${s.id}`}
                    className="font-medium text-slate-900 hover:text-brand hover:underline"
                  >
                    {s.name}
                  </Link>
                  <div className="text-xs text-muted">
                    {s.parentName} · {formatDate(s.enrollDate)}
                  </div>
                </Td>
                <Td className="text-slate-600">{tx(s.grade)}</Td>
                <Td>
                  <div className="flex gap-1">
                    {s.subjects.map((sub) => (
                      <Badge key={sub.en} tone="brand">
                        {tx(sub)}
                      </Badge>
                    ))}
                  </div>
                </Td>
                <Td className="text-slate-600">{s.homeroom}</Td>
                <Td>
                  <div className="w-32">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted">
                        {d.students.remaining}: {remaining}
                      </span>
                      <span className="text-muted">{pct}%</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-slate-100">
                      <div
                        className={cn(
                          "h-1.5 rounded-full",
                          remaining <= 12 ? "bg-orange" : "bg-green",
                        )}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </Td>
                <Td className="font-medium">{formatCNY(s.contractAmount)}</Td>
                <Td>
                  <StudentStatusBadge status={s.status} />
                </Td>
                <Td>
                  <Link href={`/students/${s.id}`} className="text-brand">
                    <ChevronRight size={16} />
                  </Link>
                </Td>
              </tr>
            );
          })}
        </tbody>
      </DataTable>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
        <GraduationCap size={13} />
        {students.length} {d.common.records}
      </p>
    </div>
  );
}
