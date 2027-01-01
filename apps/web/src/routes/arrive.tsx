import { useTranslation } from "@helpovi/i18n";
import { buttonVariants } from "@helpovi/ui/components/button";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import Loader from "@/components/loader";
import { SignInFrame } from "@/components/sign-in-frame";
import { arrivalOf, arrive } from "@/lib/this-computer";

/**
 * Where "Open here" leads, at this computer's own address: the tab signs in with the one-time code
 * it was given and goes on to the page the person was on.
 */
export const Route = createFileRoute("/arrive")({ component: ArriveScreen });

function ArriveScreen() {
  const { t } = useTranslation();
  // Read once: the code leaves the address bar and the history before anything else happens.
  const [arrival] = useState(() => arrivalOf(window.location.hash));
  const [failed, setFailed] = useState(arrival === null);

  useEffect(() => {
    window.history.replaceState(window.history.state, "", "/arrive");
    if (!arrival) return;
    void arrive(arrival.code).then((ok) => {
      if (ok) window.location.replace(arrival.to);
      else setFailed(true);
    });
  }, [arrival]);

  if (!failed) return <Loader />;
  return (
    <SignInFrame alert bare title={t("shell.thisComputer.expired")}>
      <a href="/" className={buttonVariants({ variant: "primary", size: "lg" })}>
        {t("shell.thisComputer.goOn")}
      </a>
    </SignInFrame>
  );
}
