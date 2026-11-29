// Estrellita de 4 puntas con brillo, como las del diseño
export default function Sparkle({ size = 32, className = '' }) {
  return (
    <svg
      className={`sparkle ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 0C12.8 7.4 16.6 11.2 24 12C16.6 12.8 12.8 16.6 12 24C11.2 16.6 7.4 12.8 0 12C7.4 11.2 11.2 7.4 12 0Z"
        fill="#ffe3d6"
      />
    </svg>
  )
}
