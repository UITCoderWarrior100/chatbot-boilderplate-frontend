import { cn } from "@/lib/utils";

export const CURSOR_PLACEHOLDER = "\u200B";

interface Props {
  whitespace?: boolean;
}

export default function BlinkingCursor({ whitespace }: Props) {
  return (
    <span
      className={cn("inline-flex items-center gap-1", whitespace && "ml-2")}
    >
      <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.2s] [animation-duration:0.6s]" />
      <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.1s] [animation-duration:0.6s]" />
      <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-duration:0.6s]" />
    </span>
  );
}
