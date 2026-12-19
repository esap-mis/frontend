import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly loadingCount = signal(0);
  loading$ = this.loadingCount.asReadonly();

  isLoading(): boolean {
    return this.loadingCount() > 0;
  }

  inc(): void {
    this.loadingCount.update((c) => c + 1);
  }

  dec(): void {
    this.loadingCount.update((c) => Math.max(0, c - 1));
  }
}
