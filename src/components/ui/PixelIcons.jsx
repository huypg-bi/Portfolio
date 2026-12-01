// Icon thương hiệu vẽ bằng lưới pixel (lucide-react không còn kèm logo thương hiệu).
function PixelIcon({ rows, size = 18, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) => (ch === 'X' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)),
      )}
    </svg>
  );
}

const GITHUB = [
  '..XX....XX..',
  '..XXXXXXXX..',
  '.XXXXXXXXXX.',
  'XXXXXXXXXXXX',
  'XX..XXXX..XX',
  'XX..XXXX..XX',
  'XXXXXXXXXXXX',
  '.XXXXXXXXXX.',
  '...XXXXXX...',
  'XX.XXXXXX...',
  '.XXXXXXXX...',
  '...XX..XX...',
];

const LINKEDIN = [
  'XXXXXXXXXXXX',
  'XXXXXXXXXXXX',
  'XX..XXXXXXXX',
  'XXXXXXXXXXXX',
  'XX..X..X..XX',
  'XX..X.....XX',
  'XX..X..XX..X',
  'XX..X..XX..X',
  'XX..X..XX..X',
  'XX..X..XX..X',
  'XXXXXXXXXXXX',
  'XXXXXXXXXXXX',
];

const MAIL = [
  '............',
  'XXXXXXXXXXXX',
  'XX........XX',
  'X.X......X.X',
  'X..X....X..X',
  'X...X..X...X',
  'X....XX....X',
  'X..........X',
  'X..........X',
  'XXXXXXXXXXXX',
  '............',
  '............',
];

export const GithubIcon = (props) => <PixelIcon rows={GITHUB} {...props} />;
export const LinkedinIcon = (props) => <PixelIcon rows={LINKEDIN} {...props} />;
export const MailIcon = (props) => <PixelIcon rows={MAIL} {...props} />;
