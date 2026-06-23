"use client";

import { Badge } from "./primitives";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import type {
  LeadStage,
  TrialStatus,
  StudentStatus,
  AlertLevel,
} from "@/lib/types";

const stageTone: Record<LeadStage, "brand" | "green" | "orange" | "red" | "muted"> = {
  new: "muted",
  assigned: "brand",
  following: "brand",
  trial_booked: "orange",
  trial_done: "orange",
  deal: "green",
  lost: "red",
};

export function StageBadge({ stage }: { stage: LeadStage }) {
  const { d } = useI18n();
  return <Badge tone={stageTone[stage]}>{d.stage[stage]}</Badge>;
}

const trialTone: Record<TrialStatus, "brand" | "green" | "orange" | "red" | "muted"> = {
  booked: "orange",
  scheduled: "brand",
  completed: "green",
  no_show: "red",
};

export function TrialStatusBadge({ status }: { status: TrialStatus }) {
  const { d } = useI18n();
  return <Badge tone={trialTone[status]}>{d.trialStatus[status]}</Badge>;
}

const studentTone: Record<StudentStatus, "green" | "orange" | "muted"> = {
  active: "green",
  renewing: "orange",
  completed: "muted",
};

export function StudentStatusBadge({ status }: { status: StudentStatus }) {
  const { d } = useI18n();
  return <Badge tone={studentTone[status]}>{d.studentStatus[status]}</Badge>;
}

const alertTone: Record<AlertLevel, "green" | "orange" | "red"> = {
  ok: "green",
  warning: "orange",
  urgent: "red",
};

export function AlertBadge({ level }: { level: AlertLevel }) {
  const { d } = useI18n();
  return <Badge tone={alertTone[level]}>{d.alert[level]}</Badge>;
}
