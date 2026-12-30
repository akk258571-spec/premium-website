export type HeaderReader = Pick<Headers, "get">;

/**
 * Accept browser form submissions only when the Origin matches the
 * host that receives the request. Missing headers fail closed.
 */
export function hasValidOrigin(headers: HeaderReader): boolean {
  const origin = headers.get("origin");
  const forwardedHost = headers.get("x-forwarded-host");
  const hostHeader = forwardedHost ?? headers.get("host");
  const host = hostHeader?.split(",")[0]?.trim();

  if (!origin || !host) return false;

  try {
    const parsedOrigin = new URL(origin);

    if (parsedOrigin.username || parsedOrigin.password) return false;
    if (parsedOrigin.host.toLowerCase() !== host.toLowerCase()) return false;

    const forwardedProto = headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
    if (forwardedProto && parsedOrigin.protocol !== `${forwardedProto}:`) {
      return false;
    }

    return parsedOrigin.protocol === "https:" || parsedOrigin.protocol === "http:";
  } catch {
    return false;
  }
}
