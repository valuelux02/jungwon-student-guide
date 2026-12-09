const strings = {
  ko: {
    brand: "중원대학교 AI 유학생 안내", navAsk: "질문하기", navPlaces: "캠퍼스 시설", navHelp: "문의처",
    eyebrow: "중원대학교 국제학생 안내", heroFirst: "중원대학교", heroSecond: "AI 유학생 안내",
    heroDescription: "시설 위치, 비자 서류, 수업 공지까지. 중원대학교에서 필요한 정보를 한곳에서 찾아보세요.",
    heroCta: "시설 위치 보기", askTitle: "무엇이 궁금하세요?",
    askDescription: "한국어 또는 영어로 질문하면 관련 안내와 공식 링크를 보여드려요.", askButton: "찾기", questionLabel: "학교생활 질문",
    placeholder: "예: 생활관 세탁실은 어디예요?", suggestions: "추천 질문", menu: "주 메뉴", results: "검색 결과",
    placesOverline: "캠퍼스 생활", placesTitle: "시설 위치 안내", mapLink: "캠퍼스 지도",
    supportTitle: "어디에 문의하면 될까요?", footer: "학생 생활 안내 프로젝트 · 최신 일정과 요건은 연결된 공식 안내에서 확인하세요.",
    universityLink: "중원대학교 공식 홈페이지",
    noMatchTitle: "관련 안내를 찾지 못했어요", noMatch: "시설 이름이나 ‘비자 서류’, ‘학사 공지’처럼 짧은 단어로 다시 찾아보세요. 개별 상담은 국제교류원에 문의할 수 있어요.",
  },
  en: {
    brand: "Jungwon AI International Student Guide", navAsk: "Ask a question", navPlaces: "Campus facilities", navHelp: "Contacts",
    eyebrow: "JUNGWON UNIVERSITY · INTERNATIONAL STUDENTS", heroFirst: "Jungwon University", heroSecond: "AI Student Guide",
    heroDescription: "Find campus facilities, visa paperwork and academic notices for life at Jungwon University.",
    heroCta: "Find campus facilities", askTitle: "What would you like to know?",
    askDescription: "Ask in Korean or English to find an answer and its official source.", askButton: "Search", questionLabel: "Question about student life",
    placeholder: "e.g. Where is the dorm laundry room?", suggestions: "Suggested questions", menu: "Main navigation", results: "Search results",
    placesOverline: "CAMPUS LIFE", placesTitle: "Find your way around", mapLink: "Campus map",
    supportTitle: "Who can help?", footer: "Student guide project · Check the linked official pages for current deadlines and requirements.",
    universityLink: "Jungwon University website",
    noMatchTitle: "No matching guide found", noMatch: "Try a short term like “gym,” “visa documents” or “academic notices.” For individual questions, contact International Affairs.",
  },
};

const source = {
  map: ["https://www.jwu.ac.kr/map.jsp", "중원대학교 캠퍼스 지도", "Jungwon campus map"],
  amenities: ["https://dms.jwu.ac.kr/docs/sub3/life.aspx", "생활관 생활가이드", "Residence Hall living guide"],
  housing: ["https://dms.jwu.ac.kr/", "생활관 공식 공지", "Residence Hall notices"],
  museum: ["https://museum.jwu.ac.kr/site/deptSiteView.jwu", "박물관 관람 안내", "Museum visitor information"],
  library: ["https://jwu.ac.kr/campus-life/it-services/it-systems", "중원대학교 정보시스템", "Jungwon IT and library services"],
  visa: ["https://cdn.studyinkorea.go.kr/ko/plan/visaAndStay.do", "스터디인코리아 비자 서류", "Study in Korea visa documents", "https://www.studyinkorea.go.kr/en_US/plan/visaAndStay.do"],
  residence: ["https://www.studyinkorea.go.kr/in/life/residenceAndStayInfo.do?tab=foreigner-registration", "스터디인코리아 외국인등록 안내", "Study in Korea registration guide"],
  hikorea: ["https://www.hikorea.go.kr/", "하이코리아", "Hi Korea"],
  immigration: ["https://www.immigration.go.kr/immigration/1530/subview.do", "외국인종합안내센터 안내", "Immigration Contact Center", "https://www.immigration.go.kr/immigration_eng/1862/subview.do"],
  notices: ["https://www.jwu.ac.kr/boards/notice", "중원대학교 공지사항", "University notices"],
  courses: ["https://sg.jwu.ac.kr/", "중원대학교 수강신청", "Jungwon course registration"],
  international: ["https://intl.jwu.ac.kr/site/deptSiteView.jwu", "중원대학교 국제교류원", "Jungwon International Affairs"],
  directory: ["https://www.jwu.ac.kr/about/organization", "학교 조직도·전화번호", "University department directory"],
  directions: ["https://dms.jwu.ac.kr/docs/sub1/location.aspx", "중원대학교 교통 안내", "Directions to Jungwon University"],
  admission: ["https://ipsi.jwu.ac.kr/boards/admission-plan/39", "2027 입학전형 시행계획", "2027 admissions plan"],
};

