// Build-time deployment capability, not a user preference or an authorization guard.
// Node deployments retain the existing optional /api/word backend by default.
// A static-only release must explicitly build this flag as false and document it.
export const onlineWordLookupAvailable = false;
