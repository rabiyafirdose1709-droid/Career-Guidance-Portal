import React from 'react';
import {
  Code2,
  BarChart3,
  ShieldCheck,
  Palette,
  Cpu,
  Briefcase,
  Compass,
} from 'lucide-react';

const ICON_MAP = {
  Code2,
  BarChart3,
  ShieldCheck,
  Palette,
  Cpu,
  Briefcase,
};

export function CareerIcon({ name, size = 24, className = '' }) {
  const IconComponent = ICON_MAP[name] || Compass;
  return <IconComponent size={size} className={className} aria-hidden="true" />;
}
