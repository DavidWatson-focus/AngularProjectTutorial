import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SearchService {
  getIds(): Promise<{ id: string }[]> {
    // Simulate server-side data fetching
    return Promise.resolve([
      { id: '1' },
      { id: '2' },
      { id: '3' }
    ]);
  }
}