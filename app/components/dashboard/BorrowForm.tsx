"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { INPUT_CLASS, errorMessage, todayString, toTimestamp } from "./constants";

export function BorrowForm({ toolId }: { toolId: Id<"tools"> }) {
  const requestLoan = useMutation(api.loans.requestLoan);
  const [start, setStart] = useState(todayString());
  const [end, setEnd] = useState(todayString(3));
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleRequest() {
    setMessage(null);
    const startDate = toTimestamp(start);
    const endDate = toTimestamp(end, true);
    if (!(endDate > startDate)) {
      setMessage("Choisissez une date de fin après la date de début.");
      return;
    }
    setBusy(true);
    try {
      await requestLoan({ toolId, startDate, endDate });
      setMessage("Demande envoyée └");
    } catch (err) {
      setMessage(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3 rounded-xl bg-slate-50 p-3">
      <div className="grid grid-cols-2 gap-3">
        <label className="text-xs text-slate-500">
          Du
          <input type="date" value={start} onChange={(e) => setStart(e.target.value)} className={INPUT_CLASS} />
        </label>
        <label className="text-xs text-slate-500">
          Au
          <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} className={INPUT_CLASS} />
        </label>
      </div>
      {message && <p className="text-sm text-slate-700">{message}</p>}
      <button
        onClick={handleRequest}
        disabled={busy}
        className="w-full rounded-xl bg-blue-600 py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        {busy ? "Envoi…" : "Demander cet outil"}
      </button>
    </div>
  );
}
