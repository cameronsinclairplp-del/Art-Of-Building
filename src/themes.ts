// One Astryx theme for each topic. The colours are in docs/SPEC.md, design, and in docs/SSF.md, site.
import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';
import type {TopicId} from './types';

// Fill, text on the fill, coloured text in light mode, coloured text in dark mode.
const COLOURS = [
  '#0A84FF #011A3A #0569CD #529EFE', '#30B0C7 #001F25 #0E7485 #30B0C7', '#FFB300 #271700 #8D6204 #FFB300', '#8E7CFF #191339 #6B54D4 #9A8EFD',
  '#FF6482 #340812 #C62C54 #FC6E87', '#A3C614 #171E00 #5D720A #A3C614', '#5AC8FA #001E2C #017299 #5AC8FA', '#FF8A3D #2F1000 #A9510B #FF8A3D',
  '#FFDD33 #211A00 #7B6802 #FFDD33', '#34C759 #002206 #0A7B2F #34C759', '#1DB990 #002117 #03795C #1DB990', '#FF5A4F #340907 #CC2423 #FD7265',
  '#FF6AC9 #2F0922 #BE298F #FF6AC9', '#E27BF0 #290D2D #A33EB1 #E27BF0',
];
const SSF = ['#B3A6D9 #1C1533 #5B4B94 #BDB2E2', '#C9A66B #2A1E08 #7A5A1E #D4B47C', '#8FBF9F #0E2416 #2F6B45 #9CCBAB', '#9FB4C7 #0F1C28 #3F5F7A #A9BDCF', '#D98E73 #2E120A #9A4A2E #E09A80', '#B5B35C #23220A #6A681B #C2C06C'];

const base = defineTheme({
  name: 'aob', extends: neutralTheme,
  typography: {
    scale: {base: 17, ratio: 1.2},
    body: {family: 'Inter Variable', fallbacks: '-apple-system, "Segoe UI", system-ui, sans-serif'},
    heading: {family: 'Inter Variable', fallbacks: '-apple-system, "Segoe UI", system-ui, sans-serif'},
  },
  tokens: {
    '--color-background-body': ['#F2F2F7', '#0B0B0D'], '--color-background-card': ['#FFFFFF', '#1C1C1E'], '--color-background-surface': ['#FFFFFF', '#1C1C1E'],
    '--color-text-primary': ['#1C1C1E', '#F2F2F7'], '--color-text-secondary': ['#5B5B62', '#A9A9B2'], '--color-border': ['#D9D9E0', '#3A3A40'], '--color-border-control': ['#8A8A94', '#6E6E78'],
    '--radius-container': '22px', '--radius-element': '14px',
  },
  components: {
    button: {base: {minHeight: '48px', fontWeight: '600', paddingInline: '22px'}, 'size:sm': {minHeight: '40px', paddingInline: '16px'}},
    'text-input': {base: {minHeight: '48px', paddingInline: '14px'}},
    'text-area-control': {base: {paddingInline: '14px', paddingBlock: '10px'}},
    card: {base: {padding: '24px'}},
  },
});
const make = (id: TopicId, colours: string) => { const [fill, on, light, dark] = colours.split(' '); return defineTheme({
  name: `aob-${id}`, extends: base,
  tokens: {'--color-accent': [fill, fill], '--color-on-accent': [on, on], '--color-text-accent': [light, dark], '--color-icon-accent': [light, dark]},
}); };
/** The theme of a topic by its id: 0 to 14, or S0 to S5. */
export const themes = Object.fromEntries([...[COLOURS[0], ...COLOURS].map((c, i) => [i, make(i, c)]), ...SSF.map((c, i) => [`S${i}`, make(`S${i}`, c)])]) as Record<TopicId, ReturnType<typeof make>>;
