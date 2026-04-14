import { cn } from "@/lib/utils/cn";
import { InputHTMLAttributes } from "react";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn("h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none ring-ring focus:ring-2", props.className)} />;
}
