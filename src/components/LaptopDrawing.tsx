import type { ReactNode } from "react";

/** The laptop's outline, in drawing units. Depth runs toward the reader. */
const WIDTH = 280;
const DEPTH = 190;
const CORNER = 12;
/** How far apart the layers float. */
const GAP = 132;
const COS = 0.866;
const SIN = 0.5;

const range = (count: number) => Array.from({ length: count }, (_, index) => index);
const isometric = (x: number, y: number) => ({ x: (x - y) * COS, y: (x + y) * SIN });

type SlabProps = { x?: number; y?: number; width: number; depth: number; height: number; corner: number; top: string; side: string; children?: ReactNode };

/** A flat box seen from above. Children are drawn on its top face, in the box's own flat coordinates. */
function Slab({ x = 0, y = 0, width, depth, height, corner, top, side, children }: SlabProps) {
  const at = isometric(x, y);
  const face = (drop: number) => `matrix(${COS} ${SIN} ${-COS} ${SIN} ${at.x} ${at.y + drop})`;
  // The outermost points of the rounded corners, where the vertical edges belong.
  const near = corner - corner * Math.SQRT1_2;
  const edges = [isometric(width - near, near), isometric(near, depth - near)];
  const shape = { width, height: depth, rx: corner };
  return (
    <g>
      <rect {...shape} transform={face(height)} className={`${side} stroke-ink`} vectorEffect="non-scaling-stroke" />
      {range(height).map((drop) => (
        <rect key={drop} {...shape} transform={face(drop)} className={side} stroke="none" />
      ))}
      {edges.map((edge) => (
        <path key={edge.x} d={`M${at.x + edge.x} ${at.y + edge.y}v${height}`} className="stroke-ink" />
      ))}
      <g transform={face(0)}>
        <rect {...shape} className={`${top} stroke-ink`} vectorEffect="non-scaling-stroke" />
        {children}
      </g>
    </g>
  );
}

const body = { width: WIDTH, depth: DEPTH, corner: CORNER, side: "fill-rule" };

function Display() {
  return (
    <Slab {...body} height={5} top="fill-paper">
      <rect x="11" y="11" width={WIDTH - 22} height={DEPTH - 26} rx="3" className="fill-ink" />
    </Slab>
  );
}

function Keyboard() {
  return (
    <Slab {...body} height={7} top="fill-paper">
      <g className="fill-sheet stroke-slate" strokeWidth="1">
        {range(4).map((row) =>
          range(12).map((key) => (
            <rect key={`${row}-${key}`} x={20 + key * 20.2} y={16 + row * 19} width="17" height="15.5" rx="2" vectorEffect="non-scaling-stroke" />
          )),
        )}
        <rect x="80.6" y="92" width="118" height="13" rx="2" vectorEffect="non-scaling-stroke" />
        <rect x="95" y="118" width="90" height="56" rx="4" vectorEffect="non-scaling-stroke" />
      </g>
    </Slab>
  );
}

function Internals() {
  return (
    <Slab {...body} height={7} top="fill-paper">
      <g className="fill-sheet stroke-slate" strokeWidth="1">
        <path d="M16 16h248v70H176v14H16z" vectorEffect="non-scaling-stroke" />
        <circle cx="52" cy="54" r="26" className="fill-paper" vectorEffect="non-scaling-stroke" />
        <circle cx="52" cy="54" r="8" vectorEffect="non-scaling-stroke" />
        <rect x="100" y="32" width="42" height="42" rx="2" className="fill-paper" vectorEffect="non-scaling-stroke" />
        <rect x="160" y="26" width="88" height="14" rx="1" className="fill-paper" vectorEffect="non-scaling-stroke" />
        <rect x="160" y="50" width="88" height="14" rx="1" className="fill-paper" vectorEffect="non-scaling-stroke" />
        <rect x="16" y="112" width="152" height="62" rx="3" vectorEffect="non-scaling-stroke" />
        <path d="M66.6 112v62M117.3 112v62" vectorEffect="non-scaling-stroke" />
      </g>
      {/* The empty bay the disk came out of. */}
      <rect x="186" y="108" width={WIDTH - 186} height="38" className="fill-rule stroke-ink" vectorEffect="non-scaling-stroke" />
    </Slab>
  );
}

