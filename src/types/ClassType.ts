export type ClassData = {
  grade: string | number;
  letter: string;
  accessToken: string;
  classTeacherName: string;
};

type Class = {
  id: number;
  grade: number;
  letter: string;
  classTeacherName: string;
  displayName: string;
  studentCount: number;
  score: number;
};

export type Classes = {
  data: Class[];
};

export type AcademicYear = {
  data: {
    id: number;
    title: string;
    startedAt: string;
  };
};
