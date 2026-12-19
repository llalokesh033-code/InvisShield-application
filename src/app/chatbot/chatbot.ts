import { Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

interface ChatMessage {
  id: number;
  role: 'assistant' | 'user';
  text: string;
}

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.css',
})
export class Chatbot implements OnDestroy {
  @ViewChild('messageList') private messageList?: ElementRef<HTMLDivElement>;

  protected isOpen = false;
  protected draft = '';
  protected isTyping = false;
  protected messages: ChatMessage[] = [
    {
      id: 0,
      role: 'assistant',
      text: "Hi! I'm the InvisShield AI Assistant. Ask me about invisible grilles, site visits, or getting started.",
    },
  ];

  private nextMessageId = 1;
  private responseTimer?: ReturnType<typeof setTimeout>;
  private scrollFrameId?: number;

  ngOnDestroy(): void {
    if (this.responseTimer !== undefined) {
      clearTimeout(this.responseTimer);
    }

    if (this.scrollFrameId !== undefined && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.scrollFrameId);
    }
  }

  protected toggleChat(): void {
    this.isOpen = !this.isOpen;
  }

  protected closeChat(): void {
    this.isOpen = false;
  }

  protected updateDraft(event: Event): void {
    this.draft = (event.target as HTMLInputElement).value;
  }

  protected sendMessage(event: Event): void {
    event.preventDefault();
    const text = this.draft.trim();

    if (!text || this.isTyping) {
      return;
    }

    this.messages.push({ id: this.nextMessageId++, role: 'user', text });
    this.draft = '';
    this.isTyping = true;
    this.scrollToLatestMessage();

    this.responseTimer = setTimeout(() => {
      this.messages.push({
        id: this.nextMessageId++,
        role: 'assistant',
        text: this.getMockResponse(text),
      });
      this.isTyping = false;
      this.scrollToLatestMessage();
      this.responseTimer = undefined;
    }, 650);
  }

  private getMockResponse(message: string): string {
    const question = message.toLowerCase();

    if (/price|cost|quote|estimate/.test(question)) {
      return 'Pricing depends on the size and layout of your space. Book a free site visit so our team can understand your requirements and provide an estimate.';
    }

    if (/visit|appointment|book|schedule/.test(question)) {
      return 'We can help arrange a free site visit in Hyderabad. Share your preferred time with our team to get started.';
    }

    if (/balcony|window|grille|grill|invisible/.test(question)) {
      return 'InvisShield provides custom invisible grille solutions for homes. Our team can help you find an option for your balcony or windows.';
    }

    if (/where|location|hyderabad|service area/.test(question)) {
      return 'InvisShield serves Hyderabad. Contact our team to check availability for your location.';
    }

    return 'Thanks for reaching out! I can help with invisible grilles, site visits, and getting started. For specific details, our team will be happy to help.';
  }

  private scrollToLatestMessage(): void {
    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
      return;
    }

    if (this.scrollFrameId !== undefined) {
      window.cancelAnimationFrame(this.scrollFrameId);
    }

    this.scrollFrameId = window.requestAnimationFrame(() => {
      const messageList = this.messageList?.nativeElement;
      if (messageList) {
        messageList.scrollTop = messageList.scrollHeight;
      }
    });
  }
}