const topics = {
  graduate: {
  "name": [
    "대학원 입학 서류",
    "Graduate application documents"
  ],
  "text": [
    "2027학년도 전기 모집요강 기준입니다. 공통 서류는 사진을 첨부한 지원서, 개인정보 제공 동의서, 학업 및 연구계획서입니다. 석사 과정은 학사 졸업(예정)증명서와 전체 성적증명서를, 박사 과정은 학사 졸업·성적증명서와 석사학위 수여(예정)증명서 및 석사 전체 성적증명서를 준비합니다. 외국인 특별전형은 지원자와 부모님의 신분, 가족관계, 한국어 능력, 재정 증빙 등 추가 서류를 해당 모집요강에서 확인하세요.",
    "Under the spring 2027 admissions guide, common documents include the application with photo, consent to use personal information, and a study and research plan. Master’s applicants need proof of bachelor’s graduation or expected graduation and full transcripts. Doctoral applicants need bachelor’s graduation and transcripts, proof of the master’s degree or expected award, and full master’s transcripts. International applicants should check their separate guide for identity, family relationship, Korean proficiency and financial documents."
  ],
  "terms": [
    "대학원 입학",
    "대학원 지원",
    "대학원 서류",
    "석사 입학",
    "석사 지원",
    "박사 입학",
    "박사 지원",
    "graduate school",
    "graduate admission",
    "graduate application",
    "postgraduate admission",
    "master’s application",
    "phd application",
    "tuyển sinh sau đại học",
    "hồ sơ thạc sĩ",
    "magistraturaga kirish",
    "स्नातकोत्तर भर्ना",
    "ថ្នាក់បរិញ្ញាបត្រជាន់ខ្ពស់"
  ],
  "links": [
    [
      "https://img.jwu.ac.kr/DATA/grad/grad_general_2026_23.pdf#page=7",
      "대학원 일반전형 모집요강",
      "General graduate admissions guide"
    ],
    [
      "https://img.jwu.ac.kr/DATA/grad/grad_foreigner_2026_23.pdf#page=7",
      "대학원 외국인 특별전형 모집요강",
      "International graduate admissions guide"
    ]
  ]
},
  campusOverview: {
  "name": [
    "캠퍼스 시설 한눈에 보기",
    "Campus facilities overview"
  ],
  "text": [
    "중원대학교 주소는 충북 괴산군 괴산읍 문무로 85입니다. 본관(1번) 1동에 상보도서관이 있고, 학생회관은 2번, 미르관과 누리관은 각각 5번과 6번입니다. 박물관은 10번, 실내수영장은 13번, 야외수영장(워터피아)은 14번입니다. 번호는 연결된 공식 캠퍼스 지도에서 확인하세요.",
    "Jungwon University is at 85 Munmu-ro, Goesan-eup, Goesan-gun. The library is in Main Building 1 (map no. 1), the Student Center is no. 2, and Mir and Nuri residence halls are nos. 5 and 6. The museum is no. 10, the indoor pool is no. 13, and the outdoor pool is no. 14. See the official campus map for these locations."
  ],
  "terms": [
    "캠퍼스",
    "교내 시설",
    "campus",
    "khuôn viên",
    "kampus",
    "परिसर",
    "បរិវេណ"
  ],
  "links": [
    [
      "https://old.jwu.ac.kr/map.jsp",
      "중원대학교 공식 캠퍼스맵",
      "Official campus map"
    ],
    [
      "https://www.jwu.ac.kr/about/campus/directions",
      "학교 오시는 길",
      "Directions to Jungwon University"
    ]
  ]
},
  gym: {
    name: ["헬스장", "Gym"], location: ["남자생활관 2동 2층", "Men’s Residence Hall · Bldg. 2, 2F"],
    text: ["스포츠센터는 남자생활관 2동 2층에 있습니다. 이용 가능 시간과 요금은 생활관 안내를 확인하거나 043-830-8729로 문의하세요.", "The sports center is on the second floor of Men’s Residence Hall Building 2. Check hours and fees in the housing guide or call 043-830-8729."],
    terms: ["헬스", "핼스", "휘트니스", "피트니스", "스포츠센터", "체력단련", "gym", "fitness", "sports center", "sports centre"], links: [source.amenities, source.map], icon: "gym",
  },
  pool: {
    name: ["수영장", "Swimming pool"], location: ["생활관 뒤편 · 실내수영장 지도 13번", "Behind the residence halls · map no. 13"],
    text: ["실내수영장은 생활관 뒤편에 있으며 캠퍼스 지도 13번입니다. 생활관 안내에는 온천장을 경유해 입장하는 것으로 나와 있습니다. 운영시간은 방문 전 043-830-8731로 확인하세요. 야외수영장은 지도 14번입니다.", "The indoor pool is behind the residence halls, at no. 13 on the campus map. The housing guide directs visitors through the bathhouse. Call 043-830-8731 to confirm opening hours. The outdoor pool is map no. 14."],
    terms: ["수영", "물놀이", "swim", "pool", "aquatics"], links: [source.amenities, source.map], icon: "pool",
  },
  museum: {
    name: ["박물관", "Museum"], location: ["캠퍼스 지도 10번", "Campus map no. 10"],
    text: ["교내 박물관은 캠퍼스 지도 10번입니다. 방문 전에 박물관 홈페이지의 관람 안내와 휴관 공지를 확인하세요.", "The university museum is no. 10 on the campus map. Check the museum website for visiting information and closure notices."],
    terms: ["박물관", "뮤지엄", "전시", "museum", "exhibition"], links: [source.map, source.museum], icon: "museum",
  },
  library: {
    name: ["도서관", "Library"], location: ["본관 1동 5층", "Main Building 1 · 5F"],
    text: ["도서관 자료실과 학술정보팀은 본관 1동 5층에 있습니다. 자료 검색과 이용 안내는 학교 정보시스템의 도서관 링크에서 확인하세요.", "The library collections and library staff are on the fifth floor of Main Building 1. For borrowing and catalog information, follow the library link on the university’s IT systems page."],
    terms: ["도서관", "학술정보", "대출", "library", "borrow", "books"], links: [source.map, source.library], icon: "library",
  },
  laundry: {
    name: ["생활관 세탁실", "Dorm laundry"], location: ["남자 1동 1층·2동 3층 / 여자 5·6동 1층", "Men: Bldg. 1, 1F and Bldg. 2, 3F · Women: Bldgs. 5 and 6, 1F"],
    text: ["남자생활관 세탁실은 1동 1층과 2동 3층에 있습니다. 여자생활관 세탁실은 생활관 생활가이드에서 5동과 6동 1층으로 안내합니다. 이용 요금은 생활가이드를 확인하세요.", "The men’s laundry rooms are in Building 1 (1F) and Building 2 (3F). The Residence Hall living guide lists the women’s laundry rooms on 1F of Buildings 5 and 6. See the living guide for fees."],
    terms: ["세탁", "건조기", "빨래", "laundry", "washer", "washing machine", "dryer"], links: [source.amenities], icon: "laundry",
  },
  visa: {
    name: ["비자 서류", "Visa documents"],
    text: ["D-2는 정규 학위 과정, D-4는 비학위 연수 과정에 해당합니다. 신청서, 여권 사본, 사진, 학교 등록증 사본, 표준입학허가서와 재정 증빙을 준비하세요. D-2는 최종 학력 증빙과 해당 시 결핵진단서·가족관계 서류가 포함됩니다. D-4는 재학 또는 최종 학력 증빙과 연수 계획서가 포함됩니다. 제출 전 관할 한국 대사관·총영사관의 최신 목록을 확인하세요.", "D-2 is for degree study and D-4 for non-degree training. Common items include the application, passport copy, photo, school registration certificate copy, standard admission letter and proof of funds. D-2 also lists proof of education and, where applicable, TB and family relationship documents. D-4 also lists proof of enrollment or education and a training plan. Confirm the current checklist with your Korean embassy or consulate."],
    terms: ["비자", "입학허가서", "유학서류", "대사관", "visa", "d-2", "d-4", "d2", "d4", "embassy", "admission letter"], links: [source.visa, source.international],
  },
  residence: {
    name: ["외국인등록", "Residence card"],
    text: ["90일을 초과해 체류할 예정이라면 일반적으로 입국일부터 90일 이내에 외국인등록을 신청합니다. 신청서, 여권, 사진, 재학증명서, 체류지 증빙 등 본인에게 필요한 서류와 예약 방법을 출입국 안내에서 확인하세요.", "If you plan to stay for more than 90 days, you generally need to register within 90 days of entry. Check the official checklist and booking instructions for your status. Common items include an application, passport, photo, enrollment certificate and proof of address."],
    terms: ["외국인등록", "외국인등록증", "거주카드", "체류지", "residence card", "alien registration", "immigration registration", "arc"], links: [source.residence, source.hikorea],
  },
  notices: {
    name: ["학사 공지", "Academic notices"],
    text: ["중원대학교 공식 공지사항에서 학사 관련 글을 확인하세요. ‘수강신청’, ‘시간표’, ‘시험’처럼 찾는 내용으로 검색하고 공지 제목의 학기와 첨부파일을 확인하세요. 유학생 공지는 국제교류원에도 올라옵니다.", "Check the university notices for academic updates. Search for registration, timetables or exams, and verify the semester and any attachments. International Affairs also posts notices for international students."],
    terms: ["학사", "공지", "학습", "시간표", "강의평가", "시험", "장학", "notices", "notice", "announcement", "calendar", "exam", "timetable", "scholarship"], links: [source.notices, source.international],
  },
  housing: {
    name: ["생활관 입사", "Residence hall applications"],
    text: ["생활관 홈페이지 공지사항에서 해당 학기 모집 공고를 찾고, 입사·호실 신청 메뉴를 이용하세요. 배정 동·호실과 입사일은 본인 결과에서 확인하세요.", "Find the application notice for your semester on the Residence Hall website and use the room application menu. Check your result for your building, room and move-in date."],
    terms: ["기숙사", "생활관", "입사", "호실", "dorm", "dormitory", "housing", "residence hall", "move-in"], links: [source.housing],
  },
  courses: {
    name: ["수강신청", "Course registration"],
    text: ["이번 학기 수강신청·정정 기간을 학교 공지에서 확인한 뒤, 수강신청 시스템에서 직접 신청하세요. 로그인이나 교과목 선택에 문제가 있으면 학사팀이나 소속 학과에 문의하세요.", "Check the dates for registration and course changes in the university notices, then register through the course portal. For login or course selection issues, contact Academic Affairs or your department."],
    terms: ["수강신청", "수강정정", "course registration", "register for classes", "course selection", "add drop"], links: [source.courses, source.notices],
  },
  campus: {
    name: ["캠퍼스 주소와 교통", "Campus address and directions"],
    text: ["중원대학교 주소는 충북 괴산군 괴산읍 문무로 85입니다. 대중교통이나 스쿨버스는 생활관의 교통 안내와 최신 시간표를 확인하세요.", "Jungwon University is at 85 Munmu-ro, Goesan-eup, Goesan-gun, Chungcheongbuk-do. See the residence hall site for transit options and the latest shuttle timetable."],
    terms: ["주소", "교통", "셔틀", "버스", "찾아오는길", "address", "bus", "shuttle", "directions"], links: [source.directions, source.housing],
  },
  canteen: {
    name: ["학생식당", "Campus dining"],
    text: ["캠퍼스 지도에는 본관 1동 학생식당과 15번 어울림 식당이 표시됩니다. 생활관 홈페이지의 주간 식단표와 생활가이드에서 운영 정보를 확인하세요.", "The campus map shows a student cafeteria in Main Building 1 and the Eoullim dining hall at no. 15. Check the housing site for weekly menus and the living guide for opening information."],
    terms: ["식당", "밥", "식단", "카페테리아", "cafeteria", "canteen", "dining", "food"], links: [source.map, source.housing],
  },
  studentHelp: {
    name: ["유학생 지원", "International student support"],
    text: ["학교 조직도에서 국제교류팀·외국인학생지원팀 연락처를 찾을 수 있습니다. 유학생 대상 수업 안내와 행사 공지는 국제교류원 홈페이지도 확인하세요.", "Look up International Affairs and International Student Support in the university directory. The International Affairs website also posts student notices and events."],
    terms: ["국제교류", "외국인학생지원", "유학생지원", "한국어학당", "international office", "student support", "international affairs", "korean language"], links: [source.directory, source.international],
  },
  admission: {
    name: ["2027학년도 외국인 입학", "2027 international admissions"],
    text: ["학교의 2027학년도 입학전형 시행계획은 ‘부모가 모두 외국인인 외국인’ 정원 외 선발을 국제교류팀이 담당한다고 안내합니다. 지원 일정과 제출서류는 국제교류팀에 최신 모집요강을 문의하세요.", "The university’s 2027 plan assigns admissions for applicants whose parents are both foreign nationals to its International Affairs team. Ask the team for the latest application dates and document checklist."],
    terms: ["2027", "২০২৭", "외국인입학", "유학생입학", "외국인전형", "모집요강", "international admission", "international admissions", "admission requirements", "admissions plan"],
    links: [source.admission, source.international],
  },
};

