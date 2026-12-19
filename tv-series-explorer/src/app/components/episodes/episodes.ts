
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

import { ShowService } from '../../services/show';
import { Episode } from '../../models/show.model';

import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [
    FormsModule,
    DatePipe,
    RuntimeFormatPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './episodes.html',
  styleUrl: './episodes.css'
})
export class EpisodesComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private showService = inject(ShowService);

  episodes: Episode[] = [];
  selectedSeason = '';
  loading = false;
  errorMessage = '';
  showId = 0;

  ngOnInit(): void {
    this.showId = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(this.showId) || this.showId <= 0) {
      this.errorMessage = 'Invalid show ID';
      return;
    }

    this.loading = true;

    this.showService.getEpisodesByShowId(this.showId).subscribe({
      next: (data) => {
        this.episodes = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load episodes';
        this.loading = false;
      }
    });
  }

  get seasons(): number[] {
    return [...new Set(this.episodes.map(e => e.season))]
      .sort((a, b) => a - b);
  }

  get filteredEpisodes(): Episode[] {
    if (!this.selectedSeason) {
      return this.episodes;
    }

    return this.episodes.filter(
      e => e.season === Number(this.selectedSeason)
    );
  }

  goBack(): void {
    this.router.navigate(['/shows', this.showId]);
  }
}
