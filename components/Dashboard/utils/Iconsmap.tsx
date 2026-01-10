import {
  LayoutDashboard,
  Users,
  UserCheck,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  ChevronDown,
  Headphones,
  Bell,
  BarChart3,
  BookOpen,
  FolderOpen,
  UserCircle,
} from "lucide-react";

export const iconMap = {
  LayoutDashboard,
  Users,
  UserCheck,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  ChevronDown,
  Headphones,
  Bell,
  BarChart3,
  BookOpen,
  FolderOpen,
  UserCircle,
};

export const getIcon = (iconName: string) => {
  return iconMap[iconName as keyof typeof iconMap];
};
