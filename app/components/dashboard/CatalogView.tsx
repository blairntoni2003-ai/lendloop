"use client";
import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { BorrowForm } from "./BorrowForm";
import { CATEGORIES, INPUT_CLASS } from "./constants";
export function CatalogView({ meId }: { meId: Id<"users"> }) {
const tools = useQuery(api.tools.listAllTools);
const [category, setCategory] = useState("Toutes");
const [openId, setOpenId] = useState<string | null>(null);
if (tools === undefined) return <p className="text-slate-500">Chargement du catalogue...</p>;
const visible = tools.filter((t) => category === "Toutes" || t.category === category);
return (
<section className="space-y-4">
<select value={category} onChange={(e) => setCategory(e.target.value)} className={INPUT_CLASS}>
<option value="Toutes">Toutes les categories</option>
{CATEGORIES.map((c) => (
<option key={c} value={c}>{c}</option>
))}
</select>
{visible.length === 0 && <p className="text-slate-500">Aucun outil dans cette categorie.</p>}
<ul className="grid gap-3 sm:grid-cols-2">
{visible.map((tool) => {
const isOwner = tool.ownerId === meId;
const isOpen = openId === tool._id;
return (
<li key={tool._id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
<div className="flex items-start justify-between gap-2">
<div>
<p className="font-semibold text-slate-900">{tool.name}</p>
<p className="text-sm text-slate-500">{tool.category} - {tool.condition}</p>
</div>
<span className={"shrink-0 rounded-full px-2 py-1 text-xs font-medium " + (tool.isAvailable ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-600")}>
{tool.isAvailable ? "Disponible" : "Indisponible"}
</span>
</div>
{tool.ownerIsTrustedLender && (
<span className="mt-2 inline-block rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-800">
Preteur de confiance
</span>
)}
{tool.description && <p className="mt-2 text-sm text-slate-600">{tool.description}</p>}
<p className="mt-2 text-xs text-slate-400">Proprietaire : {isOwner ? "vous" : tool.ownerName}</p>
{!isOwner && tool.isAvailable && (
<button
onClick={() => setOpenId(isOpen ? null : tool._id)}
className="mt-3 w-full rounded-xl bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700"
>
{isOpen ? "Fermer" : "Emprunter"}
</button>
)}
{isOpen && <div className="mt-3"><BorrowForm toolId={tool._id} /></div>}
</li>
);
})}
</ul>
</section>
);
}
