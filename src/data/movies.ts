import type { Movie, CastMember, Review } from "../types";

export const movies: Movie[] = [
  {
    id: 1,
    title: "DUNE",
    genre: "SF",
    ageRating: "12+",
    status: "상영예정",
    runningtime: 150,
    releaseDate: "2026년",
    summary:
      "드니 빌뇌브 감독의 영화 〈듄: 파트 3〉는 2026년 12월 16일 한국에서 개봉하고 12월 18일 미국에서 개봉하는 시리즈의 최종장입니다. 프랭크 허버트의 소설 《듄의 메시아》를 원작으로 하며, 전작으로부터 시간이 흐른 뒤 황제가 된 폴과 그를 둘러싼 갈등을 다룹니다.",
  },
  {
    id: 2,
    title: "Prometheus",
    genre: "SF",
    ageRating: "19+",
    status: "상영종료",
    runningtime: 124,
    releaseDate: "2012년",
    summary:
      "고대 문명의 벽화에서 반복적으로 나타나는 좌표를 발견한 인류는 이를 인간이 기원한 행성으로 판단하고, 베일에 싸인 창조주의 존재를 알아내기 위해 우주로 프로메테우스 호를 파견한다.",
  },
  {
    id: 3,
    title: "Alien: Romulus",
    genre: "SF",
    ageRating: "15+",
    status: "상영종료",
    runningtime: 120,
    releaseDate: "2024년",
    summary:
      "척박한 식민지에서 벗어나려는 젊은이들이 버려진 우주 기지 '로물루스(르네상스 정거장)'에서 극저온 장비를 확보하려다 페이스허거와 제노모프 등 치명적인 생명체들과 마주치며 생존을 건 사투를 벌입니다.",
  },
  {
    id: 4,
    title: "Predator: Badlands",
    genre: "SF",
    ageRating: "15+",
    status: "상영종료",
    runningtime: 107,
    releaseDate: "2025년",
    summary:
      "무리에서 쫓겨난 어린 프레데터가 전혀 예상하지 못한 동맹을 맺게 되고, 이들은 함께 가장 강력한 적을 추적하는 위험한 여정에 뛰어든다.",
  },
];

export const mainMovie: Movie = movies[0];
export const recommendMovies: Movie[] = movies.slice(1);

export const mainCast: CastMember[] = [
  { id: 1, name: "티모시 살라메", role: "폴 아트레이데스" },
  { id: 2, name: "젠 데이아", role: "차니" },
  { id: 3, name: "플로렌스 퓨", role: "이룰란 코리노" },
];

export const mainReview: Review[] = [
  {
    id: 1,
    author: "루카 모드리치",
    rating: 5,
    comment: "대장정의 마무리. 필수 시청",
  },
  {
    id: 2,
    author: "토니 크로스",
    rating: 4,
    comment: "후반부가 길지만 후회는 없다.",
  },
  { id: 3, author: "카세미루", rating: 3, comment: "보다 잘 뻔" },
];
