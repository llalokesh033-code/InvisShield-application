import { TestBed } from '@angular/core/testing';
import { Chatbot } from './chatbot';

describe('Chatbot', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chatbot],
    }).compileComponents();
  });

  it('opens and closes the chat window', () => {
    const fixture = TestBed.createComponent(Chatbot);
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('.chat-launcher') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.chat-panel')).not.toBeNull();

    (fixture.nativeElement.querySelector('.close-button') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.chat-panel')).toBeNull();
    fixture.destroy();
  });

  it('adds a submitted message and displays the mock typing state', () => {
    const fixture = TestBed.createComponent(Chatbot);
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('.chat-launcher') as HTMLButtonElement).click();
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('.chat-input') as HTMLInputElement;
    input.value = 'How do I book a site visit?';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('.chat-form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.user-message')?.textContent).toContain(
      'How do I book a site visit?',
    );
    expect(fixture.nativeElement.querySelector('.typing-indicator')).not.toBeNull();
    fixture.destroy();
  });
});
