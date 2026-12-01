import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Logo artwork should be shown whole; screenshots and photos can fill their frame. */
export function imageFit(src?: string) {
  return src && /logo/i.test(src) ? "object-contain" : "object-cover"
}
