import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Analytics } from '../../services/analytics';

@Component({
  selector: 'app-stats',
  imports: [CommonModule],
  templateUrl: './stats.html',
  styleUrl: './stats.css',
})
export class Stats implements OnInit {
  private route = inject(ActivatedRoute);
  private analyticsService = inject(Analytics);
  private cdr = inject(ChangeDetectorRef);

  stats: any[] = [];
  referrers: any[] = [];

  urlId = '';

  ngOnInit(): void {
    this.urlId = this.route.snapshot.paramMap.get('id') || '';

    this.loadStats();
    this.loadReferrers();
    this.cdr.detectChanges();
  }

  loadStats() {
    this.analyticsService.getStats(this.urlId).subscribe({
      next: (res: any) => {
        this.stats = res.data || [];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  loadReferrers() {
    this.analyticsService.getReferrers(this.urlId).subscribe({
      next: (res: any) => {
        this.referrers = res.data || [];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
