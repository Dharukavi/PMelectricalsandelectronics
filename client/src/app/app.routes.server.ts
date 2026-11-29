import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'ac-repair-coimbatore', renderMode: RenderMode.Prerender },
  { path: 'refrigerator-repair-coimbatore', renderMode: RenderMode.Prerender },
  { path: 'washing-machine-repair-coimbatore', renderMode: RenderMode.Prerender },
  { path: 'microwave-oven-repair-coimbatore', renderMode: RenderMode.Prerender },
  { path: 'privacy-policy', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server }
];
