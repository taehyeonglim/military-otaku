import { CountryCode } from './military';

export type TechEra = 'early' | 'mid' | 'late'; // 1939-1941 | 1942-1943 | 1944-1945

export interface TechNode {
  id: string;
  name: string;
  koreanName: string;
  era: TechEra;
  yearRange: string;
  domain: 'land' | 'sea' | 'air';
  country: CountryCode;
  category: string;
  weaponId?: string;
  description: string;
  innovations: string[];
  parentIds: string[];
}

export interface MilitaryDoctrine {
  id: string;
  country: CountryCode;
  name: string;
  koreanName: string;
  summary: string;
  doctrineTag: string;
  coreTenets: {
    title: string;
    description: string;
  }[];
  tacticalAdvantage: string;
  operationalBottleneck: string;
  signatureWeaponIds: string[];
}
