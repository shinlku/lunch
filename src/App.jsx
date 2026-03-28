import React, { useState, useEffect } from 'react';

// 🔑 발급받으신 구글 맵 API 키를 여기에 넣으세요!
const GOOGLE_MAPS_API_KEY = "AIzaSyCOUWOovbsPUIU2-wu4o-MhjxL3LDKk6xw"; 

// --- 🚀 서울/경기 지역 데이터 완전판 (모든 구/시/군 포함) ---
const REGIONS = {
  "서울특별시": {
    "강남구": ["삼성동", "역삼동", "신사동", "압구정동", "청담동", "대치동", "논현동"],
    "강동구": ["천호동", "길동", "명일동", "둔촌동", "성내동"],
    "강북구": ["수유동", "미아동", "번동", "우이동"],
    "강서구": ["마곡동", "화곡동", "가양동", "방화동", "발산동"],
    "관악구": ["신림동", "봉천동", "남현동"],
    "광진구": ["건대입구(화양동)", "구의동", "자양동", "광장동", "중곡동"],
    "구로구": ["구로동", "신도림동", "가리봉동", "고척동", "개봉동"],
    "금천구": ["가산동", "독산동", "시흥동"],
    "노원구": ["상계동", "중계동", "하계동", "공릉동", "월계동"],
    "도봉구": ["쌍문동", "방학동", "창동", "도봉동"],
    "동대문구": ["제기동", "청량리동", "회기동", "이문동", "전농동"],
    "동작구": ["노량진동", "사당동", "상도동", "흑석동", "대방동"],
    "마포구": ["서교동(홍대)", "연남동", "망원동", "상암동", "공덕동"],
    "서대문구": ["신촌동", "연희동", "홍제동", "북아현동", "남가좌동"],
    "서초구": ["서초동", "반포동", "방배동", "양재동", "잠원동"],
    "성동구": ["성수동", "옥수동", "행당동", "금호동", "마장동"],
    "성북구": ["성북동", "돈암동", "안암동", "정릉동", "길음동"],
    "송파구": ["잠실동", "가락동", "방이동", "문정동", "송파동"],
    "양천구": ["목동", "신정동", "신월동"],
    "영등포구": ["여의도동", "영등포동", "문래동", "당산동", "신길동"],
    "용산구": ["이태원동", "한남동", "용산동", "보광동", "후암동"],
    "은평구": ["불광동", "갈현동", "연신내", "응암동", "진관동"],
    "종로구": ["혜화동", "명륜동", "가회동", "종로1가", "삼청동", "평창동"],
    "중구": ["명동", "을지로동", "신당동", "충무로", "남산동"],
    "중랑구": ["면목동", "상봉동", "망우동", "신내동"]
  },
  "경기도": {
    "수원시": ["인계동", "매탄동", "광교동", "정자동", "영통동", "행궁동"],
    "성남시": ["판교동", "정자동", "서현동", "야탑동", "모란(성남동)", "위례동"],
    "고양시": ["장항동(일산)", "백석동", "마두동", "화정동", "행신동", "식사동"],
    "용인시": ["보정동", "죽전동", "동백동", "기흥동", "수지(풍덕천동)"],
    "부천시": ["중동", "상동", "심곡동", "송내동", "역곡동"],
    "안산시": ["중앙동", "고잔동", "상록수(본오동)", "선부동", "초지동"],
    "안양시": ["범계동", "평촌동", "안양동", "비산동", "호계동"],
    "남양주시": ["다산동", "별내동", "호평동", "평내동", "진접읍"],
    "화성시": ["동탄동", "병점동", "향남읍", "봉담읍", "남양읍"],
    "평택시": ["비전동", "고덕동", "송탄(지산동)", "안중읍", "팽성읍"],
    "의정부시": ["의정부동", "호원동", "신곡동", "민락동", "금오동"],
    "시흥시": ["정왕동", "배곧동", "은계동", "능곡동", "신천동"],
    "파주시": ["운정동", "금촌동", "문산읍", "교하동", "야당동"],
    "광명시": ["철산동", "하안동", "광명동", "소하동", "일직동"],
    "김포시": ["구래동", "장기동", "풍무동", "사우동", "운양동"],
    "군포시": ["산본동", "금정동", "당동", "당정동", "부곡동"],
    "광주시": ["경안동", "태전동", "오포동", "초월읍", "곤지암읍"],
    "이천시": ["창전동", "부발읍", "마장면", "증포동", "백사면"],
    "양주시": ["옥정동", "고읍동", "덕정동", "백석읍", "광적면"],
    "오산시": ["원동", "수청동", "세교동", "궐동", "운암(부산동)"],
    "구리시": ["인창동", "수택동", "교문동", "갈매동", "토평동"],
    "안성시": ["공도읍", "대덕면", "석정동", "당왕동", "일죽면"],
    "포천시": ["소흘읍", "신읍동", "일동면", "이동면", "가산면"],
    "의왕시": ["내손동", "포일동", "오전동", "고천동", "삼동"],
    "하남시": ["미사동", "신장동", "덕풍동", "풍산동", "초이동"],
    "여주시": ["홍문동", "가남읍", "세종대왕면", "점동면", "금사면"],
    "양평군": ["양평읍", "용문면", "양서면", "옥천면", "서종면"],
    "동두천시": ["지행동", "송내동", "생연동", "보산동", "소요동"],
    "과천시": ["중앙동", "별양동", "부림동", "갈현동", "문원동"],
    "가평군": ["가평읍", "청평면", "설악면", "조종면", "북면"],
    "연천군": ["전곡읍", "연천읍", "군남면", "청산면", "백학면"]
  }
};

