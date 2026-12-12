/** A paragraph as an inline Markdown string, or a bulleted list of inline Markdown items. */
export type TextBlock = string | TextList;

export interface TextList {
  readonly items: readonly string[];
}
