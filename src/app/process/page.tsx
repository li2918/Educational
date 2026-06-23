"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ExternalLink, Info, RefreshCw } from "lucide-react";
import { Card, PageHeader, Badge } from "@/components/ui/primitives";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { flowNodes, type FlowNode, type FlowPhase } from "@/lib/mock/flow";
import { cn } from "@/lib/utils";

const phaseTone: Record<FlowPhase, "brand" | "orange" | "green" | "red"> = {
  acquire: "brand",
  convert: "orange",
  serve: "green",
  renew: "red",
};

const phaseBorder: Record<FlowPhase, string> = {
  acquire: "border-l-brand",
  convert: "border-l-orange",
  serve: "border-l-green",
  renew: "border-l-red",
};

export default function ProcessPage() {
  const { d, tx, locale } = useI18n();
  const [selected, setSelected] = useState<FlowNode>(flowNodes[0]);

  return (
    <div>
      <PageHeader
        title={d.process.title}
        subtitle={d.process.subtitle}
        badge={
          <Badge tone="brand">
            <Info size={13} />
            {d.process.clickHint}
          </Badge>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        {/* Flow column */}
        <div className="flex flex-col items-stretch">
          {flowNodes.map((node, i) => (
            <div key={node.id} className="flex flex-col items-center">
              <button
                onClick={() => setSelected(node)}
                className={cn(
                  "w-full max-w-xl text-left transition-all",
                  node.kind === "decision" && "max-w-md",
                )}
              >
                {node.kind === "decision" ? (
                  <DecisionNode node={node} active={selected.id === node.id} />
                ) : (
                  <StepNode node={node} active={selected.id === node.id} />
                )}
              </button>
              {i < flowNodes.length - 1 && (
                <ArrowDown size={18} className="my-1.5 text-slate-300" />
              )}
            </div>
          ))}

          {/* Loop-back legend */}
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
            <RefreshCw size={13} />
            {d.process.note}
          </div>
        </div>

        {/* Detail panel */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <Card className={cn("border-l-4 p-5", phaseBorder[selected.phase])}>
            <Badge tone={phaseTone[selected.phase]}>
              {d.phases[selected.phase]}
            </Badge>
            <h3 className="mt-3 text-lg font-bold">{tx(selected.title)}</h3>
            <p className="mt-2 text-sm text-slate-600">{tx(selected.desc)}</p>
            {selected.href && (
              <Link
                href={selected.href}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                {locale === "zh" ? "进入对应模块" : "Open module"}
                <ExternalLink size={14} />
              </Link>
            )}
          </Card>

          {/* Phase summary */}
          <Card className="mt-4 p-5">
            <div className="text-sm font-semibold">
              {locale === "zh" ? "四大阶段" : "Four phases"}
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              {(["acquire", "convert", "serve", "renew"] as const).map(
                (p, i) => (
                  <li key={p} className="flex items-center gap-2">
                    <Badge tone={phaseTone[p]}>{i + 1}</Badge>
                    <span className="text-slate-600">{d.phases[p]}</span>
                  </li>
                ),
              )}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StepNode({ node, active }: { node: FlowNode; active: boolean }) {
  const { tx } = useI18n();
  return (
    <div
      className={cn(
        "rounded-xl border bg-card px-5 py-3.5 shadow-sm transition-all",
        "border-l-4",
        phaseBorder[node.phase],
        active
          ? "ring-2 ring-brand ring-offset-1"
          : "hover:shadow-md hover:-translate-y-0.5",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold">{tx(node.title)}</span>
        {node.href && <ExternalLink size={14} className="text-muted" />}
      </div>
      <p className="mt-0.5 text-xs text-muted">{tx(node.desc)}</p>
    </div>
  );
}

function DecisionNode({ node, active }: { node: FlowNode; active: boolean }) {
  const { tx } = useI18n();
  return (
    <div
      className={cn(
        "mx-auto rounded-full border-2 px-6 py-2.5 text-center font-semibold shadow-sm transition-all",
        node.phase === "convert"
          ? "border-orange bg-orange-soft text-orange"
          : "border-red bg-red-soft text-red",
        active && "ring-2 ring-offset-1 ring-orange",
      )}
    >
      {tx(node.title)}
    </div>
  );
}
