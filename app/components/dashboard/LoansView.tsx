"use client";
import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { ActionButton, LoanCard } from "./LoanCard";
import { errorMessage } from "./constants";
import { useUserNames } from "./useUserNames";
type Mode = "mine" | "incoming";
export function LoansView({ meId, mode }: { meId: Id<"users">; mode: Mode }) {
const data = useQuery(api.loans.getUserLoans);
const tools = useQuery(api.tools.listAllTools);
const updateStatus = useMutation(api.loans.updateLoanStatus);
const [error, setError] = useState<string | null>(null);
const source =
data === undefined ? undefined : mode === "mine" ? data.myRequests : data.incomingRequests;
const list = source ?? [];
const names = useUserNames(list.flatMap((loan) => [loan.borrowerId, loan.ownerId]));
async function setStatus(loanId: Id<"loans">, status: "approved" | "rejected" | "returned") {
setError(null);
try {
await updateStatus({ loanId, status });
} catch (err) {
setError(errorMessage(err));
}
}
if (data === undefined || tools === undefined) {
return <p className="text-slate-500">Chargement...</p>;
}
const toolName = (id: Id<"tools">) => tools.find((t) => t._id === id)?.name ?? "Outil";
if (list.length === 0) {
return (
<p className="text-slate-500">
{mode === "mine"
? "Vous n'avez fait aucune demande pour le moment."
: "Aucune demande recue pour le moment."}
</p>
);
}
return (
<div className="space-y-3">
{error && <p className="text-sm text-red-600">{error}</p>}
<ul className="space-y-3">
{list.map((loan) => (
<LoanCard
key={loan._id}
loan={loan}
toolName={toolName(loan.toolId)}
who={
mode === "mine"
? "Proprietaire : " + (names.get(loan.ownerId) ?? "...")
: "Demande par : " + (names.get(loan.borrowerId) ?? "...")
}
>
{mode === "incoming" && loan.status === "pending" && (
<>
<ActionButton tone="primary" onClick={() => setStatus(loan._id, "approved")}>
Accepter
</ActionButton>
<ActionButton tone="danger" onClick={() => setStatus(loan._id, "rejected")}>
Refuser
</ActionButton>
</>
)}
{mode === "incoming" && loan.status === "approved" && (
<ActionButton tone="primary" onClick={() => setStatus(loan._id, "returned")}>
Marquer comme rendu
</ActionButton>
)}
</LoanCard>
))}
</ul>
</div>
);
}
