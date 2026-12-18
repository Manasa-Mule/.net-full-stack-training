
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';
import { MovieHighlight } from '../../directives/movie-highlight';
import { TrendingMovie } from '../../directives/trending-movie';
import { DiscountPipe } from '../../pipes/discount-pipe';
import { MovieDurationPipe } from '../../pipes/movie-duration-pipe';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [
    CommonModule,
    MovieHighlight,
    TrendingMovie,
    DiscountPipe,
    MovieDurationPipe
  ],
  templateUrl: './movie-card.html'
})
export class MovieCard {

  @Input() movie!: Movie;

  @Output() bookTicket = new EventEmitter<number>();

  bookNow() {
    this.bookTicket.emit(this.movie.id);
  }
}