const contacts = [
  { name: ["국제교류원·외국인학생지원팀", "International student support"], detail: ["유학생 공지, 학교생활, 학교 발급 서류", "International student notices, campus life and university documents"], links: [source.directory, source.international] },
  { name: ["생활관", "Residence Hall"], detail: ["입사 신청, 호실 배정, 세탁실 및 시설", "Housing applications, room assignments, laundry and facilities"], links: [source.housing, source.amenities] },
  { name: ["출입국 상담 1345", "Immigration helpline 1345"], detail: ["비자, 외국인등록, 체류 관련 다국어 상담", "Multilingual help with visas, registration and stay status"], links: [["tel:1345", "1345 전화하기", "Call 1345 in Korea"], source.immigration] },
];

const icons = {
  gym: '<path d="M6 7v10m12-10v10M3 10v4m18-4v4M6 12h12"/>',
  pool: '<path d="M2 16c2 0 2-2 5-2s3 2 5 2 2-2 5-2 3 2 5 2M2 21c2 0 2-2 5-2s3 2 5 2 2-2 5-2 3 2 5 2M6 12V6a2 2 0 0 1 4 0m2 6V6a2 2 0 0 1 4 0M6 9h6"/>',
  museum: '<path d="M3 9h18L12 3 3 9Zm2 3v6m5-6v6m4-6v6m5-6v6M3 21h18"/>',
  library: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
  laundry: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M7 6h1m2 0h1"/>',
};

