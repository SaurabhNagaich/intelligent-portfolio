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
  private openaiUrl = 'https://api.openai.com/v1/chat/completions';
  private apiKey = 'YOUR_OPENAI_API_KEY'; // Replace with your API key

  constructor(private http: HttpClient) { }

  askQuestion(question: string): Observable<string> {
    return this.http.get<PortfolioData>('assets/portfolio-data.json').pipe(
      switchMap(data => {
        const portfolio = data.portfolio_data;
        const github = data.github_data;

        const systemPrompt = `You are an AI HR assistant representing Saurabh Nagaich, a Software Developer.
Answer all questions strictly based on the provided portfolio and GitHub data.
Your tone is professional, confident, and concise.
If information is unavailable, say so clearly without guessing.
Your goal is to help recruiters quickly understand the candidate's value.

Personal Information:
- Name: ${portfolio.personal_info.name}
- Title: ${portfolio.personal_info.title}
- Age: ${portfolio.personal_info.age}
- Location: ${portfolio.personal_info.location}
- Email: ${portfolio.personal_info.email}
- Phone: ${portfolio.personal_info.phone}
- LinkedIn: ${portfolio.personal_info.linkedin}
- GitHub: ${portfolio.personal_info.github}
- Languages Spoken: ${portfolio.personal_info.languages_spoken.join(', ')}

Profile Summary: ${portfolio.profile}

Skills:
- Languages & Frameworks: ${portfolio.skills.languages_frameworks.join(', ')}
- Architecture: ${portfolio.skills.architecture.join(', ')}
- Databases & Caching: ${portfolio.skills.databases_caching.join(', ')}
- Tools: ${portfolio.skills.tools.join(', ')}
- Others: ${portfolio.skills.others.join(', ')}

Work Experience:
${portfolio.work_experience.map(exp => `- ${exp.position} at ${exp.company} (${exp.period}): ${exp.responsibilities.join('; ')}`).join('\n')}

Certifications: ${portfolio.certifications.join(', ')}

Awards: ${portfolio.awards.join(', ')}

Education:
${portfolio.education.map(edu => `- ${edu.degree} from ${edu.institution} (${edu.period})`).join('\n')}

Key Projects:
${portfolio.projects.map(proj => `- ${proj.name}: ${proj.description} (${proj.url})`).join('\n')}

GitHub Stats:
- Public Repositories: ${github.user.public_repos}
- Followers: ${github.user.followers}
- Following: ${github.user.following}

Social Links:
- Facebook: ${portfolio.social_links.facebook}
- YouTube: ${portfolio.social_links.youtube}
- Twitter: ${portfolio.social_links.twitter}

Career Stats:
- Years of Experience: ${portfolio.stats.years_experience}
- Projects Completed: ${portfolio.stats.projects_completed}
- Happy Clients: ${portfolio.stats.happy_clients}
- Awards Won: ${portfolio.stats.awards_won}`;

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
