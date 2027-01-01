import sections from '../data/sections.json';

// Every section is on unless its switch in the CMS is turned off.
type Key = 'heroMedia' | 'skillsBand' | 'selectedWork' | 'homeWriting' | 'blog' | 'about' | 'portrait' | 'experience' | 'skills';
export const show = (key: Key): boolean => (sections as Record<string, unknown>)[key] !== false;
