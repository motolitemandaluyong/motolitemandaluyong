// ─────────────────────────────────────────────────────────────────────────────
// SEO & structured data types
// ─────────────────────────────────────────────────────────────────────────────

/**
 * A JSON-LD node. Schema.org vocabulary is open-ended, so values are typed as
 * `unknown` rather than `any` — this keeps the object serializable-only and
 * prevents unchecked property access.
 */
export type JsonLdNode = Record<string, unknown>;

/** A single question/answer pair rendered on-page and in FAQPage schema. */
export interface FaqItem {
  /** Stable slug used for the DOM id and React key */
  id: string;
  question: string;
  /** Plain text only — reused verbatim inside JSON-LD */
  answer: string;
}
