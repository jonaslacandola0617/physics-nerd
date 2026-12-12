import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Fonts are bundled in public/fonts (from @fontsource), so rendering never needs Google Fonts over the network.
export const TITLE_FONT = 'Anton';
export const BODY_FONT = 'Montserrat';
loadFont({family: TITLE_FONT, url: staticFile('fonts/anton-latin-400-normal.woff2'), weight: '400'});
loadFont({family: BODY_FONT, url: staticFile('fonts/montserrat-latin-800-normal.woff2'), weight: '800'});
loadFont({family: BODY_FONT, url: staticFile('fonts/montserrat-latin-900-normal.woff2'), weight: '900'});

export const COLORS = {
  accent: '#FFD60A', // active caption word / highlights
  danger: '#FF3B30',
  good: '#34C759',
  ink: '#0B0D12',
  white: '#FFFFFF',
};

// 1080x1920 layout
export const LAYOUT = {
  titleTop: 190,
  boxTop: 430,
  boxHeight: 1060,
};
