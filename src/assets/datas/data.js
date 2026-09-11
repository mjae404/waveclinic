import image1 from "../images/img01.jpg";
import image2 from "../images/img02.jpg";
import image3 from "../images/img03.jpg";
import door from "../images/door.jpg";
import profile from "../images/profile.jpg";
import snsBlog from "../images/icon-sns-blog.png";
import snstalktalk from "../images/icon-sns-talktalk.png";
import snsReservation from "../images/icon-sns-reservation.png";
import logo from "../images/logo.png";

export const NAV_ITEMS = [
  { id: "brand", label: "Brand" },
  { id: "special", label: "Special" },
  { id: "assessment", label: "Assessment" },
  { id: "profile", label: "Profile" },
  { id: "location", label: "Location" },
];

export const BRAND_DATA = {
  title: "Brand",
  subtitle: "서툴고 느린 시작도 괜찮아요",
  descriptions: [
    [
      "웨이브는 그 파동을 따라 회복의 여정을 함께합니다.",
      "작은 소리 하나에도 귀기울이며 진심이 전해지는 언어의 물결을 만들어갑니다."
    ],
    [
      "WAVE 언어 클리닉은 의사소통에 어려움을 겪는 전 연령대의 대상자에게",
      "체계적인 말, 언어 평가를 바탕으로 개인별 소통 기능을 다각도로 분석 후",
      "근거 기반 치료 기법을 적용한 맞춤형 언어치료 프로그램을 제공합니다."
    ]
  ],
  images: [
    { src: image1, alt: "브랜드 이미지 1" },
    { src: image2, alt: "브랜드 이미지 2" },
    { src: image3, alt: "브랜드 이미지 3" },
  ]
};

export const SPECIAL_DATA = {
  title: "Special",
  subtitle: "WAVE 언어 클리닉을 선택하는 이유",
  image: {
    src: door,
    alt: "door"
  },
  details: [
    {
      id: "special-01",
      subtitle: "special 01.",
      title: "전문성과 깊이 있는 임상 경험",
      description: `현재 서울대학교병원 치과 진료부서에서 언어 재활을 진행하고 있으며, 
      제주대학교병원과 건국대학교병원 등 상급대학병원에서 8년 이상의 근무 경력을 보유한 언어재활사가 직접 평가 및 치료를 제공합니다.
      특히 구개열, 구강암 등 특수 분야의 언어 재활 경험을 바탕으로, 연령이나 질환에 관계없이 체계적이고 전문적인 접근이 가능합니다.`
    },
    {
      id: "special-02",
      subtitle: "special 02.",
      title: "진심을 담은 조용하고 따뜻한 전용 공간",
      description: `25분 치료와 5분 상담으로 제한되었던 기존 대학병원 체계의 아쉬움을 넘어, 
      충분한 치료 시간과 온전한 집중이 가능한 안정적인 치료환경을 제공합니다.
      40분 치료 + 10분 보호자 상담을 통해, 한 사람 한 사람에 집중할 수 있는 조용하고 따뜻한 공간에서 
      신뢰를 바탕으로 한 깊이 있는 치료가 이루어집니다.`
    },
    {
      id: "special-03",
      subtitle: "special 03.",
      title: "전 연령을 대상으로, 다양한 언어 문제에 대한 1:1 맞춤치료",
      description: `언어발달지연, 발음저하, 난독, 유창성장애, 신경언어장애, 음성장애 등 
      처음 말을 배우는 영유아부터, 뇌손상 및 수술 이후 언어를 회복하는 성인까지 
      정확한 평가와 체계적인 중재계획을 통해 모든 연령의 ‘의사소통’에 함께합니다.
      각 개인의 생활환경과 목표에 맞춰 단순한 증상 개선을 넘어, 
      일상 속 의사소통 능력 향상과 삶의 질 회복을 목표로 합니다.`
    }
  ]
};

export const ASSESSMENT_DATA = {
  title: "Assessment",
  subtitle: "맞춤 치료를 위한 체계적인 사전 검사",
  descriptions: [
    "WAVE 언어클리닉은 각 개인의 언어적 특성과 필요를 정확히 파악하기 위해 치료에 앞서 신뢰도 높은 표준화된 언어검사를 실시합니다.",
    "단순히 치료를 시작하는 것이 아니라, 현재의 언어 능력을 객관적으로 진단하고 그 결과를 바탕으로 가장 적합한 치료 방향과 목표를 설정합니다."
  ],
  items: [
    { title: "SELSI", description: "영유아 언어발달검사" },
    { title: "PRES", description: "취학 전 아동의 수용언어 및 표현언어 발달척도" },
    { title: "REVT", description: "수용·표현 어휘력 검사" },
    { title: "LSSC", description: "학령기 아동 언어검사" },
    { title: "P-FA II", description: "파라다이스 유창성 검사 II" },
    { title: "KOPLAC", description: "한국 아동 메타-화용언어 검사" },
    { title: "U-TAP2", description: "우리말 조음음운검사" },
    { title: "SMST", description: "조음기관 구조, 기능 검사" },
    { title: "K-WAB", description: "한국판 웨스턴 실어증 검사" },
    { title: "KOLRA", description: "한국어 읽기 검사" },
    { title: "KONA", description: "한국어 이야기평가" },
    { title: "K-CARS 2", description: "한국판 아동기 자폐 평정척도" }
  ]
};

export const PROFILE_DATA = {
  title: "Profile",
  subtitle: "WAVE 언어클리닉, 언어재활사를 소개합니다",
  image: {
    src: profile,
    alt: "프로필"
  },
  professional: {
    subText: "보건복지부 1급 언어재활사",
    name: "김  지  현"
  },
  info: [
    {
      category: "경력 사항",
      items: [
        "(전) 제주대학교병원 재활의학과 언어재활사 (18.01 ~ 22.12)",
        "(전) 건국대학교병원 재활의학과 언어재활사 (22.12 ~ 24.12)",
        "(현) 서울대학교병원 치과 구강악안면기형진료실 언어재활사 (25.05 ~ 현재)",
        "(현) 웨이브언어클리닉 언어재활사"
      ]
    },
    {
      category: "자격 사항",
      items: [
        "언어재활사 1급 - 보건복지부",
        "임상심리사 2급 - 한국산업인력공단",
        "보육교사 3급 - 보건복지부",
        "어린이북아트 지도사 2급 - 한국종이접기협회",
        "책놀이독서코치지도사 3급 - 대한독서문화예술협회",
        "아동미술심리상담사 1급 - 한국자격검정진흥원",
        "심리상담사 1급 - 한국자격검정진흥원"
      ]
    },
    {
      category: "교육 사항",
      items: [
        "치매와 인지장애의 인지재활전문가 과정 - 대한뇌신경재활학회",
        "PECS Level 1 training - Pyramid Educational",
        "Hands-on Practice for slp (basic 2) - 대한후두음성언어의학회",
        "초급 수화 과정 - 제주농아인협회제주시지회",
        "신경언어장애 대상자들을 위한 임상평가 중재방안 - 제주국제대학교",
        "Swallowing Monitoring & Assessment Protocol - 연세대학교"
      ]
    }
  ]
};

export const LOCATION_DATA = {
  title: "Location",
  subtitle: "오시는 길",
  map: {
    containerId: "map",
    lat: 37.499304207036715,
    lng: 127.04840190733599,
    level: 3,
    markerText: "웨이브언어클리닉"
  },
  address: "서울 특별시 강남구 역삼로 310 한솔필리아 209호",
  descriptionParagraphs: [
    "이마트 역삼점(한솔필리아) 건물 2층 209호 하모니 발달 클리닉 내부 가장 안쪽 핑크색 문, 아늑하고 따뜻한 전용 공간에 WAVE 언어치료실이 있습니다.",
    "선릉역 3번 출구 도보 10분, 주차는 이마트 역삼점 (2시간 무료)입니다."
  ],
  snsLinks: [
    {
      href: "https://blog.naver.com/waveclinic",
      src: snsBlog,
      alt: "블로그 바로가기"
    },
    {
      href: "http://talk.naver.com/w7tzt53?frm=mnmb&frm=nmb_detail",
      src: snstalktalk,
      alt: "문의하기 바로가기"
    },
    {
      href: "https://map.naver.com/p/entry/place/2020633384?placePath=/ticket?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202508091123&locale=ko&svcName=map_pcv5&fromPanelNum=1&additionalHeight=76&timestamp=202508091123&locale=ko&svcName=map_pcv5&c=15.00,0,0,0,dh",
      src: snsReservation,
      alt: "예약하기 바로가기"
    }
  ],
  contactInfo: [
    { title: "전화번호", details: "0507-1456-3035" },
    { title: "운영시간", details: "월-토 09:00~19:00" },
    { title: "이메일", details: "slpwave@naver.com" }
  ]
};

export const FOOTER_DATA = {
  logo: {
    src: logo,
    alt: "logo"
  },
  companyInfo: [
    { label: "회사명", text: "웨이브언어클리닉", isBold: true },
    { label: "대표", text: "김지현" },
    { label: "주소", text: "서울 강남구 역삼로 310 한솔필리아 209호" },
    { label: "사업자등록번호", text: "871-09-02849" },
    { label: "전화", text: "0507-1456-3035" },
    { label: "이메일", text: "slpwave@naver.com" }
  ],
  copyright: "웨이브언어클리닉 All rights reserved."
};
