export type FeedbackKind = 'success' | 'error' | 'restriction';

export interface UserFeedback {
  readonly kind: FeedbackKind;
  readonly message: string;
  readonly productId?: string;
}
