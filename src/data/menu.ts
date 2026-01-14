import type { MenuItem } from '@/types';
import coffee from '@/assets/food/coffee.png';
import caramelFlan from '@/assets/food/caramel-flan.png';
import dangoNero from '@/assets/food/dango-nero.png';
import iceCream from '@/assets/food/ice-cream.png';
import creamSoda from '@/assets/food/cream-soda.png';
import matchaSoda from '@/assets/food/matcha-soda.png';

export const MENU_ITEMS: MenuItem[] = [
    { id: 'caramel-flan', name: 'Caramel Flan', src: caramelFlan },
    { id: 'coffee', name: 'Leblanc Coffee', src: coffee },
    { id: 'dango-nero', name: 'Dango Nero', src: dangoNero },
    { id: 'cream-soda', name: 'Cream Soda', src: creamSoda },
    { id: 'ice-cream', name: 'Ice Cream', src: iceCream },
    { id: 'matcha-soda', name: 'Matcha Soda', src: matchaSoda }
];