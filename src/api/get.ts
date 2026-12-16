import type { Category } from "../types/Category";
import type { AcademicYear, Classes } from "../types/ClassType";
import type { LeaderBoardArray } from "../types/LeaderboardType";
import type { ScoreGet } from "../types/ScoreGet";
import type { Students } from "../types/Student";

const API_URL = "https://backend-oksc.onrender.com/api/";

export async function getClasses(): Promise<Classes> {
  const response = await fetch(`${API_URL}class`);
  return await response.json();
}

export async function getAcademicYear(): Promise<AcademicYear> {
  const response = await fetch(`${API_URL}academicyear/current`);
  return await response.json();
}

export async function getLeaderboardCategory(
  categoryId: number,
): Promise<LeaderBoardArray> {
  const response = await fetch(
    `${API_URL}leaderboard/classes${categoryId !== 0 ? `?categoryId=${categoryId}` : ""}`,
  );
  return await response.json();
}

export async function getLeaderboard(): Promise<LeaderBoardArray> {
  const response = await fetch(
    `${API_URL}leaderboard/classes`,
  );
  return await response.json();
}  

export async function getStudents(
  classId: string | number,
  token: string,
): Promise<Students> {
  const response = await fetch(`${API_URL}student?classId=${classId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await response.json();
}

export async function getStudentsAll(token: string): Promise<Students> {
  const response = await fetch(`${API_URL}student`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await response.json();
}

export async function getCategoryes(): Promise<Category> {
  const response = await fetch(`${API_URL}category`);
  return await response.json();
}

export async function getAccruals(token: string): Promise<ScoreGet> {
  const response = await fetch(`${API_URL}score`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await response.json();
}
