type FlagProps = { className?: string };

export function FlagGB({ className = "" }: FlagProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" />
      <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" />
    </svg>
  );
}

export function FlagFR({ className = "" }: FlagProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <rect width="60" height="40" fill="#fff" />
      <rect width="20" height="40" fill="#002395" />
      <rect x="40" width="20" height="40" fill="#ED2939" />
    </svg>
  );
}

export function FlagES({ className = "" }: FlagProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <rect width="60" height="40" fill="#AA151B" />
      <rect y="10" width="60" height="20" fill="#F1BF00" />
      <rect x="14" y="15" width="5" height="10" rx="1" fill="#AA151B" opacity=".85" />
      <rect x="21" y="15" width="5" height="10" rx="1" fill="#AA151B" opacity=".85" />
    </svg>
  );
}
