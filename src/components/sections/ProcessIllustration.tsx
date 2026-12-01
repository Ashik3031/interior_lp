type ProcessIllustrationProps = {
  activeStep: number;
};

type FixedTreeSpec = {
  x: number;
  y: number;
  scale: number;
};

// Five permanently rooted cypress positions along the diagonal ground line:
// y(x) = 196 - (82 / 396) * (x - 12)
const FIXED_TREES: FixedTreeSpec[] = [
  { x: 64, y: 185.23, scale: 0.92 },
  { x: 136, y: 170.32, scale: 1.0 },
  { x: 208, y: 155.41, scale: 0.88 },
  { x: 280, y: 140.5, scale: 0.8 },
  { x: 352, y: 125.59, scale: 0.72 },
];

const CYPRESS_BODY_PATH =
  "M 0 -16 C -6.8 -18 -9.6 -29 -8.2 -47 C -6.8 -66 -7.4 -89 -4.1 -112 C -2.4 -124 -0.9 -132 0 -137 C 1.0 -132 2.5 -124 4.1 -112 C 7.4 -89 6.8 -66 8.3 -47 C 9.7 -29 6.8 -18 0 -16 Z";

export function ProcessIllustration({ activeStep }: ProcessIllustrationProps) {
  return (
    <div className="relative mt-4 w-full max-w-[340px] sm:max-w-[400px] lg:max-w-none">
      <svg
        viewBox="0 0 420 210"
        fill="none"
        aria-hidden="true"
        className="process-svg-root block h-auto w-full overflow-visible"
      >
        {/* Stationary diagonal landscape ground line */}
        <line
          x1="12"
          y1="196"
          x2="408"
          y2="114"
          stroke="#C4A15C"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Five permanently stationary trees; only the currently active tree is filled */}
        {FIXED_TREES.map((tree, index) => {
          const isActive = index === activeStep;

          return (
            <g
              key={index}
              transform={`translate(${tree.x}, ${tree.y}) scale(${tree.scale})`}
            >
              {/* Hollow outline state (always present in fixed position) */}
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-17"
                stroke="#D9C9AF"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d={CYPRESS_BODY_PATH}
                stroke="#C4A15C"
                strokeOpacity="0.58"
                strokeWidth="1.2"
                strokeLinejoin="round"
                fill="none"
              />

              {/* Filled champagne-gold silhouette (visible exclusively for activeStep) */}
              <g
                data-tree-active={isActive ? "true" : "false"}
                className="process-tree-fill"
                style={{ opacity: isActive ? 1 : 0 }}
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-17"
                  stroke="#C4A15C"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path d={CYPRESS_BODY_PATH} fill="#C4A15C" />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
