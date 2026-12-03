"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CatalogView } from "./dashboard/CatalogView";
import { MyToolsView } from "./dashboard/MyToolsView";
import { ToolForm } from "./dashboard/ToolForm";

type Tab = "catalog" | "mine" | "new";

const TABS: { key: Tab; label: string }[] = [
  { key: "catalog", label: "Catalogue" },
  { key: "mine", label: "Mes annonces" },
  { key: "new", label: "+ Prêter" },
];

export function DashboardView() {
  const me = useQuery(api.users.getCurrentUser);
  const storeUser = useMutation(api.users.storeUser);
  const [tab, setTab] = useState<Tab>("catalog");

  useEffect(() => {
    if (me === null) {
      storeUser().catch(() => undefined);
    }
  }, [me, storeUser]);

  if (me === undefined) return <p className="p-6 text-slate-500">Chargement…</p>;
  if (me === null) return <p className="p-6 text-slate-500">Préparation de votre profil…</p>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <nav className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${tab === t.key ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"}`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "catalog" && <CatalogView meId={me._id} />}
      {tab === "mine" && <MyToolsView meId={me._id} />}
      {tab === "new" && <ToolForm onCreated={() => setTab("mine")} />}
    </div>
  );
}

export default DashboardView;
