/**
 * Domain model for the TwoMoreSteps Academy business workflow.
 * Mirrors the flowchart: acquisition → conversion → service → renewal/completion.
 */

/** A bilingual label pair used throughout mock data. */
export interface BiText {
  zh: string;
  en: string;
}

/** Lifecycle stage of a sales lead (获客 → 转化). */
export type LeadStage =
  | "new" // 线索录入
  | "assigned" // 主管分配 CC
  | "following" // CC 跟进
  | "trial_booked" // 试听预约
  | "trial_done" // 试听结果
  | "deal" // 成交
  | "lost"; // 流失

/** Channel a lead came from (市场获客). */
export type LeadSource =
  | "online_ad"
  | "referral"
  | "offline_event"
  | "walk_in"
  | "social";

export interface FollowUp {
  id: string;
  date: string; // ISO
  channel: "phone" | "wechat" | "visit" | "sms";
  summary: BiText;
  nextAction: BiText;
}

export interface Lead {
  id: string;
  studentName: string;
  parentName: string;
  phone: string;
  grade: BiText;
  source: LeadSource;
  stage: LeadStage;
  assignedCC: string | null; // course consultant name
  intent: 1 | 2 | 3 | 4 | 5; // 意向度
  createdAt: string;
  lastContactAt: string;
  followUps: FollowUp[];
}

/** Trial class lifecycle (试听预约 → 排课 → 结果). */
export type TrialStatus = "booked" | "scheduled" | "completed" | "no_show";

export interface Trial {
  id: string;
  leadId: string;
  studentName: string;
  subject: BiText;
  teacher: string;
  classroom: string;
  scheduledAt: string; // ISO datetime
  status: TrialStatus;
  result?: "interested" | "neutral" | "declined";
}

/** Student lifecycle after a deal (服务 → 续费/结课). */
export type StudentStatus = "active" | "renewing" | "completed";

export interface TeachingEvent {
  id: string;
  type: "test" | "visit" | "parent_meeting" | "service";
  date: string;
  title: BiText;
  detail: BiText;
}

export interface Student {
  id: string;
  name: string;
  parentName: string;
  phone: string;
  grade: BiText;
  subjects: BiText[];
  enrollDate: string;
  contractAmount: number;
  packageHours: number;
  consumedHours: number;
  homeroom: string; // 班主任
  status: StudentStatus;
  teachingPlan: BiText;
  events: TeachingEvent[];
}

/** Renewal alert level for the early-warning board. */
export type AlertLevel = "ok" | "warning" | "urgent";

export interface Renewal {
  studentId: string;
  studentName: string;
  remainingHours: number;
  expiryDate: string;
  alertLevel: AlertLevel;
  status: "pending" | "renewed" | "completed";
  owner: string; // responsible CC / homeroom
}
