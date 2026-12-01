import type { MenuId } from "./data/menu";
type IconName = MenuId | "pin" | "instagram" | "book" | "phone";
const paths: Record<IconName, React.ReactNode> = {
  "waffle-wich": (
    <>
      <path d="M3 10q10-13 18 0l-8 12z" />
      <path d="m6 8 10 9M10 6l9 8M7 15l8-9M10 18l8-9" />
    </>
  ),
  "waffle-cakes": (
    <>
      <path d="m3 11 16-6 2 4v10l-18 2zM3 11l18-2M3 15l18-2" />
      <path d="M10 8q1-4 5-4" />
    </>
  ),
  "mini-pancakes": (
    <>
      <ellipse cx="12" cy="8" rx="9" ry="4" />
      <path d="M3 9v3c0 5 18 5 18 0V9M3 14v3c0 5 18 5 18 0v-3" />
      <path d="m10 7 3-1 2 1-3 2z" />
    </>
  ),
  popsicles: (
    <g transform="rotate(25 12 12)">
      <path d="M6 10a6 6 0 0 1 12 0v5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM10 17v4a2 2 0 0 0 4 0v-4M9 10V8" />
    </g>
  ),
  bowls: (
    <>
      <path d="M2 11h20c-1 6-4 10-10 10S3 17 2 11zM4 11q0-7 7-5 4-5 8 1l2 4" />
      <path d="m6 14 5 5m1-6 4 4" />
    </>
  ),
  pin: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.8" r=".7" fill="currentColor" />
    </>
  ),
  book: (
    <>
      <path d="M3 5q6-2 9 1 3-3 9-1v14q-6-2-9 1-4-3-9-1zM12 6v14" />
    </>
  ),
  phone: (
    <path d="M5 3l4 1 1 4-2 2a15 15 0 0 0 6 6l2-2 4 1 1 4c0 4-8 2-13-3S1 4 5 3z" />
  ),
};
export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const ink = "#51291e",
  amber = "#ffcb59",
  toast = "#dd8834";
function Grid({ id }: { id: string }) {
  return (
    <pattern
      id={id}
      width="24"
      height="24"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(8)"
    >
      <rect width="24" height="24" fill={amber} />
      <rect
        x="2"
        y="2"
        width="17"
        height="17"
        rx="3"
        fill={toast}
        stroke="#b36b2e"
        strokeWidth="1.8"
      />
      <path
        d="M4 17V6q0-2 3-2h10"
        fill="none"
        stroke="#a96529"
        strokeWidth="2.3"
      />
      <path d="M1 21h17q4 0 4-5" fill="none" stroke="#ffe598" strokeWidth="2" />
    </pattern>
  );
}
function Spark({
  x,
  y,
  s = 1,
  fill = amber,
}: {
  x: number;
  y: number;
  s?: number;
  fill?: string;
}) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0-13Q2-2 12 0 2 2 0 13-2 2-12 0-2-2 0-13Z"
      fill={fill}
      stroke={ink}
      strokeWidth="1.6"
    />
  );
}
const quarter =
  "M-100-21Q-86-103 0-107Q92-108 110-28Q114-18 106-10L14 101Q7 109 0 103L-98-10Q-103-15-100-21Z";
const icing =
  "M-94-40Q-73-105 0-107Q74-108 101-53Q90-43 81-43C69-44 76-18 64-18C52-17 57-44 42-37C22-26 25-5 12-7C-3-9 8-38-9-35C-25-31-20-18-31-19C-44-21-34-48-51-46C-68-45-69-28-81-32Z";
function Quarter({ prefix }: { prefix: string }) {
  return (
    <g stroke={ink} strokeWidth="3.2" strokeLinejoin="round">
      <path d={quarter} transform="translate(3 16)" fill="#b96b2a" />
      <path d={quarter} transform="translate(2 9)" fill="#fff0cf" />
      <path d={quarter} fill={`url(#${prefix}-grid)`} />
      <path className="icing" d={icing} fill="#663221" />
      <path
        d="M-83-57Q-65-88-33-94M-22-97l12-2"
        stroke="#b87956"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g className="sprinkles" strokeWidth="4.5" strokeLinecap="round">
        {[
          [-61, -66],
          [-46, -80],
          [-34, -56],
          [-13, -81],
          [0, -58],
          [14, -92],
          [29, -70],
          [44, -53],
          [55, -72],
          [78, -57],
          [13, -40],
          [-75, -51],
        ].map(([x, y], i) => (
          <path
            key={i}
            d={`M${x} ${y}l${i % 2 ? 6 : -4} ${i % 3 ? 4 : 7}`}
            stroke={["#ffae36", "#f898ad", "#fff0bb", "#aaca80"][i % 4]}
          />
        ))}
      </g>
    </g>
  );
}
function Wrapper() {
  return (
    <g stroke={ink} strokeWidth="3" strokeLinejoin="round">
      <path
        d="M-82 21L11 51 89 8 27 118Q22 126 14 122L-80 35Z"
        fill="#c63459"
      />
      <path d="m11 51 9 67-12-52-83-32" fill="#922444" />
      <path d="M-73 28l79 26M20 56l59-36" stroke="#ffc6aa" strokeWidth="2.5" />
      <g fill="#ffc3b0" stroke="none">
        <path d="M33 65q3 7 8 4-5 5-6 12-1-9-7-8 5-4 5-8Z" />
        <circle cx="46" cy="53" r="2.5" />
        <circle cx="-40" cy="53" r="2" />
      </g>
    </g>
  );
}
export function Waffle({
  prefix,
  wrap = false,
}: {
  prefix: string;
  wrap?: boolean;
}) {
  return (
    <g>
      <defs>
        <Grid id={prefix + "-grid"} />
      </defs>
      <Quarter prefix={prefix} />
      {wrap && <Wrapper />}
    </g>
  );
}

