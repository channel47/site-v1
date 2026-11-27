import { useId } from "react";
import { CaretDown, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { CodeBlock } from "@/components/site/code-block";
import { StatusGlyph, StatusMark, type Status } from "@/components/site/status-mark";

/* Sample content for the reference page only. It is labeled as a sample
   wherever it renders and is never presented as a real store's result. */
export const SAMPLE_STEPS = [
  "Fetching the homepage",
  "Reading robots.txt",
  "Sampling three product pages",
  "Reading store policies",
  "Looking for a checkout endpoint",
] as const;

type Check = { status: Status; area: string; title: string; why: string; fix?: string };

export const SAMPLE_CHECKS: readonly Check[] = [
  {
    status: "fail",
    area: "Products",
    title: "Product pages have no price in structured data",
    why: "Agents compare offers using structured data. Without a price there, they may skip the product or quote an old one.",
    fix: `"offers": {
  "@type": "Offer",
  "price": "48.00",
  "priceCurrency": "USD",
  "availability": "https://schema.org/InStock"
}`,
  },
  {
    status: "fail",
    area: "Trust",
    title: "The return policy is not readable",
    why: "The returns page loads its text with JavaScript, so an agent that reads raw HTML finds an empty page.",
  },
  {
    status: "partial",
    area: "Access",
    title: "robots.txt blocks one AI search agent",
    why: "A blocked agent can't open product pages when a shopper asks about them.",
    fix: `User-agent: OAI-SearchBot
Allow: /`,
  },
  {
    status: "unchecked",
    area: "Checkout",
    title: "Checkout endpoint",
    why: "The store asked the scanner to slow down, so this check did not run. It does not count against the score.",
  },
];

export const SAMPLE_PASSING = [
  ["Access", "Homepage works without JavaScript"],
  ["Access", "Sitemap lists product pages"],
  ["Trust", "Contact details are readable"],
  ["Products", "Product names are in the HTML"],
] as const;

/** Counts follow the sample checks above; unchecked checks are not counted. */
export const SAMPLE_AREAS = [
  ["Access", "2 of 3 passing"],
  ["Products", "1 of 2 passing"],
  ["Trust", "1 of 2 passing"],
  ["Checkout", "Not checked"],
] as const;

export function Ruler({ score }: { score?: number }) {
  const empty = score === undefined;
  return (
    <div
      className="ruler"
      data-empty={empty ? "" : undefined}
      style={{ "--score": score ?? 0 } as React.CSSProperties}
      role="img"
      aria-label={empty ? "No overall score" : `Score ${score} on a scale of 0 to 100`}
    >
      <div className="ruler-scale" />
      <div className="ruler-marker" />
      <div className="ruler-labels" aria-hidden="true"><span>0</span><span>50</span><span>100</span></div>
    </div>
  );
}

export function Steps({ current, of = SAMPLE_STEPS }: { current: number; of?: readonly string[] }) {
  return (
    <ol className="steps">
      {of.map((step, index) => {
        const state = index < current ? "done" : index === current ? "current" : "queued";
        return (
          <li className="step" data-state={state} key={step}>
            <span className="step-mark">{state === "done" ? <StatusGlyph status="pass" size={14} /> : null}</span>
            <span>{step}</span>
            <span className="sr-only">{state === "done" ? ", done" : state === "current" ? ", in progress" : ", waiting"}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function SampleResult({
  host = "shop.example.com",
  score = 62,
  partial = false,
  resultRef,
  onReset,
}: {
  host?: string;
  score?: number;
  partial?: boolean;
  resultRef?: React.Ref<HTMLElement>;
  onReset?: () => void;
}) {
  const titleId = useId();
  return (
    <article className="result" aria-labelledby={titleId} tabIndex={-1} ref={resultRef}>
      <h3 id={titleId} className="sr-only">Result for {host}</h3>
      <div className="result-head">
        {partial ? (
          <p className="result-score" aria-hidden="true">–</p>
        ) : (
          <p className="result-score"><span className="sr-only">Score: </span>{score}<small>of 100</small></p>
        )}
        <div>
          <p className="result-verdict">
            {partial
              ? "The store blocked part of the scan, so there is no overall score."
              : "Agents can reach this store, but they can’t read most product details."}
          </p>
          <p className="meta result-source"><span>{host}</span><span>Sample result</span></p>
        </div>
      </div>
      <Ruler score={partial ? undefined : score} />
      <dl className="result-areas">
        {SAMPLE_AREAS.map(([name, value]) => (
          <div className="result-area" key={name}>
            <dt className="result-area-name">{name}</dt>
            <dd className="result-area-value" style={{ margin: 0 }}>{value}</dd>
          </div>
        ))}
      </dl>
      <h4 className="checks-head">What to fix first</h4>
      <ul className="checks">
        {SAMPLE_CHECKS.map((check) => (
          <li className="check" key={check.title}>
            <div className="check-row">
              <span className="check-title-row"><span className="check-title">{check.title}</span><span className="tag tag-outline">{check.area}</span></span>
              <StatusMark status={check.status} />
              <p className="check-why">{check.why}</p>
              {check.fix ? <div className="check-fix"><CodeBlock code={check.fix} /></div> : null}
            </div>
          </li>
        ))}
      </ul>
      <details className="checks-more">
        <summary>
          <span className="when-closed">Show</span><span className="when-open">Hide</span>&nbsp;{SAMPLE_PASSING.length} passing checks
          <CaretDown size={14} aria-hidden="true" style={{ marginLeft: "var(--space-2)" }} />
        </summary>
        <ul className="checks">
          {SAMPLE_PASSING.map(([area, title]) => (
            <li className="check" key={title}>
              <div className="check-row"><span className="check-title-row"><span className="check-title">{title}</span><span className="tag tag-outline">{area}</span></span><StatusMark status="pass" /></div>
            </li>
          ))}
        </ul>
      </details>
      {onReset ? <div className="result-actions"><button type="button" className="button button-secondary button-compact" onClick={onReset}>Audit another store</button></div> : null}
    </article>
  );
}

export function UnreachableState({ host = "shop.example.com", onRetry, onEdit, stateRef }: { host?: string; onRetry?: () => void; onEdit?: () => void; stateRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div className="state state-error" tabIndex={-1} ref={stateRef}>
      <p className="state-title"><WarningCircle size={22} aria-hidden="true" />{host} did not respond</p>
      <p className="state-body">The store took longer than 30 seconds to answer. Check the address, or run the audit again in a minute.</p>
      <div className="state-actions">
        <button type="button" className="button button-compact" onClick={onRetry}>Run again</button>
        <button type="button" className="button button-secondary button-compact" onClick={onEdit}>Edit address</button>
      </div>
    </div>
  );
}
