import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import "./Project.css";
import Title from "./Title";
import MoodifyImg from "../asset/images/moodify.png";
import VinllageImg from "../asset/images/vinllage.gif";
import BlockersImg from "../asset/images/blockers.png";
import FireBoyNWaterGirlImg from "../asset/images/fbwg.png";
import SuppliesOfTodayImg from "../asset/images/suppliesOfToday.png";

const projects = [
  /* Web Projects */
  {
    title: "Moodify",
    period: "2025.07 ~ 2025.08",
    teamSize: 4,
    desc: "AI 기반 감정 분석 및 음악 추천 일기 서비스",
    img: MoodifyImg,
    isWeb: true,
    url: "https://moodf.xyz",
  },
  {
    title: "Vinllage",
    period: "2025.08 ~ 2025.09",
    teamSize: 5,
    desc: "AI 기반 분리수거 카테고리 제안 서비스",
    img: VinllageImg,
    isWeb: true,
    url: "https://vinllage.xyz",
  },
  /* Game Projects */
  {
    title: "Blockers",
    period: "2023.10 ~ 2024.07",
    teamSize: 3,
    desc: "빌딩액션 FPS (4 players) / 블록을 설치하고 파괴하면서, 상대의 포탈을 파괴하고 자신의 포탈을 지키는 게임",
    img: BlockersImg,
    isWeb: false,
  },
  {
    title: "Fire boy & Water girl - Mario Edition",
    period: "2024.06",
    teamSize: 2,
    desc: "2인용 협동 액션 게임 / 두 플레이어가 협동해 2개의 스트이지를 탈출하고 쿠파(보스)를 처치하는 게임 (Fire boy & Water girl 게임 모티브)",
    img: FireBoyNWaterGirlImg,
    isWeb: false,
  },
  /* Etc. */
  {
    title: "오늘의 준비물",
    period: "2023.05 ~ 2023.06",
    teamSize: 2,
    desc: "open API를 사용해 실시간으로 강수량과 강수확률을 알려주고, 기온에 따른 옷차림을 추천해 주는 프로그램",
    img: SuppliesOfTodayImg,
    isWeb: false,
  },
];

function Projects() {
  return (
    <section id="projects">
      <Title name="프로젝트" lan="kor" size={30} color="#000" />
      <ScrollStack stack>
        {projects.map((p, i) => (
          <ScrollStackItem
            key={i}
            itemClassName={`card-${i + 1} ${p.isWeb ? "clickable" : ""}`}
            onClick={() => {
              if (p.isWeb && p.url) window.open(p.url, "_blank");
            }}
          >
            <div className="project-card">
              <div className="project-info">
                <h3>{p.title}</h3>
                <p>{p.period}</p>
                <p>제작 인원: {p.teamSize}명</p>
                <p>{p.desc}</p>
              </div>
              <div className="project-image">
                <img src={p.img} alt={p.title} />
              </div>
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  );
}

export default Projects;
