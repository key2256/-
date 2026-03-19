export interface Product {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  minQuantity: number;
  price: number;
  options: {
    name: string;
    values: string[];
  }[];
  features: string[];
  leadTime: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const CATEGORIES: Category[] = [
  { id: 'sticker', name: '스티커', icon: 'StickyNote', description: '소량 제작부터 다양한 재질과 후가공까지 주문할 수 있습니다.' },
  { id: 'paper', name: '지류', icon: 'FileText', description: '감성을 담은 지류 굿즈, 고해상도 인쇄로 선명하게 제작하세요.' },
  { id: 'package', name: '패키지', icon: 'Box', description: '브랜드의 가치를 높이는 맞춤형 패키지 솔루션.' },
  { id: 'goods', name: '굿즈', icon: 'Gift', description: '나만의 캐릭터가 살아나는 투명하고 영롱한 아크릴 아이템.' },
  { id: 'custom', name: '커스텀문의', icon: 'MessageSquare', description: '규격 외 제작이나 대량 주문은 별도로 상담해 드립니다.' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: '자유형 스티커',
    category: 'sticker',
    tagline: '원하는 모양대로 자유롭게 컷팅',
    description: '개성 있는 나만의 디자인을 칼선 그대로 살려 제작합니다. 노트북, 다이어리 어디든 찰떡궁합!',
    image: 'https://picsum.photos/seed/sticker1/600/600',
    minQuantity: 1,
    price: 1500,
    features: ['소량 제작 가능', '방수 선택 가능', '자유 칼선', '개별 커팅'],
    leadTime: '제작 2~3일 소요',
    options: [
      { name: '용지', values: ['아트지', '유포지(방수)', '투명지', '모조지'] },
      { name: '코팅', values: ['무광', '유광', '코팅없음'] },
      { name: '사이즈', values: ['50x50mm 이내', '100x100mm 이내', '직접입력'] },
    ],
  },
  {
    id: '2',
    name: '표준 명함',
    category: 'paper',
    tagline: '비즈니스의 첫인상, 깔끔한 정석',
    description: '가장 신뢰감 있는 표준 규격과 고급 용지로 제작하는 명함입니다.',
    image: 'https://picsum.photos/seed/card1/600/600',
    minQuantity: 100,
    price: 5000,
    features: ['고급지 사용', '표준 규격', '양면 인쇄', '빠른 제작'],
    leadTime: '제작 1~2일 소요',
    options: [
      { name: '용지', values: ['반누보', '랑데뷰', '스노우 화이트'] },
      { name: '후가공', values: ['귀도리(라운딩)', '금박', '은박', '없음'] },
    ],
  },
  {
    id: '3',
    name: '아크릴 키링',
    category: 'goods',
    tagline: '영롱함의 끝판왕, 최애 굿즈',
    description: '투명한 아크릴 속에 내 디자인이 쏙! 견고하고 선명한 인쇄 퀄리티를 보장합니다.',
    image: 'https://picsum.photos/seed/acrylic1/600/600',
    minQuantity: 1,
    price: 3500,
    features: ['1개 제작 가능', '양면 인쇄', '고투명 아크릴', '다양한 부자재'],
    leadTime: '제작 4~5일 소요',
    options: [
      { name: '아크릴', values: ['투명', '반투명', '글리터'] },
      { name: '부자재', values: ['군번줄(실버)', 'D링(골드)', '자물쇠형'] },
    ],
  },
  {
    id: '4',
    name: '커스텀 패키지 박스',
    category: 'package',
    tagline: '브랜드의 가치를 완성하는 마지막 조각',
    description: '제품의 크기와 특성에 맞는 맞춤형 박스를 제작합니다. 소량 샘플 제작부터 대량 생산까지 가능합니다.',
    image: 'https://picsum.photos/seed/box1/600/600',
    minQuantity: 50,
    price: 12000,
    features: ['맞춤 사이즈', '다양한 지질', '고급 인쇄', '샘플 제작 가능'],
    leadTime: '제작 7~10일 소요',
    options: [
      { name: '형태', values: ['단상자', 'G형 박스', '싸바리 박스'] },
      { name: '코팅', values: ['무광 라미네이팅', '유광 라미네이팅', 'CR 코팅'] },
    ],
  },
  {
    id: '5',
    name: '투명 도무송 스티커',
    category: 'sticker',
    tagline: '배경이 비치는 깔끔한 투명 스티커',
    description: '투명한 재질에 화이트 인쇄를 더해 선명하고 깔끔한 느낌을 줍니다. 유리병이나 투명 용기에 추천합니다.',
    image: 'https://picsum.photos/seed/sticker2/600/600',
    minQuantity: 10,
    price: 2000,
    features: ['방수 재질', '화이트 인쇄 가능', '깔끔한 부착', '다양한 모양'],
    leadTime: '제작 2~3일 소요',
    options: [
      { name: '화이트인쇄', values: ['안함', '부분 화이트', '전체 화이트'] },
      { name: '사이즈', values: ['40x40mm', '60x60mm', '직접입력'] },
    ],
  },
  {
    id: '6',
    name: '아크릴 스탠드',
    category: 'goods',
    tagline: '입체감 있게 즐기는 나만의 캐릭터',
    description: '캐릭터나 사진을 입체적인 스탠드로 제작하세요. 책상 위 포인트 아이템으로 제격입니다.',
    image: 'https://picsum.photos/seed/acrylic2/600/600',
    minQuantity: 1,
    price: 8500,
    features: ['고선명 인쇄', '정밀 커팅', '받침대 포함', '개별 포장'],
    leadTime: '제작 4~5일 소요',
    options: [
      { name: '사이즈', values: ['S (5cm)', 'M (10cm)', 'L (15cm)'] },
      { name: '두께', values: ['3mm', '5mm'] },
    ],
  },
];

export const MAIN_FAQ: FAQItem[] = [
  { question: '1개부터 제작 가능한가요?', answer: '네, 스티커와 아크릴 키링 등 대부분의 굿즈는 1개(또는 1장)부터 소량 제작이 가능합니다.' },
  { question: '디자인 파일이 없어도 주문 가능한가요?', answer: '기본적으로 인쇄용 파일이 필요하지만, 간단한 텍스트나 이미지는 편집 서비스를 통해 도와드릴 수 있습니다. 별도 문의 부탁드립니다.' },
  { question: '화면과 실제 인쇄 색상이 다를 수 있나요?', answer: '모니터(RGB)와 인쇄물(CMYK)의 색상 표현 방식이 달라 미세한 차이가 발생할 수 있습니다. CMYK 모드 작업을 권장합니다.' },
  { question: '제작 기간은 얼마나 걸리나요?', answer: '상품별로 상이하며 보통 영업일 기준 2~5일 정도 소요됩니다. 후가공이 추가될 경우 기간이 늘어날 수 있습니다.' },
];
