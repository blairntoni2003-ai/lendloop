import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
export function useUserNames(ids: Id<"users">[]): Map<string, string> {
const unique = Array.from(new Set(ids));
const rows = useQuery(api.users.getUserNames, unique.length > 0 ? { userIds: unique } : "skip");
const names = new Map<string, string>();
for (const row of rows ?? []) {
names.set(row._id, row.name);
}
return names;
}
