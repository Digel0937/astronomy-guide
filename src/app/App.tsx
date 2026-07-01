import { useState, useMemo } from "react";
import { Star, Globe, Moon, Sun, Telescope, ChevronRight, Zap, Calendar, ChevronDown } from "lucide-react";

type Tab = "home" | "constellations" | "stars" | "planets" | "lunar" | "solar";

// ─── Data ─────────────────────────────────────────────────────────────────────

const CONSTELLATIONS = [
  { name: "오리온자리", latin: "Orion", season: "겨울", stars: 7, hemisphere: "전 세계", brightness: "0.45", myth: "그리스 신화의 위대한 사냥꾼. 세 개의 별이 이루는 허리띠와 밝은 별 리겔·베텔게우스가 특징이다." },
  { name: "큰곰자리", latin: "Ursa Major", season: "봄", stars: 125, hemisphere: "북반구", brightness: "1.79", myth: "제우스가 곰으로 변신시킨 칼리스토. 북두칠성을 포함하며 북극성을 찾는 길잡이 역할을 한다." },
  { name: "카시오페이아자리", latin: "Cassiopeia", season: "가을", stars: 90, hemisphere: "북반구", brightness: "2.23", myth: "에티오피아의 허영심 많은 여왕. W자 형태로 일 년 내내 북반구에서 관측 가능하다." },
  { name: "사자자리", latin: "Leo", season: "봄", stars: 52, hemisphere: "전 세계", brightness: "1.36", myth: "헤라클레스가 퇴치한 네메아의 사자. 물음표 모양의 사이클이 특징적인 황도 12궁." },
  { name: "전갈자리", latin: "Scorpius", season: "여름", stars: 47, hemisphere: "남반구 유리", brightness: "0.96", myth: "아르테미스가 보낸 전갈. 붉은 거성 안타레스를 심장으로 가진 여름의 대표 별자리." },
  { name: "처녀자리", latin: "Virgo", season: "봄", stars: 169, hemisphere: "전 세계", brightness: "1.04", myth: "데메테르 혹은 정의의 여신 아스트라이아. 밝은 별 스피카를 지닌 황도 12궁." },
  { name: "쌍둥이자리", latin: "Gemini", season: "겨울", stars: 70, hemisphere: "전 세계", brightness: "1.14", myth: "카스토르와 폴룩스 형제. 두 개의 밝은 별이 나란히 서 있는 황도 12궁." },
  { name: "황소자리", latin: "Taurus", season: "겨울", stars: 98, hemisphere: "전 세계", brightness: "0.85", myth: "제우스가 변신한 황소. 붉은 거성 알데바란과 플레이아데스 성단이 함께한다." },
  { name: "물고기자리", latin: "Pisces", season: "가을", stars: 50, hemisphere: "전 세계", brightness: "3.62", myth: "아프로디테와 에로스가 변신한 두 마리 물고기. 황도 12궁의 마지막 별자리." },
];

const CONSTELLATION_MAPS: Record<string, { stars: [number, number, number][]; lines: [number, number][] }> = {
  "오리온자리": { stars: [[25,18,3],[75,16,2.5],[38,46,2],[50,48,2.5],[62,46,2],[28,78,2.5],[72,80,3.5]], lines: [[0,1],[0,2],[1,4],[2,3],[3,4],[0,5],[1,6]] },
  "큰곰자리": { stars: [[58,22,2.5],[48,34,2],[38,52,2],[53,48,2.5],[68,52,2],[80,47,2],[88,37,2]], lines: [[0,1],[1,2],[2,3],[0,3],[3,4],[4,5],[5,6]] },
  "카시오페이아자리": { stars: [[10,52,2],[28,18,2.5],[50,38,3],[72,14,2.5],[90,48,2]], lines: [[0,1],[1,2],[2,3],[3,4]] },
  "사자자리": { stars: [[18,68,3],[28,48,2],[38,28,2],[52,20,2],[62,32,2],[52,50,2],[82,52,2.5]], lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,1],[5,6]] },
  "전갈자리": { stars: [[40,10,3],[30,22,2],[20,35,2],[18,50,2.5],[22,64,2],[30,74,2],[38,82,2],[50,85,2.5],[62,82,2],[70,74,2],[78,80,2]], lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10]] },
  "처녀자리": { stars: [[30,18,2],[22,35,2],[35,48,2.5],[50,60,3],[62,48,2],[72,35,2],[60,20,2]], lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[2,6]] },
  "쌍둥이자리": { stars: [[25,15,2.5],[75,12,2.5],[20,35,2],[70,32,2],[18,55,2],[72,52,2],[22,75,2],[75,72,2]], lines: [[0,2],[2,4],[4,6],[1,3],[3,5],[5,7],[0,1],[4,5]] },
  "황소자리": { stars: [[50,50,3],[35,38,2],[25,28,2],[15,20,2],[20,42,2],[65,32,2.5],[80,22,2]], lines: [[0,1],[1,2],[2,3],[1,4],[0,5],[5,6]] },
  "물고기자리": { stars: [[20,30,2],[35,20,2],[50,25,2],[40,40,2],[55,48,2],[70,40,2],[80,30,2],[78,50,2]], lines: [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[3,4]] },
};

