import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { IMAGES } from "@/lib/constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const removeString = (str?: string, replacee?: string) =>
  str?.replaceAll(replacee || "", "");

export const imageHolder = IMAGES.defaultAvatar;
