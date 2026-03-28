
import React from 'react';
import { 
  Wrench, 
  PaintBucket, 
  Zap, 
  Construction,
  Home,
  Clock,
  Tag,
  User,
  Moon,
  Sun
} from 'lucide-react';
import { Service } from './types';

export const PRIMARY_ORANGE = '#FF6B00';

export const SERVICES: Service[] = [
  { id: '1', name: 'بناء الجدران', icon: 'Construction', color: '#FF6B00', description: 'بناء وترميم الجدران باحترافية.' },
  { id: '2', name: 'السباكة', icon: 'Wrench', color: '#2563EB', description: 'إصلاح التسريبات وتركيب الأدوات الصحية.' },
  { id: '3', name: 'الدهان', icon: 'PaintBucket', color: '#7C3AED', description: 'دهانات عصرية وطلاء جدران احترافي.' },
  { id: '4', name: 'الكهرباء', icon: 'Zap', color: '#EAB308', description: 'تصليح وتركيب التوصيلات الكهربائية.' },
];

export const getIcon = (name: string, size = 24) => {
  switch (name) {
    case 'Construction': return <Construction size={size} />;
    case 'Wrench': return <Wrench size={size} />;
    case 'PaintBucket': return <PaintBucket size={size} />;
    case 'Zap': return <Zap size={size} />;
    case 'Home': return <Home size={size} />;
    case 'Clock': return <Clock size={size} />;
    case 'Tag': return <Tag size={size} />;
    case 'User': return <User size={size} />;
    case 'Moon': return <Moon size={size} />;
    case 'Sun': return <Sun size={size} />;
    default: return <Construction size={size} />;
  }
};
