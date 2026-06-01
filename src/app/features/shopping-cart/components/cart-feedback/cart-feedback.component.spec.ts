import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartFeedbackComponent } from './cart-feedback.component';

describe('CartFeedbackComponent', () => {
  let fixture: ComponentFixture<CartFeedbackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CartFeedbackComponent] }).compileComponents();
    fixture = TestBed.createComponent(CartFeedbackComponent);
  });

  it('anuncia feedback de forma acessível', () => {
    fixture.componentRef.setInput('feedback', { kind: 'success', message: 'Produto adicionado.' });
    fixture.detectChanges();

    const region: HTMLElement = fixture.nativeElement.querySelector('[role="status"]');

    expect(region.textContent).toContain('Produto adicionado.');
  });
});
