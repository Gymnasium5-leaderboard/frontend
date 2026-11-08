type LeaderBoard = {
  rank: number;
  classId: number;
  className: string;
  score: number;
  categoryScores: TypeForLeaderboard[];
};

export type LeaderBoardArray = {
  data: LeaderBoard[];
};

type TypeForLeaderboard = {
  categoryId: number;
  categoryName: string;
  score: number;
};
