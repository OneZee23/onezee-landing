import type { Locale } from '../steam/copy';
import type { LibraryProject } from './work';
import { roadtrack } from './stories/roadtrack';
import { track } from './stories/track';
import { lifetrack } from './stories/lifetrack';
import { worttrack } from './stories/worttrack';
import { onezee } from './stories/onezee';
import { fraggram } from './stories/fraggram';

interface Chapter {
  title: string;
  text: string[];
  links?: [string, string][];
  diagram?: {
    rows: [string, string][];
    caption: string;
  };
}

export type Story = Record<Locale, Chapter[]>;

export const stories: Record<LibraryProject, Story> = {
  roadtrack, track, lifetrack, worttrack, onezee, fraggram,
};
