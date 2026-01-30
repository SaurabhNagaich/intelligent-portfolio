import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, switchMap } from 'rxjs';

interface PortfolioData {
  portfolio_data: {
    personal_info: {
      name: string;
      title: string;
      email: string;
      phone: string;
      linkedin: string;
      github: string;
      location: string;
      age: number;
      languages_spoken: string[];
    };
    profile: string;
    skills: {
      languages_frameworks: string[];
      architecture: string[];
      databases_caching: string[];
      tools: string[];
      others: string[];
      ai: string[];
    };
    work_experience: Array<{
      position: string;
      company: string;
      period: string;
      responsibilities: string[];
    }>;
    certifications: string[];
    awards: string[];
    education: Array<{
      degree: string;
      institution: string;
      period: string;
    }>;
    projects: Array<{
      name: string;
      url: string;
      description: string;
    }>;
    social_links: {
      facebook: string;
      youtube: string;
      twitter: string;
    };
    stats: {
      years_experience: string;
      projects_completed: string;
      happy_clients: string;
      awards_won: string;
    };
  };
  github_data: {
    user: {
      login: string;
      name: string;
      bio: string;
      location: string;
      email: string;
      public_repos: number;
      followers: number;
      following: number;
    };
    repositories: any[];
  };
}

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  // Client requirement collection
  public isClientMode = false;
  public currentStep = 0;
  public clientData: any = {};

  private clientSteps = [
    { key: 'clientType', question: 'Aap Student ho ya Business / Individual / Startup?', options: ['Student', 'Business', 'Individual', 'Startup'] },
    { key: 'projectType', question: 'Aapko kis type ka project chahiye? (Website / Mobile App / Software / Final Year Project / Portfolio / E-commerce / Other)', options: [] },
    { key: 'description', question: 'Thoda detail mai bataiye project ka idea kya hai? (Agar student ho to: college project, final year, mini project, etc.)', options: [] },
    { key: 'technology', question: 'Koi specific technology chahiye? (Jaise: HTML, React, Python, Java, Android, Flutter, etc. Agar nahi pata, to "Not sure" likh sakte ho)', options: [] },
    { key: 'timeline', question: 'Project kitne din / weeks / months mai chahiye?', options: [] },
    { key: 'budget', question: 'Aapka approx budget kya hai? (Kitne rupee aap de sakte ho? Range bhi chalegi)', options: [] },
    { key: 'services', question: 'Kaun-kaun si services chahiye? (Design (UI/UX), Development, Source Code, Documentation, Deployment / Hosting, Maintenance / Support, Presentation / Viva Support (for students))', options: [] },
    { key: 'reference', question: 'Koi reference website / app / sample hai jo aapko pasand ho?', options: [] },
    { key: 'name', question: 'Aapka Name kya hai?', options: [] },
    { key: 'email', question: 'Aapka Email ID kya hai?', options: [] },
    { key: 'contact', question: 'Aapka WhatsApp / Phone Number kya hai?', options: [] },
    { key: 'notes', question: 'Koi aur special requirement ya message jo aap batana chahte ho?', options: [] }
  ];

  constructor(private http: HttpClient) { }

  startClientMode(): string {
    this.isClientMode = true;
    this.currentStep = 0;
    this.clientData = {};
    return 'Namaste! मैं Saurabh का Freelancer Developer Assistant हूँ। मैं आपकी project requirements collect करूँगा।\n\n' + this.clientSteps[0].question;
  }

  handleClientQuestion(answer: string): Observable<string> {
    return new Observable(observer => {
      const step = this.clientSteps[this.currentStep];
      this.clientData[step.key] = answer;

      this.currentStep++;

      if (this.currentStep < this.clientSteps.length) {
        const nextStep = this.clientSteps[this.currentStep];
        observer.next(`Thanks! ${nextStep.question}`);
      } else {
        // Generate summary
        const summary = this.generateSummary();
        this.sendToAdmin(summary);
        this.isClientMode = false;
        observer.next(`Thank you! Here's a summary of your requirements:\n\n${summary}\n\nSaurabh will contact you soon at saurabhnagaich320@gmail.com`);
      }
      observer.complete();
    });
  }

  private generateSummary(): string {
    return `Client Summary Format

Client Type: ${this.clientData.clientType}
Name: ${this.clientData.name}
Email: ${this.clientData.email}
Contact Number: ${this.clientData.contact}
Project Type: ${this.clientData.projectType}
Project Description: ${this.clientData.description}
Technology: ${this.clientData.technology}
Timeline: ${this.clientData.timeline}
Budget: ${this.clientData.budget}
Services Required: ${this.clientData.services}
Additional Notes: ${this.clientData.notes}`;
  }

  private sendToAdmin(summary: string): void {
    // In a real app, this would send an email
    console.log('Sending to admin:', summary);
    // Simulate email send
    alert('Summary sent to admin email: saurabhnagaich320@gmail.com\n\n' + summary);
  }

  askQuestion(question: string): Observable<string> {
    if (this.isClientMode) {
      return this.handleClientQuestion(question);
    }

    return this.http.get<PortfolioData>('assets/portfolio-data.json').pipe(
      switchMap(data => {
        const portfolio = data.portfolio_data;
        const github = data.github_data;

        // Use keyword-based search
        return this.getKeywordResponse(question, portfolio, github);
      })
    );
  }

  private getKeywordResponse(question: string, portfolio: any, github: any): Observable<string> {
    const lowerQuestion = question.toLowerCase();

    // Define keyword mappings
    const responses: { [key: string]: string } = {
      'name': 'My name is ' + portfolio.personal_info.name + '.',
      'title': 'I am a ' + portfolio.personal_info.title + '.',
      'age': 'I am ' + portfolio.personal_info.age + ' years old.',
      'location': 'I am located in ' + portfolio.personal_info.location + '.',
      'email': 'You can reach me at ' + portfolio.personal_info.email + '.',
      'phone': 'My phone number is ' + portfolio.personal_info.phone + '.',
      'linkedin': 'My LinkedIn profile: ' + portfolio.personal_info.linkedin,
      'github': 'My GitHub profile: ' + portfolio.personal_info.github,
      'languages': 'Languages spoken: ' + portfolio.personal_info.languages_spoken.join(', '),
      'profile': portfolio.profile,
      'skills': 'Skills:\n- Languages & Frameworks: ' + portfolio.skills.languages_frameworks.join(', ') + '\n- Architecture: ' + portfolio.skills.architecture.join(', ') + '\n- Databases & Caching: ' + portfolio.skills.databases_caching.join(', ') + '\n- Tools: ' + portfolio.skills.tools.join(', ') + '\n- Others: ' + portfolio.skills.others.join(', ') + '\n- AI: ' + portfolio.skills.ai.join(', '),
      'experience': 'Work Experience:\n' + portfolio.work_experience.map((exp: any) => '- ' + exp.position + ' at ' + exp.company + ' (' + exp.period + '): ' + exp.responsibilities.join('; ')).join('\n'),
      'certifications': 'Certifications: ' + portfolio.certifications.join(', '),
      'awards': 'Awards: ' + portfolio.awards.join(', '),
      'education': 'Education:\n' + portfolio.education.map((edu: any) => '- ' + edu.degree + ' from ' + edu.institution + ' (' + edu.period + ')').join('\n'),
      'projects': 'Key Projects:\n' + portfolio.projects.map((proj: any) => '- ' + proj.name + ': ' + proj.description + ' (' + proj.url + ')').join('\n'),
      'stats': 'GitHub Stats:\n- Public Repositories: ' + github.user.public_repos + '\n- Followers: ' + github.user.followers + '\n- Following: ' + github.user.following + '\nCareer Stats:\n- Years of Experience: ' + portfolio.stats.years_experience + '\n- Projects Completed: ' + portfolio.stats.projects_completed + '\n- Happy Clients: ' + portfolio.stats.happy_clients + '\n- Awards Won: ' + portfolio.stats.awards_won,
      'social': 'Social Links:\n- Facebook: ' + portfolio.social_links.facebook + '\n- YouTube: ' + portfolio.social_links.youtube + '\n- Twitter: ' + portfolio.social_links.twitter
    };

    // Check for exact keyword matches
    for (const key in responses) {
      if (lowerQuestion.includes(key)) {
        return new Observable(observer => {
          observer.next(responses[key] + '\n\nFor more details, contact me at ' + portfolio.personal_info.email);
          observer.complete();
        });
      }
    }

    // Default response if no keyword matches
    return new Observable(observer => {
      observer.next('I\'m Saurabh Nagaich, a Software Developer. I can tell you about my skills, experience, projects, or qualifications. What would you like to know?\n\nContact: ' + portfolio.personal_info.email);
      observer.complete();
    });
  }
}
