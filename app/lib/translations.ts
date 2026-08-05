export type Language = "kr" | "en";

export const translations = {
  kr: {
    // Header
    appTitle: "ProShot",
    navHowItWorks: "이용 방법",
    navGallery: "스타일 갤러리",
    navPricing: "요금 안내",
    loginGoogle: "Google 로그인",
    logout: "로그아웃",
    start: "시작하기",
    langToggle: "English 🇺🇸",

    // Hero
    eyebrow: "AI 포토 스튜디오",
    heroTitleLine1: "셀카 한 장이면,",
    heroTitleLine2: "증명사진부터 컨셉 화보까지",
    heroSub: "취업용 증명사진, 여권사진, 비즈니스 헤드샷, 아이돌 프로필, 나만의 커스텀 컨셉까지 — 스튜디오 예약 없이 5분 만에",
    printSheetChip: "🖨️ 인화용 시트 자동 생성",
    ctaHero: "내 헤드샷 만들기",
    heroSubTag: "12가지 스타일 + 커스텀 · 장당 990원부터 · 5분 내 고화질 완성",
    beforeLabel: "Before: 일상 셀카",
    afterLabel: "After: AI 프로필 헤드샷",

    // Section Headers
    uploadTitle: "나만의 AI 사진 만들기",
    uploadSub: "정면을 또렷하게 바라보는 일상 셀카를 업로드하고, 증명사진부터 컨셉 화보까지 원하는 스타일을 골라보세요.",
    howItWorksTitle: "어떻게 작동하나요?",
    howItWorksSub: "번거로운 방문 예약과 메이크업 준비 없이, 단 3단계로 고해상도 이미지 완성",
    howItWorksStep1Title: "일상 셀카 선택",
    howItWorksStep1Sub: "스마트폰 앨범에 있는 평소의 자연스러운 얼굴 셀카 1장을 선택해 업로드합니다.",
    howItWorksStep2Title: "스타일 선택",
    howItWorksStep2Sub: "비즈니스 헤드샷, 규격 증명·여권사진, 재미있는 컨셉 화보 중 선택하거나 원하는 스타일을 직접 글로 설명하면 AI가 매칭합니다.",
    howItWorksStep3Title: "즉시 다운로드 & 인화",
    howItWorksStep3Sub: "초고해상도 결과물을 바로 다운로드하고, 증명사진은 재단선이 그려진 인화용 시트로 받아 사진관에서 그대로 출력하세요.",

    showcaseTitle: "12가지 스타일 + 나만의 커스텀",
    showcaseSub: "이력서·여권부터 아이돌 프로필, 90년대 졸업앨범까지 — 원하는 컨셉은 직접 글로 만들 수도 있어요",

    // Pricing Section
    pricingTitle: "투명하고 합리적인 요금제",
    pricingSub: "사진관 대비 95% 저렴한 비용으로 고해상도 AI 헤드샷과 인화지 시트를 소장하세요",
    pricingLiteTitle: "가성비 Flash Lite",
    pricingLitePrice: "990원",
    pricingLiteUsd: "$0.75 USD",
    pricingLiteDesc: "빠른 렌더링 · 디지털 이력서 및 소셜 프로필용",
    pricingLiteFeat1: "✨ 고화질 AI 프로필 1장 생성",
    pricingLiteFeat2: "🔒 워터마크 없는 원본 다운로드",
    pricingLiteFeat3: "⚡ 10초 초고속 생성",
    pricingProTitle: "고품격 Studio Pro ✨",
    pricingProPrice: "2,000원",
    pricingProUsd: "$1.50 USD",
    pricingProDesc: "최고 해상도 · 사진관 인화출력용 전문 화보",
    pricingProFeat1: "🌟 2K 스튜디오 최고화질 생성",
    pricingProFeat2: "🖨️ 4×6 규격 인화 시트 무료 제공",
    pricingProFeat3: "🎨 배경색 자유 변경 지원",
    buyNowBtn: "결제하고 이용하기",

    // Upload Card
    uploadBoxTitle: "셀카 사진 업로드",
    uploadBoxClick: "기기에 저장된 사진 업로드",
    uploadBoxDrag: "여기를 클릭하거나 파일을 여기에 드래그하세요",
    uploadBoxHint: "PNG, JPG 파일 (최대 8MB)",
    changePhoto: "다른 사진으로 변경",
    removePhotoTitle: "사진 삭제",
    errInvalidFile: "이미지 파일(PNG, JPG 등)만 업로드할 수 있습니다.",
    errFileTooLarge: "파일 크기는 8MB 이하만 업로드 가능합니다.",
    errCustomPromptEmpty: "커스텀 스타일 설명을 입력해 주세요. (예: 우주비행사 슈트를 입고 은하수 배경 앞에서)",

    // Styles & Categories
    styleCategoryLabel: "스타일 선택",
    randomConceptBtn: "🎲 오늘의 랜덤 컨셉",
    bgColorLabel: "배경색 선택",
    customPlaceholder: "예) 우주비행사 슈트를 입고 은하수를 배경으로 / 반 고흐 유화 스타일의 초상화로 / 셜록 홈즈 느낌의 빈티지 탐정으로",
    customHint: "얼굴은 그대로 유지하면서 원하는 컨셉을 자유롭게 설명해 보세요",
    customTitle: "커스텀 스타일",
    customDesc: "원하는 컨셉을 직접 글로 설명",
    generateBtn: "생성하기",
    generating: "생성 중...",

    // Categories
    catBusiness: "증명 · 헤드샷",
    catBusinessDesc: "이력서, 여권, 사원증, 링크드인 프로필용 정갈한 사진",
    catConcept: "컨셉 화보",
    catConceptDesc: "스튜디오 화보, 개인 소장용 고품격 컨셉 프로필",
    catFun: "재미 · 트렌드",
    catFunDesc: "아이돌 프로필, Y2K, 90년대 졸업사진 등 독특한 변신",
    catCustom: "직접 작성",
    catCustomDesc: "내가 쓴 문장 그대로 AI가 만드는 나만의 스타일",

    // Results & Previews
    resultTitle: "가성비 모델 vs 고품격 모델",
    resultSub: "화질, 생성 속도, 장당 단가를 직접 비교해 보세요",
    watermarkNotice: "🔒 미리보기 이미지입니다. 990원 / 2,000원에 워터마크 없는 원본 고화질 이미지를 즉시 받으실 수 있습니다.",
    watermarkBadge: "ProShot Preview",
    liteTag: "Nano Banana 2 Lite · 초저지연",
    proTag: "고화질 전문 화보",
    timeCost: "⚡ 소요 시간",
    priceCost: "💰 원본 다운로드 가격",
    litePrice: "990원 ($0.75)",
    proPrice: "2,000원 ($1.50)",
    unlockBtn: "🔒 결제하고 원본 다운로드",
    unlockedBtn: "📥 원본 다운로드 (결제완료)",
    shareBtn: "공유",
    compareTitle: "비포 · 애프터 비교",
    compareSub: "가운데 핸들을 좌우로 움직여 보세요",

    // Print Sheet Section
    sheetTitle: "인화용 시트 만들기",
    sheetSub: "4×6인치(사진관 표준 인화지) 300dpi 시트에 규격 사이즈로 자동 배치하고 재단선까지 그려 드려요. 다운로드한 파일을 사진관·편의점 인화 키오스크에서 그대로 출력하세요!",
    sheetDownloadBtn: "시트 다운로드",

    // Actions
    retryStyleBtn: "🎨 같은 사진으로 다른 스타일 만들기",
    resetAllBtn: "새 사진으로 시작",

    // Payment Modal
    paymentModalTitle: "고해상도 원본 이미지 다운로드 결제",
    paymentModalSub: "워터마크가 완전히 제거된 인쇄용 초고화질 이미지를 즉시 받으세요.",
    chooseOption: "다운로드 플랜 선택",
    optionLiteTitle: "가성비 (Flash Lite)",
    optionLiteDesc: "빠른 렌더링 · 이력서 및 소셜 프로필용",
    optionLitePrice: "₩990 / $0.75",
    optionProTitle: "고화질 (Pro 화보)",
    optionProDesc: "최고 해상도 · 출력 인화용 스튜디오 화보",
    optionProPrice: "₩2,000 / $1.50",
    payMethodTitle: "결제 수단 선택",
    payMethodDomestic: "🇰🇷 국내 결제 (카드 / 카카오페이 / 토스)",
    payMethodGlobal: "💳 PayPal 결제 (신용카드 / 계좌)",
    btnPayToss: "토스 / 카카오 / 카드로 990원 결제",
    btnPayTossPro: "토스 / 카카오 / 카드로 2,000원 결제",
    paySuccessNotice: "결제가 정상 승인되었습니다! 원본 고화질 이미지를 다운로드하실 수 있습니다.",
    close: "닫기",

    // Showcase Cards
    womanShowcaseTag: "이력서 및 포트폴리오",
    womanShowcaseTitle: "모던 스마트 아웃핏",
    womanShowcaseSub: "자연스러운 헤어 라인과 은은한 미색 톤 스튜디오 배경의 그레이 블레이저 아웃핏",
    manShowcaseTag: "링크드인 및 사내 프로필",
    manShowcaseTitle: "클래식 코퍼레이트",
    manShowcaseSub: "신뢰감을 선사하는 깔끔한 수트 정장 및 단정하게 떨어지는 핏감의 정석",

    // Bottom CTA
    bottomCtaTitle: "지금 바로 나만의 AI 사진을 제작해 보세요",
    bottomCtaSub: "스튜디오 예약 비용과 대기 시간 없이 — 증명사진, 헤드샷, 컨셉 화보를 지금 업로드 한 번으로 완성하세요.",

    // Footer
    footerCopy: "© 2026 ProShot. All rights reserved.",
  },
  en: {
    // Header
    appTitle: "ProShot",
    navHowItWorks: "How It Works",
    navGallery: "Style Gallery",
    navPricing: "Pricing",
    loginGoogle: "Google Sign In",
    logout: "Log Out",
    start: "Get Started",
    langToggle: "한국어 🇰🇷",

    // Hero
    eyebrow: "AI Photo Studio",
    heroTitleLine1: "One Selfie is All You Need,",
    heroTitleLine2: "From ID Photos to Studio Portraits",
    heroSub: "Job application ID photos, passports, business headshots, idol portraits, & custom concepts — without studio appointments in just 5 minutes.",
    printSheetChip: "🖨️ Auto Print Sheet Generator",
    ctaHero: "Create My Headshot",
    heroSubTag: "12+ Styles + Custom · From $0.75 USD (₩990) · High-Res in 5 Minutes",
    beforeLabel: "Before: Everyday Selfie",
    afterLabel: "After: AI Headshot Portrait",

    // Section Headers
    uploadTitle: "Create Your AI Headshot",
    uploadSub: "Upload a clear front-facing selfie and choose your preferred style from passport photos to studio portraits.",
    howItWorksTitle: "How It Works",
    howItWorksSub: "3 simple steps to high-resolution AI portraits without makeup prep or photo studio appointments.",

    howItWorksStep1Title: "Select Everyday Selfie",
    howItWorksStep1Sub: "Choose a natural front-facing photo from your smartphone gallery.",
    howItWorksStep2Title: "Choose Your Style",
    howItWorksStep2Sub: "Select business headshots, passport IDs, or enter custom prompts.",
    howItWorksStep3Title: "Instant Download & Print",
    howItWorksStep3Sub: "Download ultra high-res images and auto-formatted print sheets instantly.",

    showcaseTitle: "12+ Styles + Custom Prompts",
    showcaseSub: "From resume photos & passports to Y2K vintage — describe any concept in words.",

    // Pricing Section
    pricingTitle: "Simple & Affordable Pricing",
    pricingSub: "Save 95% compared to traditional photo studio appointments with high-res digital downloads.",
    pricingLiteTitle: "Flash Lite Tier",
    pricingLitePrice: "$0.75 USD",
    pricingLiteUsd: "₩990 KRW",
    pricingLiteDesc: "Fast rendering · Ideal for digital resumes & social profiles",
    pricingLiteFeat1: "✨ 1 High-Resolution AI Portrait",
    pricingLiteFeat2: "🔒 Unwatermarked Clean Download",
    pricingLiteFeat3: "⚡ 10-Second Fast Generation",
    pricingProTitle: "Studio Pro Tier ✨",
    pricingProPrice: "$1.50 USD",
    pricingProUsd: "₩2,000 KRW",
    pricingProDesc: "Maximum resolution · Studio quality for printing & passports",
    pricingProFeat1: "🌟 2K Maximum Resolution Output",
    pricingProFeat2: "🖨️ Free 4×6 Print Sheet Included",
    pricingProFeat3: "🎨 Custom Background Color Selection",
    buyNowBtn: "Pay & Get Started",

    // Upload Card
    uploadBoxTitle: "Upload Selfie Photo",
    uploadBoxClick: "Upload photo from device",
    uploadBoxDrag: "Click here or drag and drop your photo file",
    uploadBoxHint: "PNG, JPG format (Max 8MB)",
    changePhoto: "Change Photo",
    removePhotoTitle: "Remove Photo",
    errInvalidFile: "Please upload valid image files (PNG, JPG, WebP).",
    errFileTooLarge: "File size must be 8MB or less.",
    errCustomPromptEmpty: "Please enter your custom style prompt (e.g., Wearing an astronaut suit in front of the galaxy).",

    // Styles & Categories
    styleCategoryLabel: "Select Style",
    randomConceptBtn: "🎲 Today's Random Concept",
    bgColorLabel: "Background Color",
    customPlaceholder: "e.g., Wearing an astronaut suit in front of the galaxy / Van Gogh oil painting style portrait / Vintage detective Sherlock Holmes style",
    customHint: "Keep your facial identity while describing any outfit or background concept",
    customTitle: "Custom Style",
    customDesc: "Describe any style prompt in plain text",
    generateBtn: "Generate Headshot",
    generating: "Generating...",

    // Categories
    catBusiness: "ID & Headshot",
    catBusinessDesc: "Clean photos for resumes, passports, ID cards, & LinkedIn profiles",
    catConcept: "Studio Concept",
    catConceptDesc: "High-end creative portraits & studio editorial photo shoots",
    catFun: "Fun & Trending",
    catFunDesc: "K-pop idol profile, Y2K retro, 90s yearbook & unique transformations",
    catCustom: "Custom Text Prompt",
    catCustomDesc: "Custom AI photo generated directly from your written text",

    // Results & Previews
    resultTitle: "Lite Model vs Pro Studio Model",
    resultSub: "Compare image quality, generation speed, and cost side by side",
    watermarkNotice: "🔒 Watermarked Preview. Unlock clean high-resolution original image for $0.75 / $1.50 USD.",
    watermarkBadge: "ProShot Preview",
    liteTag: "Nano Banana 2 Lite · Ultra Fast",
    proTag: "Pro Studio Quality",
    timeCost: "⚡ Time Elapsed",
    priceCost: "💰 Original Download Price",
    litePrice: "$0.75 USD (₩990)",
    proPrice: "$1.50 USD (₩2,000)",
    unlockBtn: "🔒 Pay & Unlock Original",
    unlockedBtn: "📥 Download Original (Paid)",
    shareBtn: "Share",
    compareTitle: "Before & After Comparison",
    compareSub: "Drag the slider handle left and right",

    // Print Sheet Section
    sheetTitle: "Generate Print Sheet",
    sheetSub: "Auto-formats standard 4×6 inch 300dpi photo sheets with crop guidelines. Print directly at photo kiosks or local pharmacies!",
    sheetDownloadBtn: "Download Print Sheet",

    // Actions
    retryStyleBtn: "🎨 Try Another Style with Same Photo",
    resetAllBtn: "Start with New Photo",

    // Payment Modal
    paymentModalTitle: "Download High-Resolution Original",
    paymentModalSub: "Instantly unlock the full unwatermarked print-ready original image.",
    chooseOption: "Choose Download Tier",
    optionLiteTitle: "Flash Lite Tier",
    optionLiteDesc: "Fast rendering · Ideal for digital resumes & social profiles",
    optionLitePrice: "$0.75 USD (₩990)",
    optionProTitle: "Pro Studio Tier",
    optionProDesc: "Maximum resolution · Studio quality for printing & passports",
    optionProPrice: "$1.50 USD (₩2,000)",
    payMethodTitle: "Select Payment Gateway",
    payMethodDomestic: "🇰🇷 Korean PG (Card / KakaoPay / Toss)",
    payMethodGlobal: "💳 PayPal Payment (Credit Card / Account)",
    btnPayToss: "Pay ₩990 via Toss / KakaoPay / Card",
    btnPayTossPro: "Pay ₩2,000 via Toss / KakaoPay / Card",
    paySuccessNotice: "Payment approved! You can now download your clean high-res image.",
    close: "Close",

    // Showcase Cards
    womanShowcaseTag: "Resume & Portfolio",
    womanShowcaseTitle: "Modern Smart Outfit",
    womanShowcaseSub: "Natural hairline with grey blazer outfit on soft studio background",
    manShowcaseTag: "LinkedIn & Corporate Profile",
    manShowcaseTitle: "Classic Corporate",
    manShowcaseSub: "Tailored suit outfit projecting confidence & professional trust",

    // Bottom CTA
    bottomCtaTitle: "Create Your AI Headshot Right Now",
    bottomCtaSub: "Save time & photo studio costs — generate professional ID photos and headshots in 1 click.",

    // Footer
    footerCopy: "© 2026 ProShot. All rights reserved.",
  },
};
