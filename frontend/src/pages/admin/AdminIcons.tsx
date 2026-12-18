import type { SVGProps } from 'react';

type IconProps = { size?: number; className?: string };

const base: SVGProps<SVGSVGElement> = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
};

export const AdminIcons = {
  LayoutDashboard: ({ size = 20, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg>
  ),
  Home: ({ size = 20, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 21v-7h6v7" /></svg>
  ),
  Settings: ({ size = 20, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6h.08A1.7 1.7 0 0 0 10 3.05V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.08a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z" /></svg>
  ),
  ChevronLeft: ({ size = 20, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><path d="m15 18-6-6 6-6" /></svg>
  ),
  ChevronRight: ({ size = 20, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><path d="m9 18 6-6-6-6" /></svg>
  ),
  Menu: ({ size = 20, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
  ),
  LogOut: ({ size = 16, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /></svg>
  ),
  User: ({ size = 18, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
  ),
  ExternalLink: ({ size = 16, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
  ),
  ArrowUp: ({ size = 14, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg>
  ),
  ArrowDown: ({ size = 14, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>
  ),
  Layers: ({ size = 20, className }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}><path d="m12 2 9 5-9 5-9-5z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></svg>
  ),
};
