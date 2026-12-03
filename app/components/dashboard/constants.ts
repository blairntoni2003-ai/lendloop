export const CATEGORIES = ["Bricolage", "Jardinage", "Électronique", "Maison", "Autre"] as const;
export const CONDITIONS = ["Comme neuf", "Bon état", "Usagé"] as const;
export const STATUS_LABELS: Record<string, string> = {
pending: "En attente",
approved: "Accepté",
rejected: "Refusé",
returned: "Rendu",
};
export const INPUT_CLASS =
"w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";
const DAY_MS = 86_400_000;
export function todayString(offsetDays = 0): string {
const d = new Date();
d.setDate(d.getDate() + offsetDays);
const month = String(d.getMonth() + 1).padStart(2, "0");
const day = String(d.getDate()).padStart(2, "0");
  return [d.getFullYear(), month, day].join("-");
}
export function toTimestamp(value: string, endOfDay = false): number {
  return new Date(value + "T" + (endOfDay ? "23:59:59" : "00:00:00")).getTime();
}
export function formatDate(ts: number): string {
return new Date(ts).toLocaleDateString("fr-FR");
}
export function daysSince(ts: number): number {
return Math.floor((Date.now() - ts) / DAY_MS);
}
export function errorMessage(err: unknown): string {
if (!(err instanceof Error)) return "Une erreur est survenue";
const match = err.message.match(/Uncaught (?:ConvexError|Error): (.*)/);
return match ? match[1].trim() : err.message;
}