const STARS_DATA = [
  { name: "시리우스", latin: "Sirius", constellation: "큰개자리", distance: "8.6광년", magnitude: -1.46, type: "A형 주계열성", temp: "9,940 K", color: "#B3D9FF", mass: "태양의 2.1배" },
  { name: "카노푸스", latin: "Canopus", constellation: "용골자리", distance: "310광년", magnitude: -0.74, type: "F형 초거성", temp: "7,350 K", color: "#FFFBCC", mass: "태양의 8배" },
  { name: "알파 켄타우리", latin: "Alpha Centauri", constellation: "켄타우루스자리", distance: "4.37광년", magnitude: -0.27, type: "G형 주계열성", temp: "5,790 K", color: "#FFEDCC", mass: "태양의 1.1배" },
  { name: "아르크투루스", latin: "Arcturus", constellation: "목동자리", distance: "36.7광년", magnitude: -0.04, type: "K형 거성", temp: "4,286 K", color: "#FFCC88", mass: "태양의 1.1배" },
  { name: "베가", latin: "Vega", constellation: "거문고자리", distance: "25광년", magnitude: 0.03, type: "A형 주계열성", temp: "9,602 K", color: "#CCE5FF", mass: "태양의 2.1배" },
  { name: "리겔", latin: "Rigel", constellation: "오리온자리", distance: "860광년", magnitude: 0.12, type: "B형 초거성", temp: "12,100 K", color: "#DDEEFF", mass: "태양의 21배" },
  { name: "프로키온", latin: "Procyon", constellation: "작은개자리", distance: "11.46광년", magnitude: 0.34, type: "F형 주계열성", temp: "6,530 K", color: "#FFFADD", mass: "태양의 1.5배" },
  { name: "베텔게우스", latin: "Betelgeuse", constellation: "오리온자리", distance: "700광년", magnitude: 0.42, type: "M형 초거성", temp: "3,500 K", color: "#FF8844", mass: "태양의 20배" },
];

