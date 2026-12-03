
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

//================================================================================//
// Combine Tailwind CSS Classes
//================================================================================//

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
