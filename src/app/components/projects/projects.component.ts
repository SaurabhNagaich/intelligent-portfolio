import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService, Repo } from '../../services/github.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  repos: Repo[] = [];

  constructor(private githubService: GithubService) {}

  ngOnInit() {
    this.githubService.getRepos().subscribe(repos => {
      this.repos = repos.slice(0, 6); // Show top 6
    });
  }
}
