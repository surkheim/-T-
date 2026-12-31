// url을 실제 주소로 바꾸면 카드에서 해당 자료가 새 창으로 열립니다.
// url이 비어 있으면 아카이브에 포함된 예시 소개 페이지가 열립니다.
export const units = [
  {
    id: 'civics', name: '정치와 법', theme: 'mint',
    apps: [
      { id: 'mock-assembly', title: '모의 국회 입법 시뮬레이터', description: '법안 발의부터 의결까지, 국회의 입법 과정을 체험해 보세요.', tags: ['정치와 법', '민주주의'], url: '', prompt: '학교 휴대전화 사용 기준을 법안으로 제안해 보세요. 찬반 토론을 거친 뒤 수정안과 최종 표결 결과를 기록해 보세요.' },
      { id: 'constitutional-rights', title: '생활 속 기본권 침해 판별기', description: '일상 속 사례를 살펴보고 헌법상 기본권과 그 제한 원리를 탐구해 보세요.', tags: ['정치와 법', '기본권'], url: '', prompt: '학교가 학생의 게시물을 사전 심사하는 사례에서 어떤 기본권이 관련되는지 찾아보세요. 심사의 목적과 덜 제한적인 대안을 비교해 보세요.' },
      { id: 'election-district-master', title: '선거구 마스터 시뮬레이터', description: '같은 유권자 배치에서 선거구 경계를 바꿔 보며 획정 방식에 따라 의석수가 어떻게 달라지는지 탐구해 보세요.', tags: ['정치와 법', '선거구 획정'], url: 'https://election-district-master.vercel.app/' },
    ],
  },
  {
    id: 'economics', name: '경제', theme: 'yellow', focus: '합리적 선택과 시장',
    apps: [
      { id: 'exchange-wave', title: '환율의 파도 — 1,000만 원의 선택', description: '일곱 번의 경제 뉴스에 맞춰 환전과 거래를 선택하고, 환율 변화가 자산과 경제활동에 미치는 영향을 살펴보세요.', tags: ['경제', '환율'], url: 'https://exchange-wave.vercel.app/' },
      { id: 'market-equilibrium', title: '수요·공급 곡선 및 균형가격 실험실', description: '수요와 공급을 조작하며 시장의 균형가격이 어떻게 변하는지 살펴보세요.', tags: ['경제', '시장과 가격'], url: '', prompt: '빵의 원재료 가격이 오를 때 공급곡선이 어느 방향으로 이동하는지 그려 보세요. 수요가 일정할 때 균형가격과 거래량은 어떻게 달라지나요?' },
      { id: 'compound-interest', title: '청소년을 위한 자산관리 & 복리 계산기', description: '기회비용을 비교하고 단리와 복리의 차이를 바탕으로 저축 계획을 세워 보세요.', tags: ['경제', '금융 생활'], url: '', prompt: '10만 원을 연 3%로 3년간 저축한다고 가정해 보세요. 단리와 매년 이자가 붙는 복리의 만기 금액을 비교해 보세요.' },
    ],
  },
  {
    id: 'society', name: '사회·문화', theme: 'coral', focus: '사회구조와 불평등',
    apps: [
      { id: 'social-mobility', title: '사회 계층 이동 피라미드 시뮬레이션', description: '세대 간 계층 이동을 읽고 사회 불평등이 지속되는 구조를 분석해 보세요.', tags: ['사회·문화', '사회 계층'], url: '', prompt: '부모와 자녀의 계층을 가상의 표로 정리해 보세요. 상승 이동과 하강 이동의 비율을 비교하고 그 차이를 설명할 가설을 세워 보세요.' },
      { id: 'fact-check', title: '미디어 리터러시 팩트체크 보드', description: '출처와 근거를 대조하며 가짜뉴스 판별과 여론 형성 과정을 탐구해 보세요.', tags: ['사회·문화', '미디어'], url: '', prompt: '공유된 게시물에서 검증할 수 있는 주장 하나를 고르세요. 최초 출처와 날짜를 확인하고 독립적인 자료와 비교해 판정의 근거를 남기세요.' },
    ],
  },
  {
    id: 'anthropology', name: '문화인류학', theme: 'lilac', focus: '다양성과 공존',
    apps: [
      { id: 'cultural-relativism', title: '세계의 의식주와 문화 상대주의 탐험', description: '다양한 의식주 사례를 통해 다른 문화를 그 사회의 맥락에서 이해해 보세요.', tags: ['문화인류학', '문화 상대주의'], url: '', prompt: '한 지역의 식사 관습을 골라 기후, 역사, 종교와 어떤 관련이 있는지 조사해 보세요. 관찰한 사실과 자신의 해석을 구분해 적어 보세요.' },
      { id: 'local-ethnography', title: '우리 동네 로컬 문화 민족지(Ethnography) 기록장', description: '일상에서 만나는 문화 현상을 관찰하고 민족지 워크시트에 기록해 보세요.', tags: ['문화인류학', '현장 관찰'], url: '', prompt: '동네 시장에서 반복되는 행동을 하나 골라 시간과 장소, 관찰한 사실을 기록해 보세요. 그 행동이 지역 주민에게 어떤 의미인지 질문을 만들어 보세요.' },
    ],
  },
  {
    id: 'history-geography', name: '역사와 지리', theme: 'sage', focus: '시간과 공간의 맥락',
    apps: [
      { id: 'ancient-korea', title: '한국 고대사(마한·삼국) 영역 변화 인터랙티브 지도', description: '사료와 유적의 위치를 연결하며 마한과 삼국의 역사 지리를 살펴보세요.', tags: ['한국사', '역사 지리'], url: '', prompt: '두 시기의 지도를 비교하고 주요 유적과 강을 표시해 보세요. 영역의 경계가 자료에 따라 다르게 그려지는 이유를 토론해 보세요.' },
      { id: 'climate-inequality', title: '기후 위기와 지역 불균형 데이터 맵', description: '지역별 기후 지표와 생활 여건을 겹쳐 보며 공간 불평등을 분석해 보세요.', tags: ['지리', '기후 위기'], url: '', prompt: '여름 기온과 녹지 면적을 지역별로 비교해 보세요. 같은 기온에서도 주민의 피해가 달라지는 이유를 조사해 보세요.' },
    ],
  },
];
