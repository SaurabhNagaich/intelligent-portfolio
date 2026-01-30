import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { CertificationsComponent } from './components/certifications/certifications.component';
import { PublicationsComponent } from './components/publications/publications.component';
import { VolunteeringComponent } from './components/volunteering/volunteering.component';
import { HonorsComponent } from './components/honors/honors.component';
import { AwardsComponent } from './components/awards/awards.component';
import { ChatbotComponent } from './components/chatbot/chatbot.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    CertificationsComponent,
    PublicationsComponent,
    VolunteeringComponent,
    HonorsComponent,
    AwardsComponent,
    ChatbotComponent,
    ContactComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'intelligent-portfolio';
}