const MENU_TYPES = {
  "한식": ["김치찜", "보리밥", "국밥", "삼겹살", "된장찌개", "백반"],
  "중식": ["짬뽕", "짜장면", "마라탕", "탕수육", "양꼬치"],
  "양식": ["파스타", "스테이크", "화덕피자", "리조또", "브런치"],
  "패스트푸드": ["수제버거", "치킨", "샌드위치", "타코", "핫도그"],
  "간식": ["도넛", "크로플", "베이커리", "마카롱", "빙수"]
};

export default function App() {
  const [category, setCategory] = useState("한식");
  const [location, setLocation] = useState({ city: "서울특별시", district: "강남구", dong: "삼성동" });
  const [restaurants, setRestaurants] = useState([]);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userComments, setUserComments] = useState({});
  
  const [rankings, setRankings] = useState([
    { name: "원조 삼성동 김치찜", count: 42 },
    { name: "대박 파스타", count: 38 },
    { name: "진짜 짬뽕 본점", count: 25 }
  ]);

  const [siteReviews, setSiteReviews] = useState([
    { nickname: "점심요정", message: "매일 점심 뭐 먹을지 고민이었는데 최고예요! 🔥" },
    { nickname: "프로혼밥러", message: "랜덤 추천 기능이랑 실시간 랭킹 진짜 꿀잼ㅋㅋㅋ" }
  ]);
  const [reviewInput, setReviewInput] = useState({ nickname: "", message: "" });

  useEffect(() => {
    if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY === "여기에_본인의_API_키를_넣어주세요") return;
    const existingScript = document.getElementById('google-maps-script');
    if (!existingScript) {
      const script = document.createElement('script');
      script.id = 'google-maps-script';
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`;
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  useEffect(() => {
    setIsLoading(true);

    function loadFallbackData() {
      let pool = [];
      if (category === "랜덤") {
        Object.values(MENU_TYPES).forEach(arr => pool.push(...arr));
      } else {
        pool = MENU_TYPES[category] || MENU_TYPES["한식"];
      }

      const generatedData = Array.from({ length: 3 }).map((_, i) => {
        const randomMenu = pool[Math.floor(Math.random() * pool.length)];
        return {
          id: `fallback-${category}-${i}`,
          name: i === 0 ? `원조 ${location.dong} ${randomMenu}` : `대박 ${randomMenu} ${location.dong}`,
          img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400",
          address: `${location.city} ${location.district} ${location.dong} 인근`,
          good: ["API가 연결되면", "실제 구글 평점이 뜹니다"],
          bad: ["현재는 가상 데이터 모드"],
          coupon: i === 0 ? "가상 10% 쿠폰" : null
        };
      });
      setRestaurants(generatedData);
      setIsLoading(false);
    }

    if (category === "랜덤") {
      setTimeout(loadFallbackData, 600);
      return;
    }

    const searchQuery = `${location.city} ${location.district} ${location.dong} ${category} 맛집`;

    if (GOOGLE_MAPS_API_KEY && GOOGLE_MAPS_API_KEY !== "여기에_본인의_API_키를_넣어주세요" && window.google) {
      const dummyDiv = document.createElement('div');
      const service = new window.google.maps.places.PlacesService(dummyDiv);

      service.textSearch({ query: searchQuery }, (results, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK && results) {
          const fetchedData = results.slice(0, 3).map((place, i) => {
            const photoUrl = place.photos && place.photos.length > 0 
              ? place.photos[0].getUrl({ maxWidth: 400 }) 
              : "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400";
            return {
              id: place.place_id,
              name: place.name,
              img: photoUrl,
              address: place.formatted_address.replace("대한민국 ", ""),
              good: [`구글 평점: ⭐ ${place.rating || "N/A"}`, `리뷰 수: ${place.user_ratings_total || 0}개`],
              bad: ["AI 분석 대기중"],
              coupon: i === 0 ? "스페셜 쿠폰 🎁" : null
            };
          });
          setRestaurants(fetchedData);
          setIsLoading(false);
        } else {
          loadFallbackData();
        }
      });
    } else {
      setTimeout(loadFallbackData, 600);
    }
  }, [category, location]);

  const handleSelectRestaurant = (shop) => {
    alert(`'${shop.name}'을(를) 오늘의 점심으로 픽 하셨습니다! 😋`);
    setRankings(prev => {
      const existingItem = prev.find(item => item.name === shop.name);
      let newRankings;
      if (existingItem) {
        newRankings = prev.map(item => item.name === shop.name ? { ...item, count: item.count + 1 } : item);
      } else {
        newRankings = [...prev, { name: shop.name, count: 1 }];
      }
      return newRankings.sort((a, b) => b.count - a.count);
    });
  };

  const addComment = (id, text) => {
    if (!text.trim()) return;
    setUserComments(prev => ({ ...prev, [id]: [...(prev[id] || []), text] }));
  };

  const handleAddSiteReview = () => {
    if (!reviewInput.nickname.trim() || !reviewInput.message.trim()) {
      alert("닉네임과 메세지를 모두 입력해주세요.");
      return;
    }
    setSiteReviews([{ nickname: reviewInput.nickname, message: reviewInput.message }, ...siteReviews]);
    setReviewInput({ nickname: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 md:p-8 relative">
      <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet" />

      {/* 팝업 모달: 지역 선택 */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] backdrop-blur-sm p-4">
          <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl border border-blue-500/50 w-full max-w-sm">
            <h3 className="text-xl font-black text-white mb-6 text-center">📍 지역 설정 (서울/경기)</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-2 block">시/도</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-blue-500" 
                  value={location.city} 
                  onChange={(e) => setLocation({city: e.target.value, district: Object.keys(REGIONS[e.target.value])[0], dong: REGIONS[e.target.value][Object.keys(REGIONS[e.target.value])[0]][0]})}>
                  {Object.keys(REGIONS).map(city => <option key={city} value={city}>{city}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-2 block">구/군/시</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-blue-500" 
                  value={location.district} 
                  onChange={(e) => setLocation({...location, district: e.target.value, dong: REGIONS[location.city][e.target.value][0]})}>
                  {Object.keys(REGIONS[location.city]).map(dist => <option key={dist} value={dist}>{dist}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-2 block">동/읍/면</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-blue-500" 
                  value={location.dong} 
                  onChange={(e) => setLocation({...location, dong: e.target.value})}>
                  {REGIONS[location.city][location.district].map(dong => <option key={dong} value={dong}>{dong}</option>)}
                </select>
              </div>
            </div>
            <button 
              onClick={() => setIsLocationModalOpen(false)}
              className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl transition-colors">
              완료 및 맛집 검색
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto flex flex-col xl:flex-row gap-8 items-start">
        
        {/* 왼쪽: 메인 영역 */}
        <div className="flex-1 w-full min-w-0">
          <header className="mb-6 border-b border-blue-500 pb-6">
            <h1 className="text-5xl md:text-6xl font-black text-white mb-2 tracking-tighter italic">LUNCH VIBE</h1>
            
            <button 
              onClick={() => setIsLocationModalOpen(true)}
              className="mt-4 flex items-center gap-3 bg-slate-800 hover:bg-slate-700 px-5 py-3 rounded-2xl border border-blue-500/30 transition-all shadow-xl"
            >
              <span className="text-2xl animate-bounce">📍</span>
              <div className="text-left">
                <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">검색 위치 변경</p>
                <p className="font-bold text-white text-base md:text-lg">{location.city} {location.district} {location.dong}</p>
              </div>
            </button>
          </header>

          <nav className="flex gap-2 mb-8 overflow-x-auto pb-4 custom-scrollbar whitespace-nowrap">
            {['랜덤', '한식', '중식', '패스트푸드', '양식', '간식'].map((item) => (
              <button key={item} onClick={() => setCategory(item)}
                className={`px-6 py-3 rounded-xl font-bold transition-all flex-shrink-0 ${category === item ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
                {item === '랜덤' ? '🎲 랜덤' : item}
              </button>
            ))}
          </nav>

          <div className="space-y-6">
            {isLoading ? (
              <div className="flex flex-col justify-center items-center py-20 gap-4">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
                <p className="text-slate-400 text-sm font-bold animate-pulse">{location.dong} 주변 맛집 스캔 중...</p>
              </div>
            ) : restaurants.map((shop) => (
              <div key={shop.id} className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700/50">
                
                <div className="flex flex-col md:flex-row gap-6">
                  
                  {/* 사진 영역 */}
                  <div className="w-full md:w-48 h-48 flex-shrink-0 rounded-xl overflow-hidden bg-slate-900 border border-slate-700 relative">
                    <img src={shop.img} alt="음식" className="w-full h-full object-cover" />
                  </div>

                  {/* 텍스트 영역 */}
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <div className="mb-4">
                      <h2 className="text-2xl md:text-3xl font-black text-white mb-1 truncate">{shop.name}</h2>
                      <p className="text-sm text-slate-400 truncate">📍 {shop.address}</p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex-1 bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
                        <p className="text-[10px] text-green-400 font-bold mb-1 uppercase tracking-wider">✅ Good</p>
                        {shop.good.map((v, i) => <p key={i} className="text-xs text-slate-300 truncate">• {v}</p>)}
                      </div>
                      <div className="flex-1 bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
                        <p className="text-[10px] text-red-400 font-bold mb-1 uppercase tracking-wider">⚠️ Warning</p>
                        {shop.bad.map((v, i) => <p key={i} className="text-xs text-slate-300 truncate">• {v}</p>)}
                      </div>
                    </div>
                  </div>

                  {/* 선택 버튼 영역 */}
                  <div className="w-full md:w-32 flex-shrink-0 flex flex-col justify-center gap-3 md:border-l border-slate-700 pl-0 md:pl-6 pt-4 md:pt-0">
                    <button 
                      onClick={() => handleSelectRestaurant(shop)} 
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 md:py-6 rounded-xl font-black transition-all active:scale-95 shadow-[0_0_15px_rgba(37,99,235,0.4)] text-lg"
                    >
                      선택!
                    </button>
                    {shop.coupon && <p className="text-[10px] text-blue-400 font-bold text-center underline cursor-pointer">{shop.coupon}</p>}
                  </div>

                </div>

                {/* 식당 한 줄 평 */}
                <div className="mt-5 pt-4 border-t border-slate-700/50">
                  <div className="flex gap-2">
                    <input id={`in-${shop.id}`} type="text" placeholder="이 식당 어때요?" className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-xs text-white outline-none focus:border-blue-500" />
                    <button onClick={() => { const inp = document.getElementById(`in-${shop.id}`); addComment(shop.id, inp.value); inp.value = ''; }} className="bg-slate-700 hover:bg-blue-600 px-4 py-3 rounded-lg text-xs font-bold text-white transition-all">등록</button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* 맨 하단: 사이트 방명록 */}
          <div className="mt-12 bg-slate-900 rounded-3xl p-6 md:p-10 border border-slate-800 shadow-xl">
            <h2 className="text-2xl font-black text-white mb-2">📝 LUNCH VIBE 방명록</h2>
            <p className="text-xs text-slate-400 mb-6">사용 후기나 추가됐으면 하는 기능을 자유롭게 남겨주세요!</p>
            
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <input type="text" placeholder="닉네임" className="w-full sm:w-1/4 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-blue-500" value={reviewInput.nickname} onChange={(e) => setReviewInput({...reviewInput, nickname: e.target.value})} />
              <input type="text" placeholder="메세지를 입력해주세요..." className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-blue-500" value={reviewInput.message} onChange={(e) => setReviewInput({...reviewInput, message: e.target.value})} onKeyDown={(e) => e.key === 'Enter' && handleAddSiteReview()} />
              <button onClick={handleAddSiteReview} className="bg-white text-slate-900 font-black px-6 py-3 rounded-xl transition-colors hover:bg-slate-200 whitespace-nowrap">남기기</button>
            </div>
            
            <div className="space-y-3 max-h-60 overflow-y-auto custom-scrollbar pr-2">
              {siteReviews.map((review, i) => (
                <div key={i} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/30 flex flex-col gap-1">
                  <span className="font-bold text-blue-400 text-xs">{review.nickname}</span>
                  <span className="text-sm text-slate-200">{review.message}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 오른쪽: 라이브 픽 (실시간 랭킹) */}
        <aside className="w-full xl:w-80 flex-shrink-0 mt-8 xl:mt-0">
          <div className="bg-slate-800 rounded-3xl p-6 md:p-8 sticky top-8 border border-slate-700 shadow-2xl">
            <div className="text-center mb-8 border-b border-slate-700 pb-6">
              <h3 className="text-2xl font-black text-white mb-1 tracking-widest">LIVE PICK</h3>
              <p className="text-xs font-bold text-blue-400">가장 많이 선택된 점심 메뉴</p>
            </div>
            
            <div className="space-y-8">
              {rankings.slice(0, 3).map((rank, i) => (
                <div key={i} className="relative">
                  <div className="flex justify-between items-end mb-2">
                    <p className="font-bold text-slate-100 truncate pr-4 text-sm md:text-base">
                      <span className="text-blue-500 font-black text-xl mr-2 italic">{i+1}</span>
                      {rank.name}
                    </p>
                    <p className="text-xs font-black text-blue-400 whitespace-nowrap">{rank.count} PICK</p>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 transition-all duration-1000 ease-out" style={{ width: `${(rank.count / rankings[0].count) * 100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}