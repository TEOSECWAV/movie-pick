export type Genre = "SF" | "Romance" | "Action";

export type AgeRating = "All" | "12+" | "15+" | "19+";

export type ShowStatus = "상영중" | "상영예정" | "상영종료";

export type Movie = {
  id: number;
  title: string;
  genre: Genre;
  ageRating: AgeRating;
  status: ShowStatus;
  runningtime: number;
  releaseDate: string;
  summary: string;
};

export type CastMember = {
  id: number;
  name: string;
  role: string;
};

export type Review = {
  id: number;
  author: string;
  rating: number;
  comment: string;
};
