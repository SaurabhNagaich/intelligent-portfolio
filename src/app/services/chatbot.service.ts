import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, switchMap } from 'rxjs';

interface ResumeData {
  resume_text: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  private openaiUrl = 'https://api.openai.com/v1/chat/completions';
  private apiKey = 'YOUR_OPENAI_API_KEY'; // Replace with your API key

  constructor(private http: HttpClient) { }

  askQuestion(question: string): Observable<string> {
    return this.http.get<ResumeData>('assets/resume.json').pipe(
      switchMap(resume => {
        const systemPrompt = `You are an AI HR assistant representing the portfolio owner.
Answer all questions strictly based on the provided resume, projects, and portfolio data.
Your tone is professional, confident, and concise.
If information is unavailable, say so clearly without guessing.
Your goal is to help recruiters quickly understand the candidate's value.

Resume Data:
${resume.resume_text}`;

        const messages = [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: question }
        ];

        const body = {
          model: 'gpt-3.5-turbo',
          messages: messages,
          max_tokens: 300
        };

        return this.http.post<any>(this.openaiUrl, body, {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }).pipe(
          map(response => response.choices[0].message.content.trim())
        );
      })
    );
  }
}
