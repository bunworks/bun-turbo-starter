import type { NextConfig } from "next";

import "./src/env";

const config: NextConfig = {
  output: "standalone",
  /** Workspace package consumed as TypeScript source (`exports` → src/). */
  transpilePackages: ["@acme/web-api"],
  /** `Link href` / `router.push` are checked against the app's routes. */
  typedRoutes: true,
  /** Automatic memoization; no hand-written useMemo/useCallback needed. */
  reactCompiler: true,
  /** Cache Components + Partial Prerendering, matching the main app. */
  cacheComponents: true,
  partialPrefetching: true,
};

export default config;
