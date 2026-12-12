/** A paragraph as a plain string, or a bulleted list. */
export type TextBlock = string | TextList;

export interface TextList {
  readonly items: readonly string[];
}
