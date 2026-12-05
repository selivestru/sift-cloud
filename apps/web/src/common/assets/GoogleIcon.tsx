import { useId, type SVGProps } from 'react'

export const GoogleIcon = (props: SVGProps<SVGSVGElement>) => {
  const id = useId()
  const maskId = `${id}-mask`
  const clipId = `${id}-clip`
  const blurId = `${id}-blur`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="10 10 20 20"
      width="20"
      height="20"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="10" y="10" width="20" height="20">
          <path
            fill="#fff"
            d="M29.3987 18.1814H19.9849V22.0445H25.3598C25.1286 23.294 24.4294 24.3596 23.3676 25.0712C22.4746 25.6716 21.3266 26.0211 19.9849 26.0211C17.3864 26.0211 15.1823 24.2666 14.3947 21.9004C14.1952 21.2989 14.0853 20.6599 14.0853 19.9983C14.0853 19.3367 14.1952 18.6966 14.3947 18.0962C15.1823 15.7311 17.3864 13.9755 19.9849 13.9755C21.4524 13.9755 22.767 14.4816 23.8039 15.4713L26.6653 12.6057C24.936 10.9908 22.6786 10 19.9849 10C16.0832 10 12.705 12.2414 11.0618 15.5076C10.383 16.8592 10 18.3834 10 19.9994C10 21.6155 10.383 23.1396 11.0618 24.4913C12.705 27.7597 16.0832 30 19.9849 30C22.6797 30 24.9485 29.1137 26.6018 27.5861C28.4887 25.8452 29.5732 23.2702 29.5732 20.2275C29.5732 19.5182 29.5131 18.835 29.3987 18.1825V18.1814Z"
          />
        </mask>
        <clipPath id={clipId}>
          <path d="M7.25922 19.7927C7.25922 12.6759 13.0209 6.90668 20.1283 6.90668C27.2357 6.90668 32.9973 12.6759 32.9973 19.7927C32.9973 26.9094 27.2357 32.6786 20.1283 32.6786C13.0209 32.6786 7.25921 26.9094 7.25922 19.7927Z" />
        </clipPath>
        <filter
          id={blurId}
          x="-50%"
          y="-100%"
          width="200%"
          height="300%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="1" />
        </filter>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g filter={`url(#${blurId})`} clipPath={`url(#${clipId})`}>
          <g transform="matrix(.00804129 -.00805186 .00804128 .00805186 19.6819 19.7927)">
            <foreignObject x="-2105.64" y="-2105.64" width="4211.29" height="4211.29">
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background:
                    'conic-gradient(from 90deg,#ff4641 0deg,#ff4641 4.14555deg,#3186ff 39.154deg,#3186ff 72.0044deg,#00a5b7 96.7463deg,#0ebc5f 120.897deg,#0ebc5f 154.722deg,#6cc400 179.136deg,#fc0 203.588deg,#ffd314 226.915deg,#fc0 251.688deg,#ff6a2b 273.129deg,#fd4641 289.305deg,#ff4641 359.593deg,#ff4641 360deg)',
                }}
              />
            </foreignObject>
          </g>
        </g>
        <ellipse
          filter={`url(#${blurId})`}
          cx="20.0496"
          cy="20.2413"
          rx="5.39634"
          ry="2.83537"
          transform="rotate(24.4473 20.0496 20.2413)"
          fill="#3186ff"
        />
        <ellipse
          filter={`url(#${blurId})`}
          cx="33.3538"
          cy="18.2155"
          rx="7.43918"
          ry="3.09357"
          fill="#3186ff"
        />
        <ellipse
          filter={`url(#${blurId})`}
          cx="25.2744"
          cy="16.2195"
          rx="7.40854"
          ry="2.37805"
          fill="#ff4641"
        />
        <ellipse
          filter={`url(#${blurId})`}
          cx="29.5427"
          cy="12.9268"
          rx="7.40854"
          ry="2.37805"
          fill="#ff5b8b"
        />
        <ellipse
          filter={`url(#${blurId})`}
          cx="24.4817"
          cy="19.878"
          rx="8.5061"
          ry="3.10976"
          fill="#3186ff"
        />
        <ellipse
          filter={`url(#${blurId})`}
          cx="25.1842"
          cy="14.0197"
          rx="4.53882"
          ry="2.37805"
          transform="rotate(-28.6599 25.1842 14.0197)"
          fill="#ff4641"
        />
      </g>
    </svg>
  )
}
