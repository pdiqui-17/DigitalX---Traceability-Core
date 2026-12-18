import type { ApiErrorCode, LotBundle } from '@trace/contracts';

export type LoadResult =
  | { ok: true; data: LotBundle; mock: boolean }
  | { ok: false; error: ApiErrorCode; code: string };