export function HeroDrawing() {
  return (
    <svg className="hero-art" viewBox="0 0 525 238" aria-hidden="true">
      <defs>
        <pattern
          id="picnic"
          width="19"
          height="19"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(17)"
        >
          <rect width="19" height="19" fill="#fff1cd" />
          <path
            d="M0 4H19M4 0V19"
            stroke="#d57e64"
            opacity=".46"
            strokeWidth="7"
          />
        </pattern>
      </defs>
      <g transform="translate(292 177) rotate(-10)">
        <path d="m-162-21 230-37 79 60-230 45z" fill="#e9c994" />
        <path
          d="m-166-27 234-38 78 61-232 44z"
          stroke={ink}
          strokeWidth="1.5"
          fill="url(#picnic)"
        />
      </g>
      <g transform="translate(267 115) rotate(32) scale(.91 .83)">
        <Waffle prefix="hero-back" />
      </g>
      <g transform="translate(225 121) rotate(-14) scale(1.03 .9)">
        <Waffle prefix="hero-front" wrap />
      </g>
      <g stroke={ink} strokeWidth="2" fill="#dea046">
        <path d="m358 181 7-4 5 4-4 5zM142 195l7-3 3 4-7 2zM386 166l5-3 3 4-4 2z" />
      </g>
      <Spark x={99} y={51} s={0.9} />
      <Spark x={381} y={53} s={1.13} />
      <Spark x={399} y={72} s={0.48} />
      <g fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round">
        <path d="m112 82-10-5m14-1-6-8m-2 21-10-1M376 134q12 3 22-3m-24 9 15 4" />
      </g>
    </svg>
  );
}
export function CategoryDrawing({ kind }: { kind: MenuId }) {
  const id = "tile-" + kind;
  return (
    <svg className="tile-art" viewBox="0 0 260 171" aria-hidden="true">
      <defs>
        <Grid id={id + "-cake"} />
      </defs>
      <ellipse cx="132" cy="146" rx="72" ry="8" fill="#61291b" opacity=".13" />
      <Spark x={40} y={64} s={0.58} fill="#fff6ce" />
      <Spark x={216} y={100} s={0.48} fill="#fff6ce" />
      <g stroke={ink} strokeWidth="3" strokeLinejoin="round">
        {kind === "waffle-wich" ? (
          <g transform="translate(131 76) rotate(-18) scale(.61)">
            <Waffle prefix={id} wrap />
          </g>
        ) : kind === "waffle-cakes" ? (
          <g transform="rotate(-6 130 90)">
            <path d="M56 84l117-45 34 34v49l-152 17z" fill="#c87f39" />
            <path
              d="m56 97 150-16v12L55 111zm0 22 150-15v10L55 129z"
              fill="#ffdfc0"
            />
            <path d="m55 85 118-49 34 38z" fill={`url(#${id}-cake)`} />
            <path
              d="m86 72 61 2m-44-9 61 7m-39-15 59 11"
              stroke="#683728"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
        ) : kind === "mini-pancakes" ? (
          <g transform="rotate(-8 127 95)">
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${i % 2 ? 8 : 0} ${-15 * i})`}>
                <ellipse cx="123" cy="115" rx="65" ry="23" fill="#ce843a" />
                <ellipse cx="123" cy="109" rx="65" ry="22" fill="#ffcf78" />
              </g>
            ))}
            <path
              d="M80 82q7-16 15-16m-1 22q12-21 23-25m-5 28q13-22 29-25m-9 24q12-18 28-20"
              stroke="#673524"
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
        ) : kind === "popsicles" ? (
          <g transform="rotate(29 130 84)">
            <rect x="122" y="99" width="16" height="60" rx="8" fill="#e9ad71" />
            <path
              d="M96 63q0-44 34-44t34 44v46q0 10-10 10h-48q-10 0-10-10z"
              fill="#6b352c"
            />
            <path
              d="m99 49 56 8-58 5 63 8-63 8 64 7-61 10 55 7"
              fill="none"
              stroke="#ffd8bd"
              strokeWidth="4.5"
            />
          </g>
        ) : (
          <g>
            <path
              d="M58 89q4-33 32-30 15-31 48-15 30-14 44 11 23-1 24 34z"
              fill="#9d6540"
            />
            <path
              d="m76 75 25-15 27 12-27 13zm43-11 20-12 25 9-22 15z"
              fill="#603828"
            />
            <path d="M49 85q8 63 79 65 69-6 82-65z" fill={`url(#${id}-cake)`} />
            <path d="M50 85q78 14 159 0" strokeWidth="7" stroke="#884525" />
          </g>
        )}
      </g>
    </svg>
  );
}
