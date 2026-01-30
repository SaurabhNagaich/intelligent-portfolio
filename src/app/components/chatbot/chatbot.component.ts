import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatbotService } from '../../services/chatbot.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.scss'
})
export class ChatbotComponent {
  messages: { text: string; isUser: boolean }[] = [];
  userInput = '';
  isLoading = false;

  constructor(private chatbotService: ChatbotService) {}

  sendMessage() {
    if (!this.userInput.trim()) return;

    this.messages.push({ text: this.userInput, isUser: true });
    const question = this.userInput;
    this.userInput = '';
    this.isLoading = true;

    this.chatbotService.askQuestion(question).subscribe({
      next: (response) => {
        this.messages.push({ text: response, isUser: false });
        this.isLoading = false;
      },
      error: (error) => {
        this.messages.push({ text: 'Sorry, I encountered an error. Please try again.', isUser: false });
        this.isLoading = false;
      }
    });
  }
}
