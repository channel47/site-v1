export type Status = "pass" | "partial" | "fail" | "unchecked";

export const STATUS_LABEL: Record<Status, string> = {
  pass: "Passing",
  partial: "Partial",
  fail: "Missing",
  unchecked: "Not checked",
};

/** Four silhouettes that stay distinct without color: a solid disc with a
 * knocked-out check, a half-filled ring, a crossed ring and a dashed ring. */
export function StatusGlyph({ status, size = 16 }: { status: Status; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
      {status === "pass" ? (
        <path fillRule="evenodd" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1Zm-4.1 7.8L7 11.9l5.1-5.5-1.2-1.2L7 9.4 5.1 7.6Z" />
      ) : status === "partial" ? (
        <>
          <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 3.5a4.5 4.5 0 0 0 0 9Z" />
        </>
      ) : status === "fail" ? (
        <>
          <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="m5.5 5.5 5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
        </>
      ) : (
        <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.4 2.5" />
      )}
    </svg>
  );
}

/** Glyph plus word. The word is what assistive technology reads. */
export function StatusMark({ status, label = STATUS_LABEL[status] }: { status: Status; label?: string }) {
  return (
    <span className={`status status-${status}`}>
      <StatusGlyph status={status} />
      <span>{label}</span>
    </span>
  );
}
