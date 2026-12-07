import { lazy, Suspense, useEffect, useState } from "react";
import { Countdown } from "./Countdown";
import { useNow } from "@/hooks/use-now";
import { timeLeft } from "@/lib/new-year";
import { container } from "@/components/ui-kit/styles";

const Greeting = lazy(() => import("./Greeting").then(({ Greeting }) => ({ default: Greeting })));

export function NewYear() {
  const now = useNow();
  const left = now === null ? null : timeLeft(now);
  // `?ny` in the URL previews the greeting before the date.
  const [preview, setPreview] = useState(false);
  useEffect(() => setPreview(new URLSearchParams(location.search).has("ny")), []);
  const open = preview || !!left?.done;

  return (
    <section id="new-year" className={`${container} py-10`}>
      <div className="relative glass overflow-hidden rounded-[2.5rem] p-8 md:p-14">
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-lime/20 blur-3xl" />
        {open ? (
          <Suspense fallback={<Countdown left={left} />}>
            <Greeting />
          </Suspense>
        ) : <Countdown left={left} />}
      </div>
    </section>
  );
}
