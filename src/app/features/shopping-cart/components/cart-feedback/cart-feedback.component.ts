import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { UserFeedback } from '../../../../core/errors/user-feedback.model';

@Component({
  selector: 'app-cart-feedback',
  templateUrl: './cart-feedback.component.html',
  styleUrl: './cart-feedback.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartFeedbackComponent {
  @Input() feedback: UserFeedback | null = null;
}
