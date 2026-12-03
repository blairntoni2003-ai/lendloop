"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import { CATEGORIES, CONDITIONS, INPUT_CLASS, errorMessage } from "./constants";

export function MyToolsView({ meId}: { meId: Id<"users"> }) {
  const tools = useQuery(api.tools.listAllTools);

  if (tools === undefined) return <p className="text-slate-500">Chargement…</p>;

  const mine = tools.filter((t) => t.ownerId === meId);
  if (mine.length === 0) {
    return <p className="text-slate-500">Vous n&apos;avez encore publié aucun outil.</p>;
  }

  return (
    <ul className="space-y-3">
      {mine.map((tool) => (
        <ToolRow key={tool._id} tool={tool} />
      ))}
    </ul>
  );
}
function ToolRow({ tool }: { tool: Doc<"tools"> }) {
  const updateTool = useMutation(api.tools.updateTool);
  const deleteTool = useMutation(api.tools.deleteTool);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(tool.name);
  const [category, setCategory] = useState(tool.category);
  const [condition, setCondition] = useState(tool.condition);
  const [description, setDescription] = useState(tool.description);
  const [error, setError] = useState<string | null>(null);

  function startEdit() {
    setName(tool.name);
    setCategory(tool.category);
    setCondition(tool.condition);
    setDescription(tool.description);
    setError(null);
    setEditing(true);
  }

  async function save() {
    setError(null);
    try {
      await updateTool({ toolId: tool._id, name, category, condition, description });
      setEditing(false);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function remove() {
    if (!window.confirm(`Supprimer « ${tool.name} »?`)) return;
    setError(null);
    try {
      await deleteTool({ toolId: tool._id });
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  if (editing) {
    return (
      <li className="space-y-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={INPUT_CLASS} />
        <div className="grid grid-cols-2 gap-3">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={INPUT_CLASS}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select value={condition} onChange={(e) => setCondition(e.target.value)} className={INPUT_CLASS}>
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <textarea
          rows={3}
          maxLength={2000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={INPUT_CLASS}
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-2">
          <button onClick={save} className="flex-1 rounded-xl bg-blue-600 py-2 text-sm font-medium text-white">
            Enregistrer
          </button>
          <button
            onClick={() => setEditing(false)}
            className="flex-1 rounded-xl bg-slate-200 py-2 text-sm font-medium text-slate-700"
          >
            Annuler
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <p className="font-semibold text-slate-900">{tool.name}</p>
      <p className="text-sm text-slate-500">
        {tool.category} ´ {tool.condition} · {tool.isAvailable ? "Disponible" : "Indisponible"}
      </p>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <div className="mt-3 flex gap-2">
        <button onClick={startEdit} className="flex-1 rounded-xl bg-slate-100 py-2 text-sm font-medium text-slate-800">
          Modifier
        </button>
        <button onClick={remove} className="flex-1 rounded-xl bg-red-50 py-2 text-sm font-medium text-red-600">
          Supprimer
        </button>
      </div>
    </li>
  );
}
