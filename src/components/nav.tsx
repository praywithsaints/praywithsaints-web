import {
  BookHeart,
  BookOpen,
  HandHeart,
  MessageSquareHeart,
  Sparkles,
  Cross,
  Feather,
  Heart,
  NotebookPen,
  Settings,
} from "lucide-react";
import { ReactNode } from "react";
import { RosaryIcon, SacredHeartIcon, ImageIcon } from "./icons";

export interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
}

const sz = 22;

export const NAV: NavItem[] = [
  { href: "/rosary", label: "Rosary", icon: <RosaryIcon size={sz} /> },
  { href: "/reflection", label: "Today's Reflection", icon: <BookHeart size={sz} /> },
  { href: "/readings", label: "Daily Readings", icon: <BookOpen size={sz} /> },
  { href: "/divine-mercy", label: "Chaplet of Divine Mercy", icon: <SacredHeartIcon size={sz} /> },
  { href: "/prayers", label: "Prayers", icon: <HandHeart size={sz} /> },
  { href: "/prayer-request", label: "Prayer Request", icon: <MessageSquareHeart size={sz} /> },
  { href: "/novenas", label: "Novenas", icon: <Sparkles size={sz} /> },
  { href: "/marian", label: "Prayers & Novenas to Mary", icon: <ImageIcon src="/icons/mary-praying.png" size={sz} /> },
  { href: "/perpetual-help", label: "Mother of Perpetual Succor", icon: <ImageIcon src="/icons/perpetual-help.png" size={sz} /> },
  { href: "/way-of-the-cross", label: "Way of the Cross", icon: <Cross size={sz} /> },
  { href: "/divine-peace", label: "Divine Peace", icon: <Feather size={sz} /> },
  { href: "/favorites", label: "Favorites", icon: <Heart size={sz} /> },
  { href: "/notes", label: "Notes", icon: <NotebookPen size={sz} /> },
  { href: "/settings", label: "Settings", icon: <Settings size={sz} /> },
];
