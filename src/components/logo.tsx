import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
}

/** Official BeforeSign brand mark — an abstract fingerprint form. */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 142 142"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={cn("h-full w-full shrink-0 text-accent", className)}
    >
      <path
        d="M30.9362 83.6182C33.344 73.818 38.6693 64.6338 46.841 57.486C57.4237 48.2291 73.5008 49.3007 82.7521 59.8771C92.0032 70.4533 90.9257 86.5299 80.343 95.7867"
        stroke="currentColor"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M62.1412 113.539C61.8203 113.211 61.4924 112.901 61.1879 112.552C51.9368 101.976 53.0142 85.8991 63.5967 76.6426"
        stroke="currentColor"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42.674 101.966C40.631 89.3914 44.9218 76.0727 55.2201 67.0647C60.5114 62.4363 68.5514 62.9735 73.1771 68.2617C77.8028 73.55 77.2652 81.5898 71.9738 86.2182C66.6824 90.8466 66.1454 98.8865 70.771 104.175C75.3967 109.463 83.4362 110 88.7276 105.372C104.602 91.4866 106.217 67.3699 92.3398 51.5055C78.4631 35.6411 54.346 34.0323 38.4718 47.9175C34.9336 51.0124 31.8345 54.4221 29.1501 58.0553"
        stroke="currentColor"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M113.188 80.4568C114.894 67.4379 111.239 53.7809 101.916 43.1217C92.5918 32.4623 79.5426 27.023 66.4123 26.9813"
        stroke="currentColor"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
  showWordmark?: boolean;
}

export function Logo({
  className,
  markClassName,
  wordmarkClassName,
  showWordmark = true,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden">
        <LogoMark className={markClassName} />
      </div>
      {showWordmark ? (
        <span
          className={cn(
            "text-lg font-semibold tracking-[-0.01em] text-ink",
            wordmarkClassName,
          )}
        >
          BeforeSign
        </span>
      ) : null}
    </span>
  );
}
