import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Repo {
  name: string;
  description: string;
  html_url: string;
  topics: string[];
  homepage?: string;
  updated_at: string;
  stargazers_count: number;
}

@Injectable({
  providedIn: 'root'
})
export class GithubService {
  private apiUrl = 'https://api.github.com/users/SaurabhNagaich/repos?sort=updated&per_page=100';

  constructor(private http: HttpClient) { }

  getRepos(): Observable<Repo[]> {
    return this.http.get<Repo[]>(this.apiUrl);
  }
}