function Disk() {
  return (
    <Slab x={316} y={108} width={84} depth={38} height={9} corner={3} top="fill-signal" side="fill-signal">
      <rect x="10" y="9" width="46" height="20" className="fill-paper" />
      <path d="M16 16h32M16 22h20" className="stroke-signal" vectorEffect="non-scaling-stroke" />
    </Slab>
  );
}

function Base() {
  return (
    <Slab {...body} height={9} top="fill-paper">
      <g className="stroke-slate" strokeWidth="1">
        {range(9).map((slot) => (
          <path key={slot} d={`M${70 + slot * 17.5} 26v34`} vectorEffect="non-scaling-stroke" />
        ))}
        {[[18, 18], [WIDTH - 18, 18], [18, DEPTH - 18], [WIDTH - 18, DEPTH - 18]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" className="fill-sheet" vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </Slab>
  );
}

const layers = [
  { name: "Display", Part: Display },
  { name: "Keyboard", Part: Keyboard },
  { name: "Board and battery", Part: Internals },
  { name: "Base", Part: Base },
];

const LABEL_X = 300;

function Label({ from, y, children }: { from: number; y: number; children: ReactNode }) {
  return (
    <>
      <path d={`M${from} ${y}H${LABEL_X - 8}`} className="stroke-ink" />
      {children}
    </>
  );
}

/** A laptop taken apart. The disk is the only part in colour, because it is the only part imaging replaces. */
export function LaptopDrawing({ label }: { label: string }) {
  const right = isometric(WIDTH, 0);
  const near = CORNER - CORNER * Math.SQRT1_2;
  const reach = GAP * (layers.length - 1);
  const guides = [isometric(WIDTH - near, near), isometric(near, DEPTH - near)];
  const disk = isometric(316 + 84, 108);
  const bay = [isometric(WIDTH, 108), isometric(WIDTH, 146)];
  const out = [isometric(316, 108), isometric(316, 146)];

  return (
    <svg role="img" aria-label={label} viewBox="-172 -8 640 656" fill="none" strokeWidth="1.5" strokeLinejoin="round" className="h-auto w-full">
      {[...layers].reverse().map(({ name, Part }, fromBottom) => {
        const index = layers.length - 1 - fromBottom;
        return (
          <g key={name} transform={`translate(0 ${index * GAP})`}>
            <Part />
            {index > 0 &&
              guides.map((corner) => (
                <path key={corner.x} d={`M${corner.x} ${corner.y}v${-GAP}`} className="stroke-slate" strokeWidth="1" strokeDasharray="4 5" />
              ))}
            {name === "Board and battery" && (
              <>
                {bay.map((from, side) => (
                  <path key={from.x} d={`M${from.x} ${from.y}L${out[side].x} ${out[side].y}`} className="stroke-signal" strokeDasharray="4 4" />
                ))}
                <Disk />
              </>
            )}
          </g>
        );
      })}

      <g className="fill-ink text-[21px] xl:text-[17px]">
        {layers.slice(0, 3).map(({ name }, index) => (
          <Label key={name} from={right.x + 4} y={right.y + index * GAP}>
            <text x={LABEL_X} y={right.y + index * GAP + 6} stroke="none">{name}</text>
          </Label>
        ))}
        <Label from={isometric(WIDTH, 80).x + 2} y={isometric(WIDTH, 80).y + reach}>
          <text x={LABEL_X} y={isometric(WIDTH, 80).y + reach + 6} stroke="none">Base</text>
        </Label>
        <path d={`M${disk.x + 3} ${disk.y + 2 * GAP}H${LABEL_X - 8}`} className="stroke-signal" />
        <text x={LABEL_X} y={disk.y + 2 * GAP + 6} className="fill-signal font-semibold" stroke="none">Disk</text>
      </g>
    </svg>
  );
}
