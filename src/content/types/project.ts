export interface ProjectDescription {
  readonly id?: string;
  readonly title: string;
  readonly text: readonly string[];
  readonly contributionText: readonly string[];
  readonly tags: readonly string[];
}
