import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { SearchService } from './SearchService';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'search/:id', renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      // Inject a service to fetch available IDs at build time
      const dataService = inject(SearchService);
      const ids = await dataService.getIds();
      return ids.map(item => ({ id: String(item.id) }));
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
