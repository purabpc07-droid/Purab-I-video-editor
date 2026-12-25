interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-8 w-8' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 7H22.5C28.8513 7 33 10.95 33 16.5C33 22.05 28.8513 26 22.5 26H15.5V34H8V7Z"
        fill="#B8FF32"
      />
      <path
        d="M15.5 13.5V19.5H21.8C24.2 19.5 25.5 18.2 25.5 16.5C25.5 14.8 24.2 13.5 21.8 13.5H15.5Z"
        fill="#050505"
      />
      <path d="M8 14L13.5 14L13.5 19L8 19Z" fill="#050505" opacity="0.22" />
    </svg>
  );
}
