import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import { z } from "zod";

import { ApproveButton } from "@/components/approve-button";
import { AuthForm } from "@/components/auth-form";
import Loader from "@/components/loader";
import { SignInFrame } from "@/components/sign-in-frame";
import { authClient } from "@/lib/auth-client";
import { SERVER_URL } from "@/lib/server-url";

export const Route = createFileRoute("/assistant")({
  component: AssistantScreen,
});

/** What the server adds to an assistant's request when it sends the person here. */
const ADDED = new Set(["sig", "exp", "ba_iat", "ba_pl", "ba_param"]);

interface AssistantRequest {
  clientId: string;
  /** The request as the server signed it, which it takes back with the answer. */
  signed: string;
  /** The site the person returns to, or null for an app on their own computer. */
  site: string | null;
  /** Where the assistant's own request starts again, once the person is signed in. */
  again: string;
}

const siteOf = (address: string | null): string | null => {
  if (!address || !URL.canParse(address)) return null;
  const { protocol, hostname, host } = new URL(address);
  if (protocol !== "https:" && protocol !== "http:") return null;
  return ["localhost", "127.0.0.1", "[::1]"].includes(hostname) ? null : host;
};

function requestOf(search: string): AssistantRequest | null {
  const params = new URLSearchParams(search);
  const clientId = params.get("client_id");
  if (!clientId || !params.has("sig")) return null;
  const asked = new URLSearchParams([...params].filter(([key]) => !ADDED.has(key)));
  return {
    clientId,
    signed: search.replace(/^\?/, ""),
    site: siteOf(params.get("redirect_uri")),
    again: `${SERVER_URL}/api/auth/oauth2/authorize?${asked.toString()}`,
  };
}

/** The server said no: the request ended, or the assistant is not known any more. */
class Refused extends Error {}

/** A call to the sign-in service as this page's person, read as `shape`. */
async function ask<T>(path: string, shape: z.ZodType<T>, body?: unknown): Promise<T> {
  const answer = await fetch(`${SERVER_URL}/api/auth${path}`, {
    method: body === undefined ? "GET" : "POST",
    credentials: "include",
    // Asked for as JSON, the service names the address to go to instead of redirecting the call.
    headers: {
      accept: "application/json",
      ...(body === undefined ? {} : { "content-type": "application/json" }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (answer.status >= 400 && answer.status < 500) throw new Refused();
  if (!answer.ok) throw new Error(`The sign-in service answered ${answer.status}`);
  return shape.parse(await answer.json());
}

/**
 * Where an outside assistant sends its person: sign in first if needed, then read which assistant
 * asks and where the answer goes back to, and allow or decline it.
 */
function AssistantScreen() {
  const { t } = useTranslation();
  const session = authClient.useSession();
  // Read once, as the server wrote it: the signature covers every value.
  const [request] = useState(() => requestOf(window.location.search));

  // Asked again without a session it counts as pending once more, which would drop a half-done
  // sign-in, so only the first answer is waited for.
  const [answered, setAnswered] = useState(false);
  if (!session.isPending && !answered) setAnswered(true);
  if (!answered && session.isPending) return <Loader />;
  if (!request) {
    return (
      <Page>
        <Words outcome="nothing">{t("assistants.consent.nothing")}</Words>
      </Page>
    );
  }
  if (!session.data) {
    return (
      <AuthForm
        mode="sign-in"
        intro={t("assistants.consent.signInFirst")}
        onSignedIn={() => window.location.assign(request.again)}
      />
    );
  }
  return <Consent request={request} name={session.data.user.name || session.data.user.email} />;
}

function Page({ intro, children }: { intro?: string; children: ReactNode }) {
  const { t } = useTranslation();
  return (
    <SignInFrame title={t("assistants.consent.title")} intro={intro}>
      <div className="space-y-4">{children}</div>
    </SignInFrame>
  );
}

function Words({
  outcome,
  alert = false,
  children,
}: {
  outcome: string;
  alert?: boolean;
  children: ReactNode;
}) {
  return (
    <p role={alert ? "alert" : "status"} data-outcome={outcome} className="text-body text-pretty">
      {children}
    </p>
  );
}

function Consent({ request, name }: { request: AssistantRequest; name: string }) {
  const { t } = useTranslation();
  const assistant = useQuery({
    queryKey: ["assistant-request", request.clientId],
    queryFn: () =>
      ask(
        `/oauth2/public-client?client_id=${encodeURIComponent(request.clientId)}`,
        z.object({ client_name: z.string().nullish() }),
      ),
    retry: false,
    meta: { ownErrorState: true },
  });
  const answer = useMutation({
    mutationFn: (accept: boolean) =>
      ask("/oauth2/consent", z.object({ url: z.string() }), {
        accept,
        oauth_query: request.signed,
      }),
    onSuccess: ({ url }) => window.location.assign(url),
  });

  if (assistant.isPending) return <Loader />;
  if (assistant.error instanceof Refused || answer.error instanceof Refused) {
    return (
      <Page>
        <Words outcome="stale" alert>
          {t("assistants.consent.stale")}
        </Words>
      </Page>
    );
  }
  if (assistant.isError || answer.isError) {
    return (
      <Page>
        <Words outcome="failed" alert>
          {t("assistants.consent.failed")}
        </Words>
        <Button
          size="lg"
          onClick={() => {
            answer.reset();
            void assistant.refetch();
          }}
        >
          {t("common.retry")}
        </Button>
      </Page>
    );
  }
  // An app on the person's computer takes the answer without this page going anywhere.
  if (answer.isSuccess) {
    return (
      <Page>
        <Words outcome="left">{t("assistants.consent.left")}</Words>
      </Page>
    );
  }

  return (
    <Page
      intro={t("assistants.consent.body", {
        assistant: assistant.data.client_name?.trim() || t("assistants.consent.unnamed"),
        name,
      })}
    >
      <ul className="space-y-3 rounded-xl bg-fill-1 px-4 py-3 text-subhead text-pretty">
        <li id="assistant-reach">{t("assistants.consent.can")}</li>
        <li id="assistant-return">
          {request.site
            ? t("assistants.consent.returns", { host: request.site })
            : t("assistants.consent.returnsToApp")}
        </li>
        <li>{t("assistants.consent.undo")}</li>
      </ul>
      <ApproveButton
        label={t("assistants.consent.allow")}
        busyLabel={t("assistants.consent.working")}
        busy={answer.isPending && answer.variables}
        onApprove={() => answer.mutate(true)}
      />
      <Button
        size="lg"
        name="deny"
        disabled={answer.isPending}
        onClick={() => answer.mutate(false)}
      >
        {t("assistants.consent.deny")}
      </Button>
    </Page>
  );
}
