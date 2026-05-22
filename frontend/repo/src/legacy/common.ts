import type { EntityId } from "./types";

export function createId(): EntityId {
    return typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString(36) + Math.random().toString(36).substring(2, 10)
}