const PLANETS_DATA = [
  { name: "수성", latin: "Mercury", symbol: "☿", diameterKm: 4879, distanceAU: 0.39, moons: 0, dayLength: "59일", yearLength: "88일", color: "#9B9B9B", ringColor: null as string | null, sizePx: 18, desc: "태양에서 가장 가까운 행성. 대기가 거의 없어 표면 온도가 -173°C에서 427°C까지 극단적으로 변한다." },
  { name: "금성", latin: "Venus", symbol: "♀", diameterKm: 12104, distanceAU: 0.72, moons: 0, dayLength: "243일", yearLength: "225일", color: "#E8C070", ringColor: null as string | null, sizePx: 26, desc: "두꺼운 이산화탄소 대기로 인해 태양계에서 가장 뜨거운 행성. 표면 온도 약 465°C." },
  { name: "지구", latin: "Earth", symbol: "♁", diameterKm: 12756, distanceAU: 1.00, moons: 1, dayLength: "24시간", yearLength: "365.25일", color: "#4488FF", ringColor: null as string | null, sizePx: 28, desc: "생명체가 사는 유일한 행성. 표면의 71%가 바다로 덮여 있으며 하나의 거대한 위성을 가진다." },
  { name: "화성", latin: "Mars", symbol: "♂", diameterKm: 6792, distanceAU: 1.52, moons: 2, dayLength: "24.6시간", yearLength: "687일", color: "#CC4422", ringColor: null as string | null, sizePx: 20, desc: "붉은 행성. 태양계 최대 화산 올림푸스 몬스(22km)와 최대 협곡 마리네리스 협곡이 있다." },
  { name: "목성", latin: "Jupiter", symbol: "♃", diameterKm: 142984, distanceAU: 5.20, moons: 95, dayLength: "9.9시간", yearLength: "11.9년", color: "#C88844", ringColor: null as string | null, sizePx: 52, desc: "태양계 최대 행성. 300년 이상 지속되는 거대 폭풍 대적점이 특징이다." },
  { name: "토성", latin: "Saturn", symbol: "♄", diameterKm: 120536, distanceAU: 9.58, moons: 146, dayLength: "10.7시간", yearLength: "29.5년", color: "#D4AA66", ringColor: "#B8943A", sizePx: 46, desc: "얼음과 암석으로 이루어진 아름다운 고리를 가진 행성. 밀도가 물보다 낮아 물에 뜰 수 있다." },
  { name: "천왕성", latin: "Uranus", symbol: "♅", diameterKm: 51118, distanceAU: 19.2, moons: 28, dayLength: "17.2시간", yearLength: "84년", color: "#88DDEE", ringColor: null as string | null, sizePx: 36, desc: "옆으로 기울어진 채 공전하는 얼음 거인. 메탄 대기가 특유의 청록색을 만들어낸다." },
  { name: "해왕성", latin: "Neptune", symbol: "♆", diameterKm: 49528, distanceAU: 30.1, moons: 16, dayLength: "16.1시간", yearLength: "165년", color: "#4466CC", ringColor: null as string | null, sizePx: 34, desc: "태양계 최외각 행성. 초속 600m에 달하는 강풍이 부는 얼음 거인." },
];

const LUNAR_ECLIPSES = [
  { date: "2025년 3월 14일", type: "개기월식", duration: "65분", visibility: "아시아, 호주, 태평양", magnitude: 1.178, korean: true },
  { date: "2025년 9월 7일", type: "개기월식", duration: "82분", visibility: "유럽, 아프리카, 아시아", magnitude: 1.361, korean: true },
  { date: "2026년 3월 3일", type: "개기월식", duration: "58분", visibility: "아시아, 호주", magnitude: 1.068, korean: true },
  { date: "2026년 8월 28일", type: "부분월식", duration: "—", visibility: "아메리카, 유럽, 아프리카", magnitude: 0.934, korean: false },
  { date: "2028년 1월 12일", type: "개기월식", duration: "72분", visibility: "아시아, 유럽, 아프리카", magnitude: 1.254, korean: true },
  { date: "2028년 7월 6일", type: "개기월식", duration: "100분", visibility: "아시아, 호주, 태평양", magnitude: 1.497, korean: true },
];

const SOLAR_ECLIPSES = [
  { date: "2026년 8월 12일", type: "개기일식", duration: "2분 18초", path: "그린란드 → 이베리아 반도 → 북아프리카", magnitude: 1.039 },
  { date: "2027년 2월 6일", type: "금환일식", duration: "7분 51초", path: "칠레 → 아르헨티나 → 대서양", magnitude: 0.928 },
  { date: "2027년 8월 2일", type: "개기일식", duration: "6분 23초", path: "모로코 → 이집트 → 사우디아라비아", magnitude: 1.079 },
  { date: "2028년 1월 26일", type: "금환일식", duration: "10분 27초", path: "에콰도르 → 페루 → 브라질", magnitude: 0.921 },
  { date: "2028년 7월 22일", type: "개기일식", duration: "5분 10초", path: "호주 → 뉴질랜드 → 태평양", magnitude: 1.056 },
  { date: "2030년 6월 1일", type: "금환일식", duration: "5분 21초", path: "북아프리카 → 중동 → 중앙아시아", magnitude: 0.944 },
];

// ─── Shared helpers ───────────────────────────────────────────────────────────

