import type { BiText } from "@/lib/types";

export type FlowPhase = "acquire" | "convert" | "serve" | "renew";

export interface FlowNode {
  id: string;
  phase: FlowPhase;
  title: BiText;
  desc: BiText;
  /** Optional link into a working module of the prototype. */
  href?: string;
  /** Decision branch node rendered as a diamond. */
  kind?: "step" | "decision";
  note?: BiText;
}

/** The full business workflow from the flowchart, in order. */
export const flowNodes: FlowNode[] = [
  {
    id: "market",
    phase: "acquire",
    title: { zh: "市场获客", en: "Market acquisition" },
    desc: {
      zh: "通过线上线下渠道获取潜在客户",
      en: "Acquire prospects via online & offline channels",
    },
  },
  {
    id: "lead",
    phase: "acquire",
    title: { zh: "线索录入 (Lead)", en: "Lead entry" },
    desc: {
      zh: "市场/课程顾问录入潜在客户信息到系统",
      en: "Marketing/CC enters prospect info into the system",
    },
    href: "/leads",
  },
  {
    id: "assign",
    phase: "convert",
    title: { zh: "主管分配 CC", en: "Manager assigns CC" },
    desc: {
      zh: "主管将线索分配给合适的课程顾问 (CC)",
      en: "Manager routes the lead to a suitable consultant",
    },
    href: "/leads",
  },
  {
    id: "follow",
    phase: "convert",
    title: { zh: "CC 跟进", en: "CC follow-up" },
    desc: {
      zh: "CC 联系家长，沟通需求，记录跟进情况",
      en: "CC contacts parents, captures needs and follow-ups",
    },
    href: "/leads",
  },
  {
    id: "trial_book",
    phase: "convert",
    title: { zh: "试听预约", en: "Trial booking" },
    desc: {
      zh: "CC 与家长预约试听课时间",
      en: "CC books a trial-class time with the parent",
    },
    href: "/trials",
  },
  {
    id: "trial_sched",
    phase: "convert",
    title: { zh: "试听排课", en: "Trial scheduling" },
    desc: {
      zh: "教务安排试听老师、时间和教室",
      en: "Academic affairs assigns teacher, time and classroom",
    },
    href: "/trials",
  },
  {
    id: "trial_result",
    phase: "convert",
    title: { zh: "试听结果", en: "Trial result" },
    desc: { zh: "试听课结束后记录试听结果", en: "Record the trial-class outcome" },
    href: "/trials",
  },
  {
    id: "decision_deal",
    phase: "convert",
    kind: "decision",
    title: { zh: "成交 / 未成交", en: "Closed / Not closed" },
    desc: {
      zh: "未成交线索由 CC 持续跟进，直至成交或流失，形成闭环",
      en: "Unclosed leads are nurtured until they convert or churn",
    },
  },
  {
    id: "profile",
    phase: "serve",
    title: { zh: "学员建档", en: "Student onboarding" },
    desc: {
      zh: "创建学员档案，记录学员及家长信息",
      en: "Create the student profile with student & parent info",
    },
    href: "/students",
  },
  {
    id: "contract",
    phase: "serve",
    title: { zh: "缴费签约", en: "Payment & contract" },
    desc: {
      zh: "家长缴费，签订协议，完成报名",
      en: "Parent pays, signs the agreement, enrolls",
    },
    href: "/students",
  },
  {
    id: "start",
    phase: "serve",
    title: { zh: "正式课启动", en: "Course kickoff" },
    desc: { zh: "启动学员正式课程服务", en: "Activate the formal course service" },
  },
  {
    id: "seminar",
    phase: "serve",
    title: { zh: "首课研讨会", en: "First-class seminar" },
    desc: {
      zh: "CC、班主任、老师参与首课研讨会",
      en: "CC, homeroom & teacher align in a kickoff seminar",
    },
  },
  {
    id: "plan",
    phase: "serve",
    title: { zh: "教学计划制定", en: "Teaching plan" },
    desc: {
      zh: "根据学员情况制定个性化教学计划",
      en: "Build a personalized teaching plan",
    },
    href: "/students",
  },
  {
    id: "cycle",
    phase: "serve",
    title: { zh: "正式课程周期", en: "Course cycle" },
    desc: {
      zh: "测试、回访、家长会、日常教学服务循环进行",
      en: "Tests, check-ins, parent meetings & daily service",
    },
    href: "/students",
  },
  {
    id: "renewal_alert",
    phase: "renew",
    title: { zh: "续费预警管理", en: "Renewal early-warning" },
    desc: { zh: "系统自动预警，提醒续费", en: "System auto-alerts to prompt renewal" },
    href: "/renewals",
  },
  {
    id: "decision_renew",
    phase: "renew",
    kind: "decision",
    title: { zh: "续费 / 结课", en: "Renew / Complete" },
    desc: {
      zh: "续费则购买新课包进入新周期；结课则完成归档",
      en: "Renew into a new package, or archive on completion",
    },
  },
  {
    id: "archive",
    phase: "renew",
    title: { zh: "结课归档", en: "Completion & archive" },
    desc: { zh: "完成结课，归档学员资料", en: "Finish the course, archive records" },
  },
];
