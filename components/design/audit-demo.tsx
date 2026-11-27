"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { WarningCircle } from "@phosphor-icons/react";
import { SAMPLE_STEPS, SampleResult, Steps, UnreachableState } from "./audit-parts";

type Phase = "idle" | "running" | "result" | "error";

/** Accept a bare domain or a pasted URL; return host and path, or null. */
export function normalizeStore(value: string): string | null {
  const raw = value.trim();
  if (!raw) return null;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (!/^[a-z\d-]+(\.[a-z\d-]+)+$/i.test(url.hostname)) return null;
    const path = url.pathname === "/" ? "" : url.pathname.replace(/\/$/, "");
    return url.hostname.replace(/^www\./, "") + path;
  } catch {
    return null;
  }
}

const STEP_MS = 650;

/**
 * The run field and every state after it, on sample data. Nothing is fetched:
 * this demonstrates the flow and its accessibility, not a real audit.
 * Addresses containing "offline" demonstrate the error state.
 */
export function AuditDemo({ large = false }: { large?: boolean }) {
  const inputId = useId();
  const messageId = useId();
  const [value, setValue] = useState("");
  const [host, setHost] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const outcome = useRef<HTMLElement & HTMLDivElement>(null);

  useEffect(() => {
    if (phase !== "running") return;
    if (step >= SAMPLE_STEPS.length) {
      const failed = host.includes("offline");
      setPhase(failed ? "error" : "result");
      setAnnouncement(failed ? `${host} did not respond.` : `Audit finished for ${host}.`);
      return;
    }
    setAnnouncement(`${SAMPLE_STEPS[step]}.`);
    const timer = setTimeout(() => setStep((index) => index + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [phase, step, host]);

  // Move focus to what arrived, so keyboard and screen reader users land on it.
  useEffect(() => {
    if (phase === "result" || phase === "error") outcome.current?.focus({ preventScroll: true });
  }, [phase]);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (phase === "running") return;
    const next = normalizeStore(value);
    if (!next) {
      setInvalid(true);
      input.current?.focus();
      return;
    }
    setInvalid(false);
    setHost(next);
    setStep(0);
    setPhase("running");
    setAnnouncement(`Audit running for ${next}.`);
  }

  function reset(message = "") {
    setPhase("idle");
    setAnnouncement(message);
    input.current?.focus();
  }

  const running = phase === "running";
  return (
    <div className="audit-demo">
      <form className={`run-field${large ? " run-large" : ""}`} onSubmit={submit} noValidate aria-busy={running}>
        <label htmlFor={inputId} className="sr-only">Store address</label>
        <div className="run-row">
          <input
            ref={input}
            id={inputId}
            className="run-input"
            type="url"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="yourstore.com"
            value={value}
            disabled={running}
            aria-invalid={invalid}
            aria-describedby={messageId}
            onChange={(event) => {
              setValue(event.target.value);
              if (invalid) setInvalid(false);
            }}
          />
          {running ? (
            <button type="button" className="button button-secondary" onClick={() => reset("Audit cancelled.")}>Cancel</button>
          ) : (
            <button type="submit" className="button">Run audit</button>
          )}
        </div>
        <div className="run-foot" id={messageId}>
          {invalid ? (
            <p className="field-message"><WarningCircle size={16} aria-hidden="true" />Enter a store address, like shop.example.com.</p>
          ) : (
            <p>Paste a store or product address. This demo uses sample data.</p>
          )}
          {!running && !invalid ? (
            <button type="button" onClick={() => { setValue("shop.example.com"); setInvalid(false); input.current?.focus(); }}>Use the sample store</button>
          ) : null}
        </div>
      </form>
      <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
      {phase !== "idle" ? (
        <div className="tool-block-stage">
          {running ? <Steps current={step} /> : null}
          {phase === "result" ? <SampleResult host={host} resultRef={outcome} onReset={() => { setValue(""); reset(); }} /> : null}
          {phase === "error" ? <UnreachableState host={host} stateRef={outcome} onRetry={() => { setStep(0); setPhase("running"); }} onEdit={() => reset()} /> : null}
        </div>
      ) : null}
    </div>
  );
}