const SEASON_COLORS: Record<string, string> = {
  겨울: "bg-blue-900/40 text-blue-300",
  봄: "bg-emerald-900/40 text-emerald-300",
  여름: "bg-orange-900/40 text-orange-300",
  가을: "bg-purple-900/40 text-purple-300",
};

function StarField() {
  const stars = useMemo(() =>
    Array.from({ length: 220 }, (_, i) => ({
      id: i,
      x: Math.abs(Math.sin(i * 7.3 + 1.2)) * 100,
      y: Math.abs(Math.cos(i * 13.7 + 2.4)) * 100,
      r: Math.abs(Math.sin(i * 3.7 + 0.5)) * 1.3 + 0.2,
      opacity: Math.abs(Math.sin(i * 5.1 + 1.8)) * 0.5 + 0.1,
    }))
  , []);
  return (
    <svg className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
      {stars.map(s => (
        <circle key={s.id} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="white" opacity={s.opacity} />
      ))}
    </svg>
  );
}

function ConstellationSVG({ name }: { name: string }) {
  const map = CONSTELLATION_MAPS[name];
  if (!map) return null;
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {map.lines.map(([a, b], i) => (
        <line key={i} x1={map.stars[a][0]} y1={map.stars[a][1]} x2={map.stars[b][0]} y2={map.stars[b][1]} stroke="rgba(100,160,255,0.35)" strokeWidth="0.8" />
      ))}
      {map.stars.map(([x, y, size], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={size * 2.5} fill="white" opacity={0.07} />
          <circle cx={x} cy={y} r={size} fill="white" opacity={0.9} />
        </g>
      ))}
    </svg>
  );
}

// ─── Screen components ────────────────────────────────────────────────────────

