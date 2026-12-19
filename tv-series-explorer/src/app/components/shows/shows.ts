
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ShowService } from '../../services/show';
import { Show } from '../../models/show.model';
import { ShowCardComponent } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [FormsModule, ShowCardComponent],
  templateUrl: './shows.html',
  styleUrl: './shows.css'
})
export class ShowsComponent implements OnInit {

  private showService = inject(ShowService);

  shows: Show[] = [];

  searchName = '';
  selectedLanguage = '';
  selectedGenre = '';
  selectedRating = '';
  selectedStatus = '';

  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadShows();
  }

  loadShows(): void {

    this.loading = true;
    this.errorMessage = '';

    console.log('Loading all TV shows...');

    this.showService.getAllShows().subscribe({

      next: (data: Show[]) => {

        console.log('SHOWS RECEIVED:', data);
        console.log('TOTAL SHOWS:', data.length);

        this.shows = data;
        this.loading = false;

        console.log('LOADING:', this.loading);

      },

      error: (error) => {

        console.error('API ERROR:', error);

        this.errorMessage = 'Unable to load TV shows. Please try again.';
        this.loading = false;

      }

    });

  }

  searchShows(): void {

    if (!this.searchName.trim()) {
      this.loadShows();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.showService.searchShows(this.searchName.trim()).subscribe({

      next: (data) => {

        this.shows = data.map(item => item.show);
        this.loading = false;

        console.log('SEARCH RESULTS:', this.shows.length);

      },

      error: (error) => {

        console.error('SEARCH ERROR:', error);

        this.errorMessage = 'Unable to search shows. Please try again.';
        this.loading = false;

      }

    });

  }

  get languages(): string[] {

    return [...new Set(
      this.shows
        .map(show => show.language)
        .filter((language): language is string => !!language)
    )];

  }

  get genres(): string[] {

    return [...new Set(
      this.shows.flatMap(show => show.genres || [])
    )];

  }

  get filteredShows(): Show[] {

    return this.shows.filter(show => {

      const languageMatch =
        !this.selectedLanguage ||
        show.language === this.selectedLanguage;

      const genreMatch =
        !this.selectedGenre ||
        show.genres.includes(this.selectedGenre);

      const rating = show.rating?.average;

      const ratingMatch =
        !this.selectedRating ||
        (this.selectedRating === 'Not Rated' && rating == null) ||
        (this.selectedRating === 'Outstanding' && rating != null && rating >= 9) ||
        (this.selectedRating === 'Excellent' && rating != null && rating >= 8 && rating < 9) ||
        (this.selectedRating === 'Good' && rating != null && rating >= 6 && rating < 8) ||
        (this.selectedRating === 'Average' && rating != null && rating < 6);

      const statusMatch =
        !this.selectedStatus ||
        show.status === this.selectedStatus;

      return languageMatch && genreMatch && ratingMatch && statusMatch;

    });

  }

}
