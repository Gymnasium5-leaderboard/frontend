type Score = {
  id: number;
  studentId: number;
  studentFirstName: string;
  studentLastName: string;
  ownerId: number;
  ownerFirstName: string;
  ownerLastName: string;
  categoryId: number;
  categoryName: string;
  categoryIsArchived: false;
  delta: number;
  description: string;
  createdAt: string;
  studentClassId: string;
  studentClassDisplayName: string;
};

export type ScoreGet = {
  data: Score[];
};
