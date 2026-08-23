import { Theater } from '../types/military';

export const THEATERS_DATA: Theater[] = [
  {
    id: 'european',
    name: 'European Theater',
    koreanName: '유럽 전선',
    timeframe: '1939.09 ~ 1945.05',
    description: '폴란드 침공을 시작으로 서부 전선, 독소전쟁(동부 전선), 북아프리카 및 지중해 전역을 아우르는 2차 세계대전 최대 격전지. 기갑 웨이브와 전략 폭격, 총력전의 극치를 보여준 전역.',
    keyFronts: ['동부 전선 (독소 전쟁)', '서부 전선 (프랑스/노르망디/벌지)', '북아프리카 & 지중해'],
    bannerGradient: 'from-blue-900/60 via-slate-900/80 to-slate-950',
  },
  {
    id: 'pacific',
    name: 'Pacific Theater',
    koreanName: '태평양 전선',
    timeframe: '1941.12 ~ 1945.08',
    description: '진주만 공습으로 촉발되어 미드웨이, 과달카날, 레이테만, 이오지마, 오키나와로 이어진 거대한 해상 및 도서 상륙전. 항공모함 중심의 해상 항공전과 원거리 보급전의 새로운 시대를 연 전역.',
    keyFronts: ['중앙 태평양 해상 항공전', '남서태평양 도서 탈환전', '일본 본토 공습 및 종전'],
    bannerGradient: 'from-cyan-900/60 via-slate-900/80 to-slate-950',
  },
];
