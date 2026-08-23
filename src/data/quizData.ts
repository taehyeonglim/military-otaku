export type QuizDifficulty = 'recruit' | 'officer' | 'commander';

export interface QuizQuestion {
  id: string;
  difficulty: QuizDifficulty;
  category: 'weapon' | 'battle' | 'doctrine' | 'silhouette';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  weaponId?: string; // 무기 도감 연동
}

export interface MilitaryRank {
  minScore: number;
  title: string;
  koreanTitle: string;
  badge: string;
  description: string;
}

export const MILITARY_RANKS: MilitaryRank[] = [
  {
    minScore: 0,
    title: 'Private (E-1)',
    koreanTitle: '신병 (이등병)',
    badge: '🎖️',
    description: '이제 막 제2차 세계대전의 기본 역사를 알아가는 훈련병 단계입니다.',
  },
  {
    minScore: 40,
    title: 'Sergeant (E-5)',
    koreanTitle: '분대장 (중사)',
    badge: '⚔️',
    description: '유명한 결전병기와 주요 전투의 흐름을 꿰뚫고 있는 든든한 야전 전투원입니다.',
  },
  {
    minScore: 70,
    title: 'Captain (O-3)',
    koreanTitle: '중대장 (대위)',
    badge: '🛡️',
    description: '전차 제원, 함포 탄도학, 공중전 교리를 폭넓게 이해하는 전술 장교입니다.',
  },
  {
    minScore: 90,
    title: 'General of the Army (O-10)',
    koreanTitle: '야전 사령관 (대장)',
    badge: '⭐',
    description: '서부/동부/태평양 전선의 모든 전략과 무기 체계를 꿰뚫고 있는 베테랑 사령관입니다.',
  },
  {
    minScore: 100,
    title: 'Field Marshal (Special)',
    koreanTitle: '최고 원수 (Field Marshal)',
    badge: '👑',
    description: '2차 대전 역사와 밀리터리 고증의 완벽한 마스터! 살아있는 역사 백과사전입니다.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // --- [1. 신병 난이도 (Recruit)] ---
  {
    id: 'q-rec-1',
    difficulty: 'recruit',
    category: 'battle',
    question: '1941년 12월 7일, 미국의 2차 세계대전 전면 참전을 촉발한 일본의 기습 공습 사건은 무엇일까요?',
    options: ['미드웨이 해전', '진주만 공습', '산호해 해전', '도쿄 공습'],
    correctIndex: 1,
    explanation: '일본 항모 기동부대가 하와이 오아후섬 진주만의 미 해군 기지를 기습 폭격하여 미국의 참전을 불렀습니다.',
  },
  {
    id: 'q-rec-2',
    difficulty: 'recruit',
    category: 'weapon',
    question: '소련군이 독소전쟁 초기 T-34 전차에 적용하여 독일군에게 큰 충격을 준 혁신적인 방호 설계는 무엇일까요?',
    options: ['경사장갑 (Sloped Armor)', '반응장갑', '복합장갑', '공간장갑'],
    correctIndex: 0,
    explanation: 'T-34는 차체 전면에 45도 경사장갑을 도입하여 동일 두께 대비 관통 저항력을 비약적으로 높였습니다.',
    weaponId: 't-34-85',
  },
  {
    id: 'q-rec-3',
    difficulty: 'recruit',
    category: 'weapon',
    question: '독일 루프트바페의 급강하폭격기 Ju 87에 장착되어 급강하 시 공포의 굉음을 내던 사이렌의 명칭은?',
    options: ['발키리의 호루라기', '예리코의 나팔 (Jericho Trumpet)', '지옥의 나팔총', '루프트바페 사이렌'],
    correctIndex: 1,
    explanation: 'Ju 87 슈투카의 고정식 랜딩기어에 장착된 풍력 사이렌 "예리코의 나팔"은 지상군에게 극심한 심리적 공포를 주었습니다.',
    weaponId: 'ju-87-stuka',
  },
  {
    id: 'q-rec-4',
    difficulty: 'recruit',
    category: 'battle',
    question: '1944년 6월 6일, 사상 최대 규모의 수륙양용 상륙 작전이 펼쳐진 프랑스 북부의 해안 지역은?',
    options: ['됭케르크', '칼레', '노르망디', '마르세유'],
    correctIndex: 2,
    explanation: '연합군은 오버로드 작전(D-Day)을 통해 노르망디 해안 5개 구역에 상륙하여 서유럽 제2전선을 열었습니다.',
  },

  // --- [2. 사관 난이도 (Officer)] ---
  {
    id: 'q-off-1',
    difficulty: 'officer',
    category: 'weapon',
    question: '영국 본토 항공전(Battle of Britain)에서 영국 공군(RAF)이 수적 열세를 극복하고 승리할 수 있었던 핵심 관제 시스템은?',
    options: ['울트라 관제망', '다우딩 시스템 (Dowding System)', '처칠 레이더 방벽', '스피트파이어 네트워크'],
    correctIndex: 1,
    explanation: '체인 홈(Chain Home) 레이더와 전화망, 관제소를 실시간 연동한 "다우딩 시스템"은 역사상 최초의 효율적 C4I 방공망이었습니다.',
    weaponId: 'supermarine-spitfire',
  },
  {
    id: 'q-off-2',
    difficulty: 'officer',
    category: 'battle',
    question: '1942년 6월 미드웨이 해전에서 미 해군 급강하폭격기 편대가 단 5분 만에 치명상을 입힌 일본 정규 항공모함 3척은?',
    options: ['아카기, 카가, 소류', '히류, 즈이카쿠, 쇼카쿠', '야마토, 무사시, 나가토', '타이호, 시나노, 준요'],
    correctIndex: 0,
    explanation: '엔터프라이즈와 요크타운의 SBD 돈틀리스 급강하폭격기들이 10시 22분부터 5분간 아카기, 카가, 소류를 차례로 유폭시켰습니다.',
  },
  {
    id: 'q-off-3',
    difficulty: 'officer',
    category: 'weapon',
    question: '독일의 전설적인 에이스 에리히 하르트만(352기 격추)이 탑승한 역사상 최다 생산 전투기는 무엇일까요?',
    options: ['Fw 190 포케불프', 'Bf 109', 'Me 262 슈발베', 'He 111'],
    correctIndex: 1,
    explanation: '메서슈미트 Bf 109는 약 33,984대가 생산되어 역사상 가장 많이 제작된 전투기 1위 기록을 가지고 있습니다.',
    weaponId: 'messerschmitt-bf109',
  },
  {
    id: 'q-off-4',
    difficulty: 'officer',
    category: 'doctrine',
    question: '독일 국방군의 핵심 지휘 철학으로, 상급자는 목표만 부여하고 하급자가 현장에서 자율적으로 판단하는 지휘 체계는?',
    options: ['슈베어풍크트 (Schwerpunkt)', '임무형 지휘체계 (Auftragstaktik)', '전격전 (Blitzkrieg)', '통합군 교리 (Truppenführung)'],
    correctIndex: 1,
    explanation: '임무형 지휘체계(Auftragstaktik)는 현장 장교와 부사관의 빠른 결단력을 극대화하여 전격전의 속도를 뒷받침했습니다.',
  },
  {
    id: 'q-off-5',
    difficulty: 'officer',
    category: 'weapon',
    question: '인류 역사상 가장 거대한 구경인 460mm(18.1인치) 3연장 주포를 탑재한 일본 제국 해군의 전함은?',
    options: ['비스마르크', '야마토', '아이오와', '후드'],
    correctIndex: 1,
    explanation: '야마토급 전함은 46cm 주포 9문을 탑재한 65,000톤급 사상 최대 전함이었으나, 1945년 오키나와 특공 도중 미군 함재기 폭격으로 침몰했습니다.',
    weaponId: 'yamato',
  },

  // --- [3. 사령관 난이도 (Commander)] ---
  {
    id: 'q-com-1',
    difficulty: 'commander',
    category: 'weapon',
    question: 'B-29 슈퍼포트리스 폭격기가 고도 10,000m의 혹한과 저산소를 극복하기 위해 폭격기 최초로 전면 도입한 기술은?',
    options: ['자동 산소 분사장치', '여압 캐빈 (Pressurized Cabin)', '터보프롭 제트엔진', '티타늄 방탄 조종석'],
    correctIndex: 1,
    explanation: 'B-29는 승무원 구역 전체를 여압하여 산소마스크와 두꺼운 방한복 없이 성층권을 편안하게 비행할 수 있었습니다.',
    weaponId: 'b-29-superfortress',
  },
  {
    id: 'q-com-2',
    difficulty: 'commander',
    category: 'battle',
    question: '1943년 7월 역사상 최대 규모의 기갑전이 벌어진 쿠르스크 돌출부에서, 독일군 공세의 공식 작전명은?',
    options: ['바르바로사 작전', '성채 작전 (Operation Zitadelle)', '청색 작전', '태풍 작전'],
    correctIndex: 1,
    explanation: '독일군은 신형 티거와 판터를 앞세워 쿠르스크 돌출부를 협공하는 "성채 작전(Zitadelle)"을 감행했으나 소련의 8중 방어선에 막혔습니다.',
  },
  {
    id: 'q-com-3',
    difficulty: 'commander',
    category: 'weapon',
    question: 'M4 셔먼 이지에이트(Easy Eight)의 제식 명칭 \'HVSS\'가 의미하는 현가장치(서스펜션) 방식은?',
    options: ['수평와권 스프링 서스펜션 (Horizontal Volute Spring Suspension)', '수직 토션바 서스펜션', '유기압 독립 현가장치', '크리스티 고속 서스펜션'],
    correctIndex: 0,
    explanation: 'HVSS는 수평와권 스프링과 광폭 궤도를 적용하여 셔먼의 험지 주파력과 승차감, 주행 중 사격 안정성을 대폭 개선했습니다.',
    weaponId: 'm4a3e8-sherman',
  },
  {
    id: 'q-com-4',
    difficulty: 'commander',
    category: 'doctrine',
    question: '소련 붉은 군대가 1930년대 투하체프스키 등에 의해 정립하고 바그라티온 작전에서 완성한 교리는?',
    options: ['종심 전투 교리 (Deep Battle Theory)', '방어적 지구전 교리', '대양 유격전 교리', '선제 핵타격 교리'],
    correctIndex: 0,
    explanation: '종심 전투 교리(Glubokaya Operatsiya)는 적의 전선뿐 아니라 수백 km 종심 후방을 포병, 기갑, 공수부대로 동시 타격하는 소련의 핵심 군사교리입니다.',
  },
];
