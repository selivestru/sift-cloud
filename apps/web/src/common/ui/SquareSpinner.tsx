type SquareSpinnerProps = React.ComponentProps<'svg'> & {
  size?: number
  strokeWidth?: number
}

export const SquareSpinner = ({
  size = 24,
  strokeWidth = 6,
  className,
  color = 'var(--accent)',
  ...props
}: SquareSpinnerProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="status"
      aria-label="Loading"
      className={className}
      {...props}
    >
      <rect
        x={5}
        y={5}
        width={54}
        height={54}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        opacity={0.2}
      />

      <rect
        x={5}
        y={5}
        width={54}
        height={54}
        stroke={color}
        strokeWidth={strokeWidth}
        pathLength={100}
        strokeDasharray="50 50"
        className="square-spinner-indicator"
      />
    </svg>
  )
}
