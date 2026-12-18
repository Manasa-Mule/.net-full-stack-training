
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Movie } from '../../models/movie';
import { movieData } from '../../data/movie-data';
import { MovieCard } from '../movie-card/movie-card';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, FormsModule, MovieCard],
  templateUrl: './movies.html'
})
export class Movies {

  movies: Movie[] = movieData;

  selectedLanguage: string = 'All';
  selectedStatus: string = 'All';
  selectedTiming: string = '10:00 AM';

  showTimings: string[] = [
    '10:00 AM',
    '1:00 PM',
    '4:00 PM',
    '7:00 PM',
    '10:00 PM'
  ];

  selectedMovie: Movie | null = null;

  get languages(): string[] {
    return [...new Set(this.movies.map(movie => movie.language))];
  }

  get filteredMovies(): Movie[] {
    return this.movies.filter(movie => {
      const languageMatch =
        this.selectedLanguage === 'All' ||
        movie.language === this.selectedLanguage;

      const statusMatch =
        this.selectedStatus === 'All' ||
        movie.status === this.selectedStatus;

      return languageMatch && statusMatch;
    });
  }

  bookMovie(movieId: number) {

    const movie = this.movies.find(m => m.id === movieId);

    if (movie && movie.availableSeats > 0 &&
        movie.status === 'Now Showing') {

      movie.availableSeats--;

      if (movie.availableSeats === 0) {
        movie.status = 'Housefull';
      }

      this.selectedMovie = movie;

      alert('Ticket booked successfully!');
    }
  }
}
