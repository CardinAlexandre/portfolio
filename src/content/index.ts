import type { Lang } from '../routes';
import { en } from './en';
import { fr } from './fr';
import type { Content } from './types';

export const contents: Record<Lang, Content> = { fr, en };
