// Ícones da landing (lucide-react). Mapeamento do nome usado no conteúdo para o componente.
import {
  Plug, Monitor, Bot, BarChart, Rocket, Compass, Target, Dumbbell, Scale, Lightbulb,
  Clock, TrendingUp, Star, Search, Database, ShoppingCart, FileText, MapPin, Mail,
  Smartphone, MessageCircle, Check, Plus, X, Menu, ArrowUp, Pause, Play, User,
} from 'lucide-react';

export const ICONES = {
  plug: Plug,
  monitor: Monitor,
  bot: Bot,
  chart: BarChart,
  rocket: Rocket,
  compass: Compass,
  target: Target,
  dumbbell: Dumbbell,
  scale: Scale,
  bulb: Lightbulb,
  clock: Clock,
  trend: TrendingUp,
  star: Star,
  search: Search,
  db: Database,
  cart: ShoppingCart,
  file: FileText,
  pin: MapPin,
  mail: Mail,
  phone: Smartphone,
  chat: MessageCircle,
  check: Check,
  plus: Plus,
  x: X,
  menu: Menu,
  up: ArrowUp,
  pause: Pause,
  play: Play,
  user: User,
};

// Cores dos ícones/fundos (classes completas, para o Tailwind encontrá-las)
export const TOM = {
  blue: 'bg-kl-blue-l text-kl-blue',
  violet: 'bg-kl-violet-l text-kl-violet',
  green: 'bg-kl-green-l text-kl-green',
  orange: 'bg-kl-orange-l text-kl-orange',
  yellow: 'bg-kl-yellow-l text-kl-yellow',
  gray: 'bg-kl-bg2 text-kl-ink',
};

export function Icone({ nome, className = 'h-[22px] w-[22px]' }) {
  const Comp = ICONES[nome];
  if (!Comp) return null;
  return <Comp aria-hidden="true" focusable="false" strokeWidth={2} className={`shrink-0 ${className}`} />;
}
