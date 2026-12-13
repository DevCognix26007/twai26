"use client";
import Link from "next/link";
import { Button, StateView } from "@/components/ui";
import { NO_SERVER_INDIA, NO_SERVER_NOTE } from "@/lib/store/broker";

/**
 * Neutral notice for broker-backed India features when there is no TWAI server (the static showcase, or /api/status unreachable).
 * Not an error: brokers simply run on the server deploy.
 */
export function NoServerNotice({ compact = false, withLink = true, title = "Needs the TWAI server" }: { compact?: boolean; withLink?: boolean; title?: string }) {
  return (
    <StateView
      state="empty"
      compact={compact}
      title={title}
      description={
        <>
          {NO_SERVER_INDIA} <span className="text-fg-muted">{NO_SERVER_NOTE}.</span>
        </>
      }
      action={
        withLink ? (
          <Link href="/settings#broker">
            <Button size="sm" icon="plug">Broker settings</Button>
          </Link>
        ) : undefined
      }
    />
  );
}