function HomeScreen({ setTab }: { setTab: (t: Tab) => void }) {
  return (
    <div className="px-4 pt-2 pb-2">
      {/* Hero */}
      <div className="rounded-2xl overflow-hidden mb-4 relative" style={{ background: "linear-gradient(135deg, oklch(0.14 0.06 265), oklch(0.10 0.04 285))", border: "1px solid oklch(0.35 0.07 265 / 0.3)" }}>
        <div className="px-5 py-7">
          <p className="text-xs tracking-[0.25em] text-muted-foreground font-mono uppercase mb-3">Astronomy Guide</p>
          <h1 className="text-4xl font-bold leading-tight mb-3" style={{ fontFamily: "'Noto Serif KR', serif" }}>
            우주를<br /><span className="text-primary">탐험하다</span>
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            별자리, 항성, 행성, 그리고 월식과 일식까지.
          </p>
        </div>
        {/* decorative stars */}
        <svg className="absolute top-0 right-0 w-32 h-32 opacity-30 pointer-events-none" viewBox="0 0 100 100">
          {[[80,15,1.5],[65,30,1],[90,40,1.2],[75,55,0.8],[55,18,0.9]].map(([x,y,r],i)=>(
            <circle key={i} cx={x} cy={y} r={r} fill="white" opacity={0.8}/>
          ))}
        </svg>
      </div>

      {/* Quick nav grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {[
          { tab: "constellations" as Tab, icon: <Star size={20} />, label: "별자리", sub: "88개 공식 별자리", color: "oklch(0.62 0.18 265)" },
          { tab: "stars" as Tab, icon: <Zap size={20} />, label: "항성", sub: "밝기 순 8개 항성", color: "oklch(0.82 0.14 85)" },
          { tab: "planets" as Tab, icon: <Globe size={20} />, label: "행성", sub: "태양계 8행성", color: "oklch(0.70 0.16 160)" },
          { tab: "lunar" as Tab, icon: <Moon size={20} />, label: "월식·일식", sub: "2025–2030 일정", color: "oklch(0.75 0.10 300)" },
        ].map(item => (
          <button
            key={item.tab}
            onClick={() => setTab(item.tab)}
            className="bg-card border border-border rounded-2xl p-4 text-left active:scale-95 transition-transform"
          >
            <div className="mb-3" style={{ color: item.color }}>{item.icon}</div>
            <div className="font-bold text-base">{item.label}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{item.sub}</div>
          </button>
        ))}
      </div>

      {/* Next eclipses */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-mono tracking-widest uppercase px-1 mb-3">다가오는 이벤트</p>
        <button
          onClick={() => setTab("lunar")}
          className="w-full bg-card border border-border rounded-2xl p-4 text-left active:scale-95 transition-transform"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                <Moon size={16} className="text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">다음 개기월식</div>
                <div className="font-bold font-mono text-sm">2025년 3월 14일</div>
              </div>
            </div>
            <ChevronRight size={16} className="text-muted-foreground" />
          </div>
        </button>
        <button
          onClick={() => setTab("solar")}
          className="w-full bg-card border border-border rounded-2xl p-4 text-left active:scale-95 transition-transform"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
                <Sun size={16} className="text-accent" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">다음 개기일식</div>
                <div className="font-bold font-mono text-sm">2026년 8월 12일</div>
              </div>
            </div>
            <ChevronRight size={16} className="text-muted-foreground" />
          </div>
        </button>
      </div>
    </div>
  );
}

function ConstellationsScreen() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedData = selected ? CONSTELLATIONS.find(c => c.name === selected) : null;

  return (
    <div className="px-4 pt-2 pb-2">
      <div className="grid grid-cols-3 gap-2.5">
        {CONSTELLATIONS.map(c => (
          <button
            key={c.name}
            onClick={() => setSelected(selected === c.name ? null : c.name)}
            className={`bg-card border rounded-xl p-3 text-left active:scale-95 transition-all ${
              selected === c.name ? "border-primary/70" : "border-border"
            }`}
          >
            <div className="aspect-square w-full mb-2 opacity-75">
              <ConstellationSVG name={c.name} />
            </div>
            <div className="font-semibold text-xs leading-tight">{c.name}</div>
            <div className="mt-1.5">
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${SEASON_COLORS[c.season]}`}>
                {c.season}
              </span>
            </div>
          </button>
        ))}
      </div>

      {selectedData && (
        <div className="mt-4 bg-card border border-primary/30 rounded-2xl p-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-lg font-bold" style={{ fontFamily: "'Noto Serif KR', serif" }}>{selectedData.name}</h3>
              <p className="text-xs text-muted-foreground">{selectedData.latin}</p>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${SEASON_COLORS[selectedData.season]}`}>
              {selectedData.season}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[
              { label: "별 수", value: `${selectedData.stars}개` },
              { label: "반구", value: selectedData.hemisphere },
              { label: "등급", value: selectedData.brightness },
            ].map(item => (
              <div key={item.label} className="bg-secondary/60 rounded-lg p-2.5 text-center">
                <div className="text-[10px] text-muted-foreground">{item.label}</div>
                <div className="font-mono font-bold text-xs mt-0.5">{item.value}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{selectedData.myth}</p>
        </div>
      )}
    </div>
  );
}

function StarsScreen() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="px-4 pt-2 pb-2 space-y-2">
      {STARS_DATA.map((star, i) => (
        <button
          key={star.name}
          onClick={() => setSelected(selected === star.name ? null : star.name)}
          className={`w-full bg-card border rounded-xl p-4 text-left active:scale-[0.99] transition-all ${
            selected === star.name ? "border-primary/50" : "border-border"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 flex-shrink-0">
              <div
                className="w-full h-full rounded-full"
                style={{
                  background: `radial-gradient(circle at 38% 35%, ${star.color}, ${star.color}55)`,
                  boxShadow: `0 0 14px ${star.color}44`,
                }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold" style={{ color: "rgba(0,0,0,0.5)" }}>{i + 1}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-sm">{star.name}</div>
              <div className="text-xs text-muted-foreground truncate">{star.constellation} · {star.type}</div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="font-mono font-bold text-sm">{star.magnitude >= 0 ? "+" : ""}{star.magnitude}</div>
              <div className="text-[10px] text-muted-foreground">등급</div>
            </div>
          </div>

          {selected === star.name && (
            <div className="mt-3 pt-3 border-t border-border grid grid-cols-3 gap-2">
              {[
                { label: "거리", value: star.distance },
                { label: "온도", value: star.temp },
                { label: "질량", value: star.mass },
              ].map(item => (
                <div key={item.label} className="bg-secondary/50 rounded-lg p-2">
                  <div className="text-[10px] text-muted-foreground">{item.label}</div>
                  <div className="font-mono font-bold text-xs mt-0.5">{item.value}</div>
                </div>
              ))}
            </div>
          )}
        </button>
      ))}

      <div className="bg-card border border-border rounded-xl p-4 mt-2">
        <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-3">색깔과 온도</p>
        <div className="flex flex-wrap gap-2">
          {[
            { label: "O형", color: "#AACCFF" }, { label: "B형", color: "#DDEEFF" },
            { label: "A형", color: "#EEEEFF" }, { label: "F형", color: "#FFFADD" },
            { label: "G형", color: "#FFEDCC" }, { label: "K형", color: "#FFCC88" },
            { label: "M형", color: "#FF8844" },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color, boxShadow: `0 0 5px ${item.color}99` }} />
              <span className="text-[10px] text-muted-foreground font-mono">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlanetsScreen() {
  const [selected, setSelected] = useState<string | null>(PLANETS_DATA[2].name);
  const planet = PLANETS_DATA.find(p => p.name === selected)!;

  return (
    <div className="px-4 pt-2 pb-2">
      {/* Planet picker strip */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-3 mb-4">
        {PLANETS_DATA.map(p => (
          <button
            key={p.name}
            onClick={() => setSelected(p.name)}
            className={`flex-shrink-0 flex flex-col items-center gap-2 px-3 py-3 rounded-2xl border transition-all active:scale-95 min-w-[64px] ${
              selected === p.name ? "bg-card" : "border-border bg-card/40"
            }`}
            style={{ borderColor: selected === p.name ? `${p.color}aa` : undefined }}
          >
            <div className="relative flex items-center justify-center" style={{ width: p.sizePx + 12, height: p.sizePx + 12 }}>
              <div
                className="rounded-full"
                style={{
                  width: p.sizePx,
                  height: p.sizePx,
                  background: `radial-gradient(circle at 35% 32%, ${p.color}FF, ${p.color}66)`,
                  boxShadow: `0 0 12px ${p.color}44`,
                }}
              />
              {p.ringColor && (
                <div
                  className="absolute border rounded-full pointer-events-none"
                  style={{ width: p.sizePx * 1.8, height: p.sizePx * 0.35, borderColor: p.ringColor, borderWidth: 1.5, opacity: 0.65 }}
                />
              )}
            </div>
            <span className="text-[11px] font-semibold whitespace-nowrap">{p.name}</span>
          </button>
        ))}
      </div>

      {/* Detail card */}
      {planet && (
        <div className="bg-card border rounded-2xl p-4 mb-4" style={{ borderColor: `${planet.color}44` }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex-shrink-0">
              <div className="rounded-full" style={{ width: 60, height: 60, background: `radial-gradient(circle at 35% 32%, ${planet.color}FF, ${planet.color}55)`, boxShadow: `0 0 28px ${planet.color}44` }} />
              {planet.ringColor && (
                <div className="absolute border rounded-full pointer-events-none" style={{ width: 60 * 1.85, height: 60 * 0.35, top: "50%", left: "50%", transform: "translate(-50%,-50%)", borderColor: planet.ringColor, borderWidth: 2, opacity: 0.6 }} />
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold" style={{ fontFamily: "'Noto Serif KR', serif" }}>
                {planet.name} <span className="text-muted-foreground text-base">{planet.symbol}</span>
              </h2>
              <p className="text-xs text-muted-foreground">{planet.latin}</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{planet.desc}</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "지름", value: `${planet.diameterKm.toLocaleString()} km` },
              { label: "태양 거리", value: `${planet.distanceAU} AU` },
              { label: "위성 수", value: `${planet.moons}개` },
              { label: "하루 길이", value: planet.dayLength },
              { label: "공전 주기", value: planet.yearLength },
            ].map(item => (
              <div key={item.label} className="bg-secondary/50 rounded-xl p-3">
                <div className="text-[10px] text-muted-foreground">{item.label}</div>
                <div className="font-mono font-bold text-xs mt-0.5">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orbital scale */}
      <div className="bg-card border border-border rounded-2xl p-4">
        <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-4">태양 거리 (로그 스케일)</p>
        <div className="relative h-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full h-px bg-border" />
          </div>
          <div className="absolute top-1/2 -translate-y-1/2" style={{ left: 0 }}>
            <div className="w-3.5 h-3.5 rounded-full" style={{ background: "radial-gradient(circle at 35% 35%, #FFE87C, #FFA500)", boxShadow: "0 0 10px #FFD700aa" }} />
          </div>
          {PLANETS_DATA.map(p => {
            const leftPct = (Math.log(p.distanceAU + 1) / Math.log(31)) * 91 + 5;
            return (
              <div
                key={p.name}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 cursor-pointer group"
                style={{ left: `${leftPct}%` }}
                onClick={() => setSelected(p.name)}
              >
                <div
                  className={`rounded-full transition-all ${selected === p.name ? "scale-150" : ""}`}
                  style={{ width: 8, height: 8, background: p.color, boxShadow: `0 0 6px ${p.color}99` }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-muted-foreground font-mono">☀</span>
          <span className="text-[10px] text-muted-foreground font-mono">30 AU</span>
        </div>
      </div>
    </div>
  );
}

function LunarScreen() {
  return (
    <div className="px-4 pt-2 pb-2">
      <div className="bg-card border border-border rounded-2xl p-4 mb-4">
        <p className="text-xs font-semibold mb-3">월식의 종류</p>
        <div className="space-y-2">
          {[
            { name: "개기월식", desc: "달 전체가 지구 본그림자에 들어가 붉게 빛나는 현상." },
            { name: "부분월식", desc: "달의 일부만 본그림자에 들어가 부분적으로 어두워지는 현상." },
            { name: "반영월식", desc: "달이 반그림자만 통과해 육안으로는 구분이 어려운 현상." },
          ].map(item => (
            <div key={item.name} className="flex gap-3">
              <div className="w-1 rounded-full bg-primary/50 flex-shrink-0 mt-1" />
              <div>
                <span className="text-xs font-semibold">{item.name} </span>
                <span className="text-xs text-muted-foreground">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest px-1 mb-3">다가올 월식 일정</p>
      <div className="space-y-2">
        {LUNAR_ECLIPSES.map((e, i) => {
          const isTotal = e.type === "개기월식";
          return (
            <div key={i} className={`bg-card border border-border rounded-xl p-4 border-l-4 ${isTotal ? "border-l-primary" : "border-l-primary/30"}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap gap-1.5 mb-1.5">
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${isTotal ? "bg-primary/20 text-primary" : "bg-primary/10 text-primary/70"}`}>
                      {e.type}
                    </span>
                    {e.korean && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-900/30 text-emerald-400 font-semibold">한국 관측</span>
                    )}
                  </div>
                  <div className="font-mono font-bold text-sm">{e.date}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 truncate">{e.visibility}</div>
                </div>
                <div className="text-right flex-shrink-0 font-mono">
                  <div className="text-[10px] text-muted-foreground">지속</div>
                  <div className="font-bold text-sm">{e.duration}</div>
                  <div className="text-[10px] text-muted-foreground mt-1">규모</div>
                  <div className="font-bold text-sm text-primary">{e.magnitude.toFixed(3)}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SolarScreen() {
  return (
    <div className="px-4 pt-2 pb-2">
      <div className="bg-card border border-border rounded-2xl p-4 mb-4">
        <p className="text-xs font-semibold mb-3">일식의 종류</p>
        <div className="space-y-2">
          {[
            { name: "개기일식", desc: "달이 태양을 완전히 가리는 현상. 코로나 관측이 가능하다." },
            { name: "금환일식", desc: "달이 태양 중심을 가리지만 가장자리가 금고리처럼 보이는 현상." },
            { name: "부분일식", desc: "달이 태양의 일부만 가리는 현상. 넓은 지역에서 관측 가능." },
          ].map(item => (
            <div key={item.name} className="flex gap-3">
              <div className="w-1 rounded-full bg-accent/50 flex-shrink-0 mt-1" />
              <div>
                <span className="text-xs font-semibold">{item.name} </span>
                <span className="text-xs text-muted-foreground">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest px-1 mb-3">다가올 일식 일정</p>
      <div className="space-y-2">
        {SOLAR_ECLIPSES.map((e, i) => {
          const isTotal = e.type === "개기일식";
          return (
            <div key={i} className={`bg-card border border-border rounded-xl p-4 border-l-4 ${isTotal ? "border-l-amber-400" : "border-l-amber-400/30"}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="mb-1.5">
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${isTotal ? "bg-amber-900/30 text-amber-300" : "bg-amber-900/15 text-amber-400/70"}`}>
                      {e.type}
                    </span>
                  </div>
                  <div className="font-mono font-bold text-sm">{e.date}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 leading-snug">{e.path}</div>
                </div>
                <div className="text-right flex-shrink-0 font-mono">
                  <div className="text-[10px] text-muted-foreground">지속</div>
                  <div className="font-bold text-sm">{e.duration}</div>
                  <div className="text-[10px] text-muted-foreground mt-1">규모</div>
                  <div className="font-bold text-sm text-accent">{e.magnitude.toFixed(3)}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Navigation bar ───────────────────────────────────────────────────────────

const NAV: { id: Tab; label: string; icon: (active: boolean) => React.ReactNode }[] = [
  { id: "home", label: "홈", icon: (a) => <Telescope size={22} strokeWidth={a ? 2.2 : 1.6} /> },
  { id: "constellations", label: "별자리", icon: (a) => <Star size={22} strokeWidth={a ? 2.2 : 1.6} /> },
  { id: "stars", label: "항성", icon: (a) => <Zap size={22} strokeWidth={a ? 2.2 : 1.6} /> },
  { id: "planets", label: "행성", icon: (a) => <Globe size={22} strokeWidth={a ? 2.2 : 1.6} /> },
  { id: "lunar", label: "월식", icon: (a) => <Moon size={22} strokeWidth={a ? 2.2 : 1.6} /> },
  { id: "solar", label: "일식", icon: (a) => <Sun size={22} strokeWidth={a ? 2.2 : 1.6} /> },
];

const TAB_TITLES: Record<Tab, string> = {
  home: "천문 가이드",
  constellations: "별자리",
  stars: "항성",
  planets: "행성",
  lunar: "월식",
  solar: "일식",
};

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [tab, setTab] = useState<Tab>("home");

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-background"
      style={{ fontFamily: "'Noto Sans KR', sans-serif" }}
    >
      <StarField />

      {/* Phone frame */}
      <div
        className="relative z-10 flex flex-col overflow-hidden w-full"
        style={{
          maxWidth: 430,
          height: "100dvh",
          maxHeight: "100dvh",
        }}
      >
        {/* Status bar / header */}
        <div
          className="flex-shrink-0 flex items-center justify-between px-5 pt-3 pb-3 border-b border-border"
          style={{ background: "oklch(0.08 0.03 265 / 0.95)", backdropFilter: "blur(12px)" }}
        >
          <h2 className="font-bold text-base" style={{ fontFamily: "'Noto Serif KR', serif" }}>
            {TAB_TITLES[tab]}
          </h2>
          <Telescope size={16} className="text-primary opacity-70" />
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto scrollbar-hide" style={{ paddingBottom: "80px" }}>
          <div className="pt-3">
            {tab === "home" && <HomeScreen setTab={setTab} />}
            {tab === "constellations" && <ConstellationsScreen />}
            {tab === "stars" && <StarsScreen />}
            {tab === "planets" && <PlanetsScreen />}
            {tab === "lunar" && <LunarScreen />}
            {tab === "solar" && <SolarScreen />}
          </div>
        </div>

        {/* Bottom tab bar */}
        <div
          className="flex-shrink-0 absolute bottom-0 left-0 right-0 border-t border-border"
          style={{ background: "oklch(0.08 0.03 265 / 0.97)", backdropFilter: "blur(16px)" }}
        >
          <div className="flex items-stretch">
            {NAV.map(item => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className="flex-1 flex flex-col items-center justify-center gap-1 py-2.5 active:scale-90 transition-transform"
                  style={{ color: active ? "oklch(0.62 0.18 265)" : "oklch(0.50 0.05 265)" }}
                >
                  {item.icon(active)}
                  <span className="text-[10px] font-medium leading-none" style={{ opacity: active ? 1 : 0.7 }}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
          {/* iOS home indicator area */}
          <div className="h-1" />
        </div>
      </div>
    </div>
  );
}
