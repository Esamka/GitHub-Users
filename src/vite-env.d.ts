/// <reference types="vite/client" />

declare module "@/lib/utils" {
  export function cn(...inputs: any[]): string;
}

declare module "@/components/ui/card" {
  export const Card: any;
}

declare module "@/components/ui/skeleton" {
  export function Skeleton(props: any): JSX.Element;
}

declare module "@/components/ui/avatar" {
  export const Avatar: any;
  export const AvatarImage: any;
  export const AvatarFallback: any;
}
