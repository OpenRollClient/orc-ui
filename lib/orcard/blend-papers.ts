export type BlendBox = readonly [x: number, y: number, width: number, height: number]

export interface IBlendPaper {
  id: string
  label: string
  texture: string
  mask: string
  art: BlendBox
  controls: BlendBox
  backing: BlendBox | null
  focalPoint: string
  controlPaper: boolean
}

const parchment = "var(--orc-paper-paper-y, none)"

type IBlendCut = readonly [id: string, label: string, art: BlendBox, controls: BlendBox, focalPoint: string, backing?: BlendBox]

const cuts: readonly IBlendCut[] = [
  ['l-01', 'Left edge · shallow', [0, 0, 49, 100], [51, 19, 45, 38], '43% 50%'],
  ['l-02', 'Left edge · deep', [0, 0, 57, 100], [57, 19, 39, 39], '55% 42%'],
  ['r-01', 'Right edge', [49, 0, 51, 100], [5, 19, 44, 39], '56% 43%'],
  ['l-03', 'Left inset', [0, 13, 70, 73], [59, 21, 37, 40], '32% 42%'],
  ['r-02', 'Right inset · narrow', [35, 18, 65, 70], [5, 22, 38, 40], '70% 40%'],
  ['r-03', 'Right inset · deep', [37, 7, 63, 85], [5, 23, 38, 40], '60% 43%'],
  ['lr-01', 'Opposing side cuts', [0, 15, 100, 77], [48, 64, 47, 34], '53% 42%', [43, 59, 54, 41]],
  ['cv-01', 'Center window · tall', [21, 8, 60, 77], [15, 77, 70, 22], '48% 40%'],
  ['cv-02', 'Center window · broad', [14, 14, 72, 71], [12, 78, 77, 22], '50% 39%'],
  ['cv-03', 'Center window · small', [25, 17, 50, 47], [15, 65, 70, 32], '53% 40%'],
  ['ch-01', 'Horizontal center tear', [0, 15, 100, 50], [11, 66, 78, 32], '50% 38%'],
  ['b-02', 'Lower window', [0, 60, 100, 36], [15, 14, 70, 38], '50% 37%'],
  ['t-01', 'Top edge · shallow', [0, 0, 100, 27], [13, 36, 74, 51], '50% 40%'],
  ['t-02', 'Top edge · deep', [0, 0, 100, 56], [12, 53, 76, 43], '50% 37%'],
  ['b-01', 'Bottom edge', [0, 73, 100, 27], [13, 20, 74, 35], '50% 37%'],
  ['tl-01', 'Upper left corner', [0, 0, 65, 54], [41, 50, 54, 39], '46% 39%', [39, 43, 59, 51]],
  ['tr-01', 'Upper right corner', [39, 0, 61, 46], [5, 51, 56, 39], '56% 32%', [3, 44, 60, 49]],
  ['bl-01', 'Lower left corner', [0, 13, 66, 87], [55, 14, 43, 44], '40% 42%', [49, 11, 50, 47]],
  ['br-01', 'Lower right corner', [53, 58, 47, 42], [7, 15, 55, 40], '63% 35%', [4, 11, 61, 48]],
]

export const BLEND_PAPERS: readonly IBlendPaper[] = [
  ...cuts.map(([id, label, art, controls, focalPoint, backing]) => ({
    id,
    label,
    texture: parchment,
    mask: `var(--orc-mask-${id}, none)`,
    art,
    controls,
    focalPoint,
    backing: backing ?? null,
    controlPaper: false,
  })),
  {
    id: 'parchment',
    label: 'Plain parchment',
    texture: parchment,
    mask: 'linear-gradient(to bottom, transparent 27%, black 57%)',
    art: [0, 0, 100, 63],
    controls: [13, 63, 74, 34],
    backing: null,
    focalPoint: '50% 38%',
    controlPaper: false,
  },
  {
    id: 'vellum',
    label: 'Vellum grain',
    texture: 'var(--orc-blend-vellum)',
    mask: 'linear-gradient(to bottom, transparent 27%, black 57%)',
    art: [0, 0, 100, 63],
    controls: [13, 63, 74, 34],
    backing: null,
    focalPoint: '50% 38%',
    controlPaper: false,
  },
]