const $ = (id) => document.getElementById(id);
const placeIds = ["gym", "pool", "museum", "library", "laundry"];
const suggestionIds = ["graduate", "campusOverview", "visa", "housing", "notices", "admission"];
const storageKey = "jungwon-guide-v1";
let language = "ko";
const conversation = [];

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
  if (Object.hasOwn(languageNames, saved?.language)) language = saved.language;
} catch {
  // Use the default language when browser storage is unavailable.
}

const normalize = (value) => value.normalize("NFKD").toLowerCase()
  .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
  .replace(/[‘’ʻʼ']/g, "")
  .normalize("NFC").replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
const searchTerms = Object.fromEntries(Object.entries(topics).map(([id, topic]) => {
  const translations = Object.values(localizedTopics).flatMap((entries) => entries[id]?.[2]?.split("|") ?? []);
  return [id, [...new Set([...topic.terms, ...translations].map(normalize))]];
}));

function findTopic(question) {
  const normalized = normalize(question);
  const joined = normalized.replaceAll(" ", "");
  const withSpaces = ` ${normalized} `;
  let best;
  let bestScore = 0;
  const matchingPlaces = new Set();
  for (const [id, aliases] of Object.entries(searchTerms)) {
    for (const alias of aliases) {
      const compact = alias.replaceAll(" ", "");
      const embedded = /[가-힣\u1780-\u17ff\u0900-\u097f]/u.test(alias)
        || alias.includes("yozil") || alias === "elon" || alias === "sport zal" || alias === "kir yuv" || alias === "yashash karta";
      const matches = embedded ? joined.includes(compact)
        : withSpaces.includes(` ${alias} `) || (compact.length > 3 && withSpaces.includes(` ${alias}s `));
      if (matches && placeIds.includes(id)) matchingPlaces.add(id);
      const score = compact.length + (placeIds.includes(id) ? 20 : id === "graduate" ? 100 : 0);
      if (matches && score > bestScore) {
        best = id;
        bestScore = score;
      }
    }
  }
  return matchingPlaces.size > 1 && best !== "graduate" ? "campusOverview" : best;
}

const localeIndex = () => language === "ko" ? 0 : 1;
const ui = (key) => extras[language]?.[key] ?? strings[language]?.[key] ?? extras.en[key] ?? strings.en[key];

function issueLanguage() {
  document.dispatchEvent(new CustomEvent("guide-language", { detail: language }));
}

function topicValue(id, field) {
  const index = { name: 0, text: 1, location: 3 }[field];
  return localizedTopics[language]?.[id]?.[index] ?? topics[id][field][localeIndex()];
}

function node(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}

function makeLink(link, label) {
  const anchor = node("a", "source");
  anchor.href = language !== "ko" && link[3] ? link[3] : link[0];
  anchor.textContent = label ?? (localizedTopics[language] ? ui("officialSource") + " · " + link[2] : link[localeIndex() + 1]);
  return anchor;
}

function chatExchange({ question, id }) {
  const prompt = node("p", "chat-question", question);
  prompt.dir = "auto";
  const reply = node("article", "answer");
  const title = id ? topicValue(id, "name") : ui("noMatchTitle");
  const body = id ? topicValue(id, "text") : ui("noMatch");
  reply.append(node("h3", "", title), node("p", "", body));
  reply.append(...(id ? topics[id].links : [source.international]).map((link) => makeLink(link)));
  return [prompt, reply];
}

function askQuestion(question, id) {
  const log = $("chat-log");
  const exchange = { question, id };
  conversation.push(exchange);
  log.append(...chatExchange(exchange));
  if (conversation.length > 24) {
    conversation.shift();
    log.children[1].remove();
    log.children[1].remove();
  }
  log.scrollTop = log.scrollHeight;
  $("question").value = "";
}

function renderTopics() {
  $("suggestions").replaceChildren(...suggestionIds.map((id) => {
    const button = node("button", "chip", topicValue(id, "name"));
    button.type = "button";
    button.addEventListener("click", () => askQuestion(topicValue(id, "name"), id));
    return button;
  }));
  $("places-grid").replaceChildren(...placeIds.map((id) => {
    const topic = topics[id];
    const card = node("article", "place");
    const badge = node("span", "facility-icon");
    badge.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[topic.icon] + '</svg>';
    const title = node("h3", "", topicValue(id, "name"));
    const detail = node("p", "", topicValue(id, "location"));
    card.append(badge, title, detail, makeLink(topic.links[0], ui("campusCardLink")));
    return card;
  }));
}

function renderContacts() {
  const position = localeIndex();
  $("contacts").replaceChildren(...contacts.map((entry, index) => {
    const card = node("article", "contact");
    const [title, detail] = localizedContacts[language]?.[index] ?? [entry.name[position], entry.detail[position]];
    card.append(node("h3", "", title), node("p", "", detail), ...entry.links.map((link) => makeLink(link)));
    return card;
  }));
}

function renderUpdates() {
  const updates = [
    [topicValue("admission", "name"), topicValue("admission", "text"), source.admission, ui("admissionLink")],
    [ui("updateInternational"), ui("updateInternationalText"), source.international, ui("intlNoticesLink")],
    [ui("updateAcademic"), ui("updateAcademicText"), source.notices, ui("schoolNoticesLink")],
  ];
  $("update-cards").replaceChildren(...updates.map(([title, detail, link, label]) => {
    const card = node("article", "contact");
    card.append(node("h3", "", title), node("p", "", detail), makeLink(link, label));
    return card;
  }));
}

function render() {
  document.documentElement.lang = language;
  document.title = ui("brand");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = ui(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = ui(element.dataset.i18nAlt);
  });
  $("question").placeholder = ui("placeholder");
  $("navigation").setAttribute("aria-label", ui("menu"));
  $("suggestions").setAttribute("aria-label", ui("suggestions"));
  $("language").value = language;
  const log = $("chat-log");
  log.setAttribute("aria-label", ui("chatLabel"));
  log.replaceChildren(node("p", "chat-greeting", ui("welcome")), ...conversation.flatMap(chatExchange));
  log.scrollTop = log.scrollHeight;
  renderTopics();
  renderContacts();
  renderUpdates();
  issueLanguage();
}

$("question-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const question = $("question").value.trim();
  if (!question) {
    $("question").value = "";
    $("question").reportValidity();
    return;
  }
  askQuestion(question, findTopic(question));
});

$("language").addEventListener("change", (event) => {
  language = event.target.value;
  try {
    localStorage.setItem(storageKey, JSON.stringify({ language }));
  } catch {
    // The language still changes for the current page.
  }
  render();
});

render();
