export type Stat = { value: number; prefix?: string; suffix?: string; label: string; heroLabel?: string; decimals?: number };
export const stats: Stat[] = [
 { value: 2011, label: 'MEP division established', heroLabel: 'MEP division formed' },
 { value: 26, label: 'Projects completed & running', heroLabel: 'Projects completed & running*' },
 { value: 115.8, prefix: '₹', suffix: ' Cr', decimals: 1, label: 'Total project value', heroLabel: 'Total project value*' },
 { value: 27, label: 'Team members' },
];
