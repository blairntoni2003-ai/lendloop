"use client";
import type { ReactNode } from "react";
import type { Doc } from "@/convex/_generated/dataModel";
import { STATUS_LABELS, daysSince, formatDate } from "./constants";
export function LoanCard({
loan,
toolName,
who,
children,
}: {
loan: Doc<"loans">;
toolName: string;
who: string;
children?: ReactNode;
}) {
return (
<li className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
<div className="flex items-start justify-between gap-2">
<p className="font-semibold text-slate-900">{toolName}</p>
<span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
{STATUS_LABELS[loan.status]}
</span>
</div>
<p className="mt-1 text-sm text-slate-500">
Du {formatDate(loan.startDate)} au {formatDate(loan.endDate)}
</p>
<p className="text-sm text-slate-500">{who}</p>
{loan.reminderSent && loan.reminderSentAt !== undefined && (
<p className="mt-2 text-xs font-medium text-amber-700">
Rappel envoye il y a {daysSince(loan.reminderSentAt)} jour(s)
</p>
)}
{children && <div className="mt-3 flex flex-wrap gap-2">{children}</div>}
</li>
);
}
export function ActionButton({
tone,
onClick,
children,
}: {
tone: "primary" | "danger";
onClick: () => void;
children: ReactNode;
}) {
const style =
tone === "primary"
? "bg-blue-600 text-white hover:bg-blue-700"
: "bg-red-50 text-red-600 hover:bg-red-100";
return (
<button onClick={onClick} className={"flex-1 rounded-xl px-3 py-2 text-sm font-medium " + style}>
{children}
</button>
);
}
