import type { SVGProps } from "react";

/**
 * Lucide dropped trademarked brand glyphs, so these three social marks are
 * hand-drawn to match lucide's exact stroke conventions (24x24 viewBox,
 * round joins/caps, currentColor) for visual consistency across the icon set.
 */

export function IconX(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 4l16 16" />
      <path d="M20 4L4 20" />
    </svg>
  );
}

export function IconLinkedIn(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
      <path d="M8 10.5v6" />
      <path d="M8 7.98v.02" />
      <path d="M12.2 16.5v-3.4c0-1.2.9-2.1 2-2.1s1.8.9 1.8 2.1v3.4" />
      <path d="M12.2 10.5v6" />
    </svg>
  );
}

export function IconGoogle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        d="M22.5 12.23c0-.79-.07-1.54-.2-2.27H12v4.3h5.87a5.02 5.02 0 0 1-2.18 3.3v2.74h3.52c2.06-1.9 3.29-4.7 3.29-8.07z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.95 0 5.42-.98 7.23-2.65l-3.52-2.74c-.98.66-2.23 1.05-3.71 1.05-2.85 0-5.27-1.92-6.13-4.5H2.24v2.83A11 11 0 0 0 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.87 14.16A6.6 6.6 0 0 1 5.52 12c0-.75.13-1.48.35-2.16V7.01H2.24A11 11 0 0 0 1 12c0 1.78.43 3.46 1.24 4.99l3.63-2.83z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.34c1.6 0 3.04.55 4.17 1.63l3.13-3.13C17.42 2.02 14.95 1 12 1a11 11 0 0 0-9.76 6.01l3.63 2.83c.86-2.58 3.28-4.5 6.13-4.5z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function IconGitHub(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 3.5a8.5 8.5 0 0 0-2.69 16.57c.43.08.58-.18.58-.41v-1.6c-2.36.51-2.86-1.05-2.86-1.05-.39-.98-.94-1.24-.94-1.24-.77-.53.06-.52.06-.52.85.06 1.3.87 1.3.87.75 1.29 1.98.92 2.46.7.08-.55.3-.92.54-1.13-1.88-.21-3.86-.94-3.86-4.18 0-.92.33-1.68.87-2.27-.09-.21-.38-1.08.08-2.24 0 0 .71-.23 2.33.87a8 8 0 0 1 4.24 0c1.62-1.1 2.33-.87 2.33-.87.46 1.16.17 2.03.08 2.24.54.59.87 1.35.87 2.27 0 3.25-1.99 3.96-3.88 4.17.31.27.58.8.58 1.6v2.38c0 .23.15.5.59.41A8.5 8.5 0 0 0 12 3.5z" />
    </svg>
  );
}
