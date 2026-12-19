import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Show, Episode, SearchResult } from '../models/show.model';

@Injectable({
  providedIn: 'root'
})
export class ShowService {

  private http = inject(HttpClient);

  private apiUrl = 'https://api.tvmaze.com';

  getAllShows(): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.apiUrl}/shows?page=0`);
  }

  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(`${this.apiUrl}/shows/${id}`);
  }

  searchShows(name: string): Observable<SearchResult[]> {
    return this.http.get<SearchResult[]>(
      `${this.apiUrl}/search/shows?q=${encodeURIComponent(name)}`
    );
  }

  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http.get<Episode[]>(
      `${this.apiUrl}/shows/${id}/episodes`
    );
  }
}
