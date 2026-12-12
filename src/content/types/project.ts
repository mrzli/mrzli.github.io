/** A project description whose text is made of `TBlock` blocks, such as plain paragraphs. */
export interface ProjectDescription<TBlock> {
  readonly id?: string;
  readonly title: string;
  readonly text: readonly TBlock[];
  readonly contributionText: readonly TBlock[];
  readonly tags: readonly string[];
}
