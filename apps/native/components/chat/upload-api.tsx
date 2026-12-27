import { type Api, ApiProvider, useApi } from "@novogent/core/queries";
import { type ReactNode, useMemo } from "react";

import { useUploadClient } from "@/lib/upload";

/** Shared code under it can send files of this phone, which the usual client cannot carry. */
export function UploadApi({ children }: { children: ReactNode }) {
  const api = useApi();
  const client = useUploadClient();
  const value = useMemo<Api>(() => ({ ...api, client }), [api, client]);
  return <ApiProvider value={value}>{children}</ApiProvider>;
}
