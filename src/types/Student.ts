export type Student = {
  firstName: string;
  lastName: string;
  classId: string;
  accessToken: string;
};

type stud = {
  id: number;
  firstName: string;
  lastName: string;
  classId: number;
  className: string;
};

export type Students = {
  data: stud[]
}