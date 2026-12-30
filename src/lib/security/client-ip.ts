import { isIP } from "node:net";

export type HeaderReader = Pick<Headers, "get">;

/**
 * Netlify injects this header from the connecting client. Do not trust
 * X-Forwarded-For here: clients can supply that header themselves.
 */
export function getTrustedClientIp(headers: HeaderReader): string {
  const candidate = headers.get("x-nf-client-connection-ip")?.trim();

  return candidate && isIP(candidate) !== 0 ? candidate : "unknown";
}
