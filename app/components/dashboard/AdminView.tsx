"use client";
import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { LoanCard } from "./LoanCard";
import { errorMessage } from "./constants";
export function AdminView() {
const users = useQuery(api.users.listUsers);
const tools = useQuery(api.tools.listAllTools);
const loansData = useQuery(api.loans.getUserLoans);
const toggleTrusted = useMutation(api.users.toggleTrustedLender);
const deleteTool = useMutation(api.tools.deleteTool);
const [error, setError] = useState<string | null>(null);
if (users === undefined || tools === undefined || loansData === undefined) {
return <p className="text-slate-500">Chargement de l'espace admin...</p>;
}
const names = new Map(users.map((u): [string, string] => [u._id, u.name]));
const allLoans = loansData.allLoans ?? [];
const toolName = (id: Id<"tools">) => tools.find((t) => t._id === id)?.name ?? "Outil";
async function run(action: () => Promise<unknown>) {
setError(null);
try { await action(); } catch (err) { setError(errorMessage(err)); }
}
function confirmDelete(name: string, toolId: Id<"tools">) {
if (window.confirm("Supprimer " + name + " ?")) void run(() => deleteTool({ toolId }));
}
return (
<div className="space-y-8">
{error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}
<section className="space-y-3">
<h2 className="text-lg font-semibold text-slate-900">Utilisateurs ({users.length})</h2>
<ul className="space-y-2">
{users.map((u) => (
<li key={u._id} className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
<div className="min-w-0">
<p className="truncate font-medium text-slate-900">{u.name} {u.role === "admin" && "(admin)"}</p>
<p className="truncate text-xs text-slate-500">{u.email}</p>
</div>
<button onClick={() => void run(() => toggleTrusted({ userId: u._id }))} className={"shrink-0 rounded-xl px-3 py-2 text-xs font-medium " + (u.isTrustedLender ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-700")}>
{u.isTrustedLender ? "Retirer" : "Preteur de confiance"}
</button>
</li>
))}
</ul>
</section>
<section className="space-y-3">
<h2 className="text-lg font-semibold text-slate-900">Annonces ({tools.length})</h2>
<ul className="space-y-2">
{tools.map((tool) => (
<li key={tool._id} className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
<div className="min-w-0">
<p className="truncate font-medium text-slate-900">{tool.name}</p>
<p className="truncate text-xs text-slate-500">{tool.category} - {tool.ownerName}</p>
</div>
<button onClick={() => confirmDelete(tool.name, tool._id)} className="shrink-0 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
Supprimer
</button>
</li>
))}
</ul>
</section>
<section className="space-y-3">
<h2 className="text-lg font-semibold text-slate-900">Tous les prets ({allLoans.length})</h2>
{allLoans.length === 0 && <p className="text-slate-500">Aucun pret pour le moment.</p>}
<ul className="space-y-3">
{allLoans.map((loan) => (
<LoanCard key={loan._id} loan={loan} toolName={toolName(loan.toolId)} who={(names.get(loan.ownerId) ?? "?") + " -> " + (names.get(loan.borrowerId) ?? "?")} />
))}
</ul>
</section>
</div>
);
}
