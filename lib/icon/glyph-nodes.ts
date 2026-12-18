/*! Local SVG geometry; Lucide-derived entries use ISC/MIT. See /licenses/lucide.txt. */
import type { IIconGlyphNode } from './glyph-types'

export const GLYPH_NODES: Readonly<Record<string, readonly IIconGlyphNode[]>> = {
  'card-hand': [
    { tag: 'path', attributes: { d: 'm6 19-4-11 4-2m2 12L6 4l5-1m1 14 1-14 7 1' } },
    { tag: 'path', attributes: { d: 'm10 19 4-13 8 2-4 13z' } },
    { tag: 'path', attributes: { d: 'm14 13 2-2 1 3-2 2z', fill: 'currentColor' } },
  ],
  'character-creator': [
    { tag: 'circle', attributes: { cx: '9', cy: '7', r: '4' } },
    { tag: 'path', attributes: { d: 'M2 21v-2a7 7 0 0 1 14 0v2' } },
    { tag: 'path', attributes: { d: 'M19 4v8m-4-4h8' } },
  ],
  'board-settings': [
    {
      tag: 'path',
      attributes: {
        d: 'M15.6 10.2V6.8a1.4 1.4 0 0 0-.7-1.2L10.2 3a1.4 1.4 0 0 0-1.4 0L4.1 5.6a1.4 1.4 0 0 0-.7 1.2v5.4a1.4 1.4 0 0 0 .7 1.2l4.7 2.6a1.4 1.4 0 0 0 1.4 0l.8-.4',
      },
    },
    { tag: 'circle', attributes: { cx: '16.5', cy: '16.5', r: '2.6' } },
    {
      tag: 'path',
      attributes: {
        d: 'M16.5 12v1.8m0 5.4V21M12 16.5h1.8m5.4 0H21m-7.7-3.2 1.3 1.3m3.8 3.8 1.3 1.3m0-6.4-1.3 1.3m-3.8 3.8-1.3 1.3',
      },
    },
  ],
  'marker-remove': [
    {
      tag: 'path',
      attributes: {
        d: 'M17 9.5a7 7 0 1 0-14 0c0 4.4 4.8 9 6.5 10.4a.8.8 0 0 0 1 0c.6-.5 1.3-1.2 2-2',
      },
    },
    { tag: 'circle', attributes: { cx: '10', cy: '9.5', r: '2.5' } },
    { tag: 'path', attributes: { d: 'm15 15 5 5m0-5-5 5' } },
  ],
  quill: [
    { tag: 'path', attributes: { d: 'M7 17c-2-4 1-9 5-12 3-2 6-2 9-2 0 3-1 7-4 10-3 3-7 5-10 4Z' } },
    { tag: 'path', attributes: { d: 'm3 21 12-12M7 21h6' } },
  ],
  play: [{ tag: 'polygon', attributes: { points: '8 4 20 12 8 20', fill: 'currentColor' } }],
  pause: [
    { tag: 'rect', attributes: { x: '7', y: '5', width: '3', height: '14', rx: '1', fill: 'currentColor' } },
    { tag: 'rect', attributes: { x: '14', y: '5', width: '3', height: '14', rx: '1', fill: 'currentColor' } },
  ],
  'measure-line': [
    { tag: 'path', attributes: { d: 'm3.5 16.5 13-13 4 4-13 13z', 'stroke-width': '1.55', fill: 'currentColor', 'fill-opacity': '.12' } },
    { tag: 'path', attributes: { d: 'm7 13 2 2m1-5 3 3m0-6 2 2', 'stroke-width': '1.35' } },
  ],
  'measure-radial': [
    { tag: 'circle', attributes: { cx: '12', cy: '12', r: '8.5', 'stroke-dasharray': '1.3 3.1', 'stroke-width': '1.45' } },
    { tag: 'path', attributes: { d: 'M12 12l6-6m-4.5 0H18v4.5', 'stroke-width': '1.55' } },
    { tag: 'circle', attributes: { cx: '12', cy: '12', r: '1.3', fill: 'currentColor', stroke: 'none' } },
  ],
  'measure-circle': [
    { tag: 'circle', attributes: { cx: '12', cy: '12', r: '8.5', 'stroke-width': '1.5', fill: 'currentColor', 'fill-opacity': '.12' } },
    { tag: 'path', attributes: { d: 'M7 13.5 13.5 7m-5 10 8.5-8.5M13 18l5-5', 'stroke-width': '1.15', opacity: '.7' } },
  ],
  'measure-cone': [
    { tag: 'path', attributes: { d: 'M17 5 3 12l14 7', 'stroke-width': '1.5', fill: 'currentColor', 'fill-opacity': '.12' } },
    { tag: 'ellipse', attributes: { cx: '17', cy: '12', rx: '3.6', ry: '7', 'stroke-width': '1.4' } },
    { tag: 'path', attributes: { d: 'M7 12h10', 'stroke-dasharray': '1 2', 'stroke-width': '1.15', opacity: '.75' } },
  ],
  'measure-pyramid': [
    { tag: 'path', attributes: { d: 'M12 3.5 3.5 16l8.5 4.5 8.5-4.5L12 3.5zm0 0v17', 'stroke-width': '1.5', fill: 'currentColor', 'fill-opacity': '.1' } },
    { tag: 'path', attributes: { d: 'm3.5 16 8.5-4 8.5 4', 'stroke-width': '1.15', 'stroke-dasharray': '1.2 2', opacity: '.65' } },
  ],
  'measure-arc': [
    { tag: 'path', attributes: { d: 'M12 19 4 10a12 12 0 0 1 16 0l-8 9Z', 'stroke-width': '1.55', fill: 'currentColor', 'fill-opacity': '.12' } },
    { tag: 'path', attributes: { d: 'M8.5 15a5 5 0 0 1 7 0', 'stroke-width': '1.25', opacity: '.8' } },
  ],
  'measure-sphere': [
    { tag: 'circle', attributes: { cx: '12', cy: '12', r: '8.5', 'stroke-width': '1.5' } },
    { tag: 'ellipse', attributes: { cx: '12', cy: '12', rx: '4', ry: '8.5', transform: 'rotate(25 12 12)', 'stroke-width': '1.25' } },
    { tag: 'path', attributes: { d: 'M4 10c3 4 9 6 16 4', 'stroke-width': '1.2', opacity: '.64' } },
  ],
  'effect-pulse': [
    { tag: 'circle', attributes: { cx: '12', cy: '12', r: '9' } },
    { tag: 'path', attributes: { d: 'M12 7l1.4 3.6L17 12l-3.6 1.4L12 17l-1.4-3.6L7 12l3.6-1.4z' } },
  ],
  'effect-cone': [{ tag: 'path', attributes: { d: 'M4 20 8 4c5 0 10 4 12 9L4 20Zm2-7c3 0 5 2 6 4M8 8c4 0 7 3 9 6' } }],
  'effect-sweep': [
    { tag: 'path', attributes: { d: 'M12 3a9 9 0 1 0 9 9m-9-5a5 5 0 1 0 5 5m-5 0 6-6' } },
    { tag: 'circle', attributes: { cx: '12', cy: '12', r: '1' } },
  ],
  'effect-beam': [{ tag: 'path', attributes: { d: 'm3 20 15-15m-10 15L21 7M14 4h4m2 3v4M3 13l4-4' } }],
  'transform-scale': [
    { tag: 'path', attributes: { d: 'M3 14h7v7H3zM5 10V4h15v15h-6', 'stroke-dasharray': '3 2' } },
    { tag: 'path', attributes: { d: 'M3 14h7v7H3zM10 14l6-6m-5 0h5v5' } },
  ],
  'transform-rotate': [
    { tag: 'path', attributes: { d: 'm7 9 5-3 5 3v6l-5 3-5-3zM7 9l5 3 5-3m-5 3v6' } },
    { tag: 'path', attributes: { d: 'M3.8 10.5c-3.7 4.8 3.2 10 10.7 9.2 5.7-.6 8.6-4.5 6-7.7m-1.1 4.4.7-4.9 3 .9' } },
  ],
  'window-popout': [
    { tag: 'path', attributes: { d: 'M13 4h7v7m0-7-9 9' } },
    { tag: 'path', attributes: { d: 'M10 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4' } },
  ],
  'window-restore': [
    { tag: 'path', attributes: { d: 'M12 16V3m-5 5 5-5 5 5' } },
    { tag: 'path', attributes: { d: 'M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5' } },
  ],
  'window-maximize': [{ tag: 'rect', attributes: { x: '4', y: '4', width: '16', height: '16', rx: '2' } }],
  armchair: [
    {
      tag: 'path',
      attributes: {
        d: 'M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M5 18v2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M19 18v2',
      },
    },
  ],
  'arrow-down': [
    {
      tag: 'path',
      attributes: {
        d: 'M12 5v14',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm19 12-7 7-7-7',
      },
    },
  ],
  'arrow-left': [
    {
      tag: 'path',
      attributes: {
        d: 'm12 19-7-7 7-7',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M19 12H5',
      },
    },
  ],
  'arrow-right': [
    {
      tag: 'path',
      attributes: {
        d: 'M5 12h14',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm12 5 7 7-7 7',
      },
    },
  ],
  'arrow-up': [
    {
      tag: 'path',
      attributes: {
        d: 'm5 12 7-7 7 7',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 19V5',
      },
    },
  ],
  'badge-check': [
    {
      tag: 'path',
      attributes: {
        d: 'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm16 9-5.5 5.5L8 12',
      },
    },
  ],
  ban: [
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '12',
        r: '10',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M4.929 4.929 19.07 19.071',
      },
    },
  ],
  'bell-ring': [
    {
      tag: 'path',
      attributes: {
        d: 'M10.268 21a2 2 0 0 0 3.464 0',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M22 8c0-2.3-.8-4.3-2-6',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M4 2C2.8 3.7 2 5.7 2 8',
      },
    },
  ],
  blocks: [
    {
      tag: 'path',
      attributes: {
        d: 'M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2',
      },
    },
    {
      tag: 'rect',
      attributes: {
        x: '14',
        y: '2',
        width: '8',
        height: '8',
        rx: '1',
      },
    },
  ],
  'book-open': [
    {
      tag: 'path',
      attributes: {
        d: 'M12 5v16',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z',
      },
    },
  ],
  box: [
    {
      tag: 'path',
      attributes: {
        d: 'M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm3.3 7 8.7 5 8.7-5',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 22V12',
      },
    },
  ],
  brain: [
    {
      tag: 'path',
      attributes: {
        d: 'M12 18V5',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M17.997 5.125a4 4 0 0 1 2.526 5.77',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M18 18a4 4 0 0 0 2-7.464',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M6 18a4 4 0 0 1-2-7.464',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M6.003 5.125a4 4 0 0 0-2.526 5.77',
      },
    },
  ],
  brush: [
    {
      tag: 'path',
      attributes: {
        d: 'm11 10 3 3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031',
      },
    },
  ],
  'building-2': [
    {
      tag: 'path',
      attributes: {
        d: 'M10 12h4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M10 8h4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M14 21v-3a2 2 0 0 0-4 0v3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16',
      },
    },
  ],
  check: [
    {
      tag: 'path',
      attributes: {
        d: 'M20 6 9 17l-5-5',
      },
    },
  ],
  'chevron-down': [
    {
      tag: 'path',
      attributes: {
        d: 'm6 9 6 6 6-6',
      },
    },
  ],
  'circle-dot': [
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '12',
        r: '1',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '12',
        r: '10',
      },
    },
  ],
  cloud: [
    {
      tag: 'path',
      attributes: {
        d: 'M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z',
      },
    },
  ],
  coins: [
    {
      tag: 'path',
      attributes: {
        d: 'M13.744 17.736a6 6 0 1 1-7.48-7.48',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M15 6h1v4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm6.134 14.768.866-.5 2 3.464',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '16',
        cy: '8',
        r: '6',
      },
    },
  ],
  copy: [
    {
      tag: 'rect',
      attributes: {
        width: '14',
        height: '14',
        x: '8',
        y: '8',
        rx: '2',
        ry: '2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
      },
    },
  ],
  crown: [
    {
      tag: 'path',
      attributes: {
        d: 'M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M5 21h14',
      },
    },
  ],
  dna: [
    {
      tag: 'path',
      attributes: {
        d: 'm10 16 1.5 1.5',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm14 8-1.5-1.5',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M15 2c-1.798 1.998-2.518 3.995-2.807 5.993',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm16.5 10.5 1 1',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm17 6-2.891-2.891',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M2 15c6.667-6 13.333 0 20-6',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm20 9 .891.891',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M3.109 14.109 4 15',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm6.5 12.5 1 1',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm7 18 2.891 2.891',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M9 22c1.798-1.998 2.518-3.995 2.807-5.993',
      },
    },
  ],
  'door-open': [
    {
      tag: 'path',
      attributes: {
        d: 'M10 21H2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M10 3H7a2 2 0 00-2 2v16',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M14 12h.01',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M19 21V5a2 2 0 00-1.675-1.974l-6.163-1.013A1 1 0 0010 3v18a1 1 0 001.124.992z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M22 21h-3',
      },
    },
  ],
  eraser: [
    {
      tag: 'path',
      attributes: {
        d: 'M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm5.082 11.09 8.828 8.828',
      },
    },
  ],
  eye: [
    {
      tag: 'path',
      attributes: {
        d: 'M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '12',
        r: '3',
      },
    },
  ],
  'eye-off': [
    {
      tag: 'path',
      attributes: {
        d: 'M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M14.084 14.158a3 3 0 0 1-4.242-4.242',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm2 2 20 20',
      },
    },
  ],
  flag: [
    {
      tag: 'path',
      attributes: {
        d: 'M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528',
      },
    },
  ],
  flame: [
    {
      tag: 'path',
      attributes: {
        d: 'M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4',
      },
    },
  ],
  'flask-conical': [
    {
      tag: 'path',
      attributes: {
        d: 'M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M6.453 15h11.094',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M8.5 2h7',
      },
    },
  ],
  'flower-2': [
    {
      tag: 'path',
      attributes: {
        d: 'M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '8',
        r: '2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 10v12',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z',
      },
    },
  ],
  'gamepad-2': [
    {
      tag: 'line',
      attributes: {
        x1: '6',
        x2: '10',
        y1: '11',
        y2: '11',
      },
    },
    {
      tag: 'line',
      attributes: {
        x1: '8',
        x2: '8',
        y1: '9',
        y2: '13',
      },
    },
    {
      tag: 'line',
      attributes: {
        x1: '15',
        x2: '15.01',
        y1: '12',
        y2: '12',
      },
    },
    {
      tag: 'line',
      attributes: {
        x1: '18',
        x2: '18.01',
        y1: '10',
        y2: '10',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z',
      },
    },
  ],
  ghost: [
    {
      tag: 'path',
      attributes: {
        d: 'M15 10v1',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M7.528 20.472a1.6 1.6 0 012.277 0l1.057 1.056a1.6 1.6 0 002.276 0l1.057-1.056a1.6 1.6 0 012.277 0l1.114 1.114a1.4 1.4 0 002.414-1V10a8 8 0 00-16 0v10.586a1.4 1.4 0 002.414 1z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M9 10v1',
      },
    },
  ],
  globe: [
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '12',
        r: '10',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M2 12h20',
      },
    },
  ],
  'grid-3x3': [
    {
      tag: 'rect',
      attributes: {
        width: '18',
        height: '18',
        x: '3',
        y: '3',
        rx: '2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M3 9h18',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M3 15h18',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M9 3v18',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M15 3v18',
      },
    },
  ],
  hammer: [
    {
      tag: 'path',
      attributes: {
        d: 'm15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm18 15 4-4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5',
      },
    },
  ],
  heart: [
    {
      tag: 'path',
      attributes: {
        d: 'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
      },
    },
  ],
  'heart-handshake': [
    {
      tag: 'path',
      attributes: {
        d: 'M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762',
      },
    },
  ],
  hexagon: [
    {
      tag: 'path',
      attributes: {
        d: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z',
      },
    },
  ],
  'house-plus': [
    {
      tag: 'path',
      attributes: {
        d: 'M12.35 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v2.35',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M14.8 12.4A1 1 0 0 0 14 12h-4a1 1 0 0 0-1 1v8',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M15 18h6',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M18 15v6',
      },
    },
  ],
  'land-plot': [
    {
      tag: 'path',
      attributes: {
        d: 'm12 8 6-3-6-3v10',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm6.49 12.85 11.02 6.3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M17.51 12.85 6.5 19.15',
      },
    },
  ],
  layers: [
    {
      tag: 'path',
      attributes: {
        d: 'M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17',
      },
    },
  ],
  list: [
    {
      tag: 'path',
      attributes: {
        d: 'M3 5h.01',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M3 12h.01',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M3 19h.01',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M8 5h13',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M8 12h13',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M8 19h13',
      },
    },
  ],
  lock: [
    {
      tag: 'rect',
      attributes: {
        width: '18',
        height: '11',
        x: '3',
        y: '11',
        rx: '2',
        ry: '2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M7 11V7a5 5 0 0 1 10 0v4',
      },
    },
  ],
  'log-out': [
    {
      tag: 'path',
      attributes: {
        d: 'm16 17 5-5-5-5',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M21 12H9',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4',
      },
    },
  ],
  mail: [
    {
      tag: 'path',
      attributes: {
        d: 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7',
      },
    },
    {
      tag: 'rect',
      attributes: {
        x: '2',
        y: '4',
        width: '20',
        height: '16',
        rx: '2',
      },
    },
  ],
  'mail-warning': [
    {
      tag: 'path',
      attributes: {
        d: 'M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M20 14v4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M20 22v.01',
      },
    },
  ],
  map: [
    {
      tag: 'path',
      attributes: {
        d: 'M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M15 5.764v15',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M9 3.236v15',
      },
    },
  ],
  'map-pin': [
    {
      tag: 'path',
      attributes: {
        d: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '10',
        r: '3',
      },
    },
  ],
  menu: [
    {
      tag: 'path',
      attributes: {
        d: 'M4 5h16',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M4 12h16',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M4 19h16',
      },
    },
  ],
  minus: [
    {
      tag: 'path',
      attributes: {
        d: 'M5 12h14',
      },
    },
  ],
  moon: [
    {
      tag: 'path',
      attributes: {
        d: 'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
      },
    },
  ],
  mountain: [
    {
      tag: 'path',
      attributes: {
        d: 'm8 3 4 8 5-5 5 15H2L8 3z',
      },
    },
  ],
  mouse: [
    {
      tag: 'rect',
      attributes: {
        x: '5',
        y: '2',
        width: '14',
        height: '20',
        rx: '7',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 6v4',
      },
    },
  ],
  'mouse-pointer-2': [
    {
      tag: 'path',
      attributes: {
        d: 'M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z',
      },
    },
  ],
  move: [
    {
      tag: 'path',
      attributes: {
        d: 'M12 2v20',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm15 19-3 3-3-3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm19 9 3 3-3 3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M2 12h20',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm5 9-3 3 3 3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm9 5 3-3 3 3',
      },
    },
  ],
  paintbrush: [
    {
      tag: 'path',
      attributes: {
        d: 'm14.622 17.897-10.68-2.913',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15',
      },
    },
  ],
  'paw-print': [
    {
      tag: 'circle',
      attributes: {
        cx: '11',
        cy: '4',
        r: '2',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '18',
        cy: '8',
        r: '2',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '20',
        cy: '16',
        r: '2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z',
      },
    },
  ],
  plus: [
    {
      tag: 'path',
      attributes: {
        d: 'M5 12h14',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 5v14',
      },
    },
  ],
  'redo-2': [
    {
      tag: 'path',
      attributes: {
        d: 'm15 14 5-5-5-5',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13',
      },
    },
  ],
  'refresh-cw': [
    {
      tag: 'path',
      attributes: {
        d: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M21 3v5h-5',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M8 16H3v5',
      },
    },
  ],
  'rotate-cw': [
    {
      tag: 'path',
      attributes: {
        d: 'M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M21 3v5h-5',
      },
    },
  ],
  save: [
    {
      tag: 'path',
      attributes: {
        d: 'M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M7 3v4a1 1 0 0 0 1 1h7',
      },
    },
  ],
  scroll: [
    {
      tag: 'path',
      attributes: {
        d: 'M19 17V5a2 2 0 0 0-2-2H4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3',
      },
    },
  ],
  search: [
    {
      tag: 'path',
      attributes: {
        d: 'm21 21-4.34-4.34',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '11',
        cy: '11',
        r: '8',
      },
    },
  ],
  settings: [
    {
      tag: 'path',
      attributes: {
        d: 'M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '12',
        r: '3',
      },
    },
  ],
  'share-2': [
    {
      tag: 'circle',
      attributes: {
        cx: '18',
        cy: '5',
        r: '3',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '6',
        cy: '12',
        r: '3',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '18',
        cy: '19',
        r: '3',
      },
    },
    {
      tag: 'line',
      attributes: {
        x1: '8.59',
        x2: '15.42',
        y1: '13.51',
        y2: '17.49',
      },
    },
    {
      tag: 'line',
      attributes: {
        x1: '15.41',
        x2: '8.59',
        y1: '6.51',
        y2: '10.49',
      },
    },
  ],
  shield: [
    {
      tag: 'path',
      attributes: {
        d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
      },
    },
  ],
  'shield-off': [
    {
      tag: 'path',
      attributes: {
        d: 'm2 2 20 20',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264',
      },
    },
  ],
  skull: [
    {
      tag: 'path',
      attributes: {
        d: 'm12.5 17-.5-1-.5 1h1z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '15',
        cy: '12',
        r: '1',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '9',
        cy: '12',
        r: '1',
      },
    },
  ],
  'sliders-horizontal': [
    {
      tag: 'path',
      attributes: {
        d: 'M10 5H3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 19H3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M14 3v4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M16 17v4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M21 12h-9',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M21 19h-5',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M21 5h-7',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M8 10v4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M8 12H3',
      },
    },
  ],
  spade: [
    {
      tag: 'path',
      attributes: {
        d: 'M12 18v4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M2 14.499a5.5 5.5 0 0 0 9.591 3.675.6.6 0 0 1 .818.001A5.5 5.5 0 0 0 22 14.5c0-2.29-1.5-4-3-5.5l-5.492-5.312a2 2 0 0 0-3-.02L5 8.999c-1.5 1.5-3 3.2-3 5.5',
      },
    },
  ],
  sparkles: [
    {
      tag: 'path',
      attributes: {
        d: 'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M20 2v4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M22 4h-4',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '4',
        cy: '20',
        r: '2',
      },
    },
  ],
  star: [
    {
      tag: 'path',
      attributes: {
        d: 'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
      },
    },
  ],
  sword: [
    {
      tag: 'path',
      attributes: {
        d: 'm11 19-6-6',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm5 21-2-2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm8 16-4 4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M9.5 17.5 20.414 6.586A2 2 0 0021 5.172V3h-2.172a2 2 0 00-1.414.586L6.5 14.5',
      },
    },
  ],
  target: [
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '12',
        r: '10',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '12',
        r: '6',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '12',
        r: '2',
      },
    },
  ],
  'trash-2': [
    {
      tag: 'path',
      attributes: {
        d: 'M10 11v6',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M14 11v6',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M3 6h18',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
      },
    },
  ],
  trees: [
    {
      tag: 'path',
      attributes: {
        d: 'M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M7 16v6',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M13 19v3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5',
      },
    },
  ],
  'triangle-alert': [
    {
      tag: 'path',
      attributes: {
        d: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 9v4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M12 17h.01',
      },
    },
  ],
  'undo-2': [
    {
      tag: 'path',
      attributes: {
        d: 'M9 14 4 9l5-5',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11',
      },
    },
  ],
  user: [
    {
      tag: 'path',
      attributes: {
        d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '12',
        cy: '7',
        r: '4',
      },
    },
  ],
  users: [
    {
      tag: 'path',
      attributes: {
        d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M16 3.128a4 4 0 0 1 0 7.744',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M22 21v-2a4 4 0 0 0-3-3.87',
      },
    },
    {
      tag: 'circle',
      attributes: {
        cx: '9',
        cy: '7',
        r: '4',
      },
    },
  ],
  'wand-sparkles': [
    {
      tag: 'path',
      attributes: {
        d: 'm21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm14 7 3 3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M5 6v4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M19 14v4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M10 2v2',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M7 8H3',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M21 16h-4',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'M11 3H9',
      },
    },
  ],
  x: [
    {
      tag: 'path',
      attributes: {
        d: 'M18 6 6 18',
      },
    },
    {
      tag: 'path',
      attributes: {
        d: 'm6 6 12 12',
      },
    },
  ],
  zap: [
    {
      tag: 'path',
      attributes: {
        d: 'M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z',
      },
    },
  ],
  'zoom-in': [
    {
      tag: 'circle',
      attributes: {
        cx: '11',
        cy: '11',
        r: '8',
      },
    },
    {
      tag: 'line',
      attributes: {
        x1: '21',
        x2: '16.65',
        y1: '21',
        y2: '16.65',
      },
    },
    {
      tag: 'line',
      attributes: {
        x1: '11',
        x2: '11',
        y1: '8',
        y2: '14',
      },
    },
    {
      tag: 'line',
      attributes: {
        x1: '8',
        x2: '14',
        y1: '11',
        y2: '11',
      },
    },
  ],
  'zoom-out': [
    {
      tag: 'circle',
      attributes: {
        cx: '11',
        cy: '11',
        r: '8',
      },
    },
    {
      tag: 'line',
      attributes: {
        x1: '21',
        x2: '16.65',
        y1: '21',
        y2: '16.65',
      },
    },
    {
      tag: 'line',
      attributes: {
        x1: '8',
        x2: '14',
        y1: '11',
        y2: '11',
      },
    },
  ],
  'loader-circle': [
    {
      tag: 'path',
      attributes: {
        d: 'M21 12a9 9 0 1 1-6.219-8.56',
      },
    },
  ],
}
