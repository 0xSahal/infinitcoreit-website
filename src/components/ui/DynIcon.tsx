import {
  ArrowRight,
  BarChart3,
  Briefcase,
  ClipboardCheck,
  Cloud,
  Code,
  Compass,
  FileCheck,
  FileText,
  Gift,
  GraduationCap,
  Handshake,
  KeyRound,
  Layers,
  LifeBuoy,
  MessageSquare,
  Newspaper,
  Send,
  ShieldCheck,
  Smartphone,
  Target,
  UserSearch,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react';

/**
 * String-to-icon map. Data files reference icons by name; extend this map when
 * adding a new one rather than importing lucide inside a section.
 */
const icons: Record<string, LucideIcon> = {
  'arrow-right': ArrowRight,
  'bar-chart-3': BarChart3,
  briefcase: Briefcase,
  'clipboard-check': ClipboardCheck,
  cloud: Cloud,
  code: Code,
  compass: Compass,
  'file-check': FileCheck,
  'file-text': FileText,
  gift: Gift,
  'graduation-cap': GraduationCap,
  handshake: Handshake,
  'key-round': KeyRound,
  layers: Layers,
  'life-buoy': LifeBuoy,
  'message-square': MessageSquare,
  newspaper: Newspaper,
  send: Send,
  'shield-check': ShieldCheck,
  smartphone: Smartphone,
  target: Target,
  'user-search': UserSearch,
  users: Users,
  wallet: Wallet,
};

export function DynIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Layers;
  return <Icon className={className} aria-hidden="true" />;
}
