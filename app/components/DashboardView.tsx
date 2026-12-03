"use client";
import { useEffect, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { AdminView } from "./dashboard/AdminView";
import { CatalogView } from "./dashboard/CatalogView";
import { LoansView } from "./dashboard/LoansView";
import { MyToolsView } from "./dashboard/MyToolsView";
import { ToolForm } from "./dashboard/ToolForm";
type Tab = "catalog" | "mine" | "requests" | "incoming" | "new" | "admin";
export function DashboardView() {
const me = useQuery(api.users.getCurrentUser);
const storeUser = useMutation(api.users.storeUser);
const [tab, setTab] = useState<Tab>("catalog");
useEffect(() => {
if (me === null) storeUser().catch(() => undefined);
}, [me, storeUser]);
if (me === undefined) return <p className="p-6 text-slate-500">Chargement...</p>;
if (me === null) return <p className="p-6 text-slate-500">Preparation de votre profil...</p>;
const tabs: { key: Tab; label: string }[] = [
{ key: "catalog", label: "Catalogue" },
{ key: "mine", label: "Mes annonces" },
{ key: "requests", label: "Mes demandes" },
{ key: "incoming", label: "Demandes entrantes" },
{ key: "new", label: "+ Preter" },
];
if (me.role === "admin") tabs.push({ key: "admin", label: "Admin" });
return (
<div className="mx-auto max-w-3xl px-4 py-6">
<nav className="mb-6 flex gap-2 overflow-x-auto pb-1">
{tabs.map((t) => (
<button key={t.key} onClick={() => setTab(t.key)} className={"whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition " + (tab === t.key ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200")}>
{t.label}
</button>
))}
</nav>
{tab === "catalog" && <CatalogView meId={me._id} />}
{tab === "mine" && <MyToolsView meId={me._id} />}
{tab === "requests" && <LoansView meId={me._id} mode="mine" />}
{tab === "incoming" && <LoansView meId={me._id} mode="incoming" />}
{tab === "new" && <ToolForm onCreated={() => setTab("mine")} />}
{tab === "admin" && me.role === "admin" && <AdminView />}
</div>
);
}
export default DashboardView;
