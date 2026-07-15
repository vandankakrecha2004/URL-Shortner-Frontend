import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  inject,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Url } from '../../services/url';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private urlService = inject(Url);
  private cdr = inject(ChangeDetectorRef);
  longUrl = '';
  customAlias = '';
  expiresAt = '';

  private authService = inject(Auth);
  private router = inject(Router);

  urls: any[] = [];

  ngOnInit() {
    this.loadUrls();

    setInterval(() => {
      this.loadUrls();
    }, 5000);
  }

  createUrl() {
    const payload: any = {
      longUrl: this.longUrl,
    };

    if (this.customAlias) {
      payload.customAlias = this.customAlias;
    }

    if (this.expiresAt) {
      payload.expiresAt = new Date(this.expiresAt).toISOString();
    }

    this.urlService.create(payload).subscribe({
      next: () => {
        this.longUrl = '';
        this.customAlias = '';
        this.expiresAt = '';

        this.loadUrls();
      },
      error: (err) => {
        console.log(err);
        console.log(err.error);

        alert(err?.error?.message || JSON.stringify(err?.error) || 'Failed to create URL');
      },
    });
  }

  loadUrls() {
    this.urlService.getAll().subscribe((res: any) => {
      this.urls = res.data;
      this.cdr.detectChanges();
    });
  }

  deleteUrl(id: string) {
    if (!confirm('Delete this URL?')) {
      return;
    }

    this.urlService.delete(id).subscribe(() => {
      this.loadUrls();
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
