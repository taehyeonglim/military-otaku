export type TheaterId = 'all' | 'european' | 'pacific';
export type MilitaryDomain = 'all' | 'land' | 'sea' | 'air';
export type CountryCode = 'USA' | 'GER' | 'URS' | 'GBR' | 'JPN';

export interface WeaponSpec {
  caliber?: string;          // 주포/기관포 구경
  secondaryArmament?: string;// 부무장 (기관총, 어뢰 등)
  armor?: string;            // 장갑 두께
  speed: string;             // 최고 속도 (km/h or knots)
  range: string;             // 항속거리 / 작전반경 / 사거리
  crew: number;              // 승무원/조종사 인원
  weight: string;            // 전투 중량 (t or kg)
  productionCount: string;   // 총 생산량
  powerplant?: string;       // 엔진/동력계 제원
  length?: string;           // 전장
}

export interface WeaponRadarScores {
  firepower: number;         // 화력 (1~10)
  mobility: number;          // 기동성 (1~10)
  armorProtection: number;   // 방어력/내구성 (1~10)
  productionCost: number;    // 양산성/가용성 (1~10, 높을수록 대량생산 용이)
  operationalImpact: number; // 전황 결정력/전술 영향도 (1~10)
}

export interface Weapon {
  id: string;
  name: string;
  koreanName: string;
  nickname?: string;
  country: CountryCode;
  domain: 'land' | 'sea' | 'air';
  period: string;            // 예: "1942 ~ 1945"
  category: string;          // 예: "중전차 (Heavy Tank)", "함상전투기", "항공모함"
  summary: string;
  spec: WeaponSpec;
  radarScores: WeaponRadarScores;
  combatRecord: string[];    // 주요 전과
  strengths: string[];       // 전술적 강점
  weaknesses: string[];      // 설계/운용상 한계점
  historicalNote: string;    // 역사적 평가 및 고증 에피소드
  usedInBattleIds: string[]; // 참전 전투 ID
  imageUrl?: string;
  imagePrompt?: string;      // Gemini 이미지 생성용 고증 프롬프트
}

export interface BattleParticipant {
  allies: CountryCode[];
  axis: CountryCode[];
}

export interface Battle {
  id: string;
  theaterId: 'european' | 'pacific';
  name: string;
  koreanName: string;
  dateRange: string;         // "1942.08 - 1943.02"
  year: number;
  month: number;
  location: string;
  significance: string;      // 역사적 중요도 한 줄 요약
  description: string;       // 상세 배경 및 경과
  participants: BattleParticipant;
  outcome: 'allied_victory' | 'axis_victory' | 'decisive_allied_victory' | 'stalemate';
  outcomeTitle: string;      // "연합군 결정적 승리", "소련군 반격 승리"
  casualties: string;        // 사상자 및 손실 규모
  keyWeaponIds: string[];    // 핵심 투입 무기 ID
  mapCoordinates?: { x: number; y: number }; // 전술 지도 상의 백분율 좌표 (0~100)
}

export interface Theater {
  id: 'european' | 'pacific';
  name: string;
  koreanName: string;
  timeframe: string;
  description: string;
  keyFronts: string[];
  bannerGradient: string;
}
