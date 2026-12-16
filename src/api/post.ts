import type { ClassData } from "../types/ClassType";
import type { LoginData, LoginResponseData } from "../types/Login";
import type { Points } from "../types/Point";
import type { Student } from "../types/Student";

const API_URL = "https://backend-oksc.onrender.com/api/";

export async function login(
  data: LoginData,
): Promise<LoginResponseData | string | null> {
  const response = await fetch(`${API_URL}auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      credentials: "include",
    },
    body: JSON.stringify({
      login: data.login,
      password: data.password,
    }),
  });

  const tokens: LoginResponseData = await response.json();

  try {
    if (!tokens.isSuccess) {
      throw new Error(String(tokens.errorCode));
    }
    return tokens.data.accessToken;
  } catch (error: unknown) {
    if (error instanceof Error) {
      switch (error.message) {
        case "11":
          throw "Неправильный логин или пароль";
      }
    }
    return tokens;
  }
}

export async function refresh(): Promise<void> {
  await fetch(`${API_URL}auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      credentials: "include",
    },
  });
}

export async function postClass(
  data: ClassData,
): Promise<LoginResponseData | string | null> {
  const response = await fetch(`${API_URL}class`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.accessToken}`,
    },
    body: JSON.stringify({
      grade: data.grade,
      letter: data.letter,
      classTeacherName: data.classTeacherName,
    }),
  });

  const tokens: LoginResponseData = await response.json();

  try {
    if (!tokens.isSuccess) {
      throw new Error(String(tokens.errorCode));
    }
    return tokens.data.accessToken;
  } catch (error: unknown) {
    if (error instanceof Error) {
      switch (error.message) {
        case "1":
          throw "Классы должны быть от 1 до 11";
        case "42":
          throw "Этот класс уже существует";
      }
    }
    return tokens;
  }
}

export async function postStudent(
  data: Student,
): Promise<LoginResponseData | string | null> {
  const response = await fetch(`${API_URL}student`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.accessToken}`,
    },
    body: JSON.stringify({
      firstName: data.firstName,
      lastName: data.lastName,
      classId: Number(data.classId),
    }),
  });

  const tokens: LoginResponseData = await response.json();

  try {
    if (!tokens.isSuccess) {
      throw new Error(String(tokens.errorCode));
    }
    return tokens.data.accessToken;
  } catch (error: unknown) {
    if (error instanceof Error) {
      switch (error.message) {
        case "1":
          throw "Заполните фамилию и имя";
        case "41":
          throw "Нету класса";
      }
    }
    return tokens;
  }
}

export async function postPoints(
  data: Points,
): Promise<LoginResponseData | string | null> {
  const response = await fetch(`${API_URL}score`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.accessToken}`,
    },
    body: JSON.stringify({
      categoryId: data.categoryId,
      delta: data.delta,
      studentId: data.studentId,
      description: data.description,
    }),
  });

  const tokens: LoginResponseData = await response.json();

  try {
    if (!tokens.isSuccess) {
      throw new Error(String(tokens.errorCode));
    }
    return tokens.data.accessToken;
  } catch (error: unknown) {
    if (error instanceof Error) {
      switch (error.message) {
        case "1":
          throw "Количество очков должно быть от 0 до 150";
        case "41":
          throw "Нету класса";
        case "51":
          throw "Нету ученика";
        case "71":
          throw "Нету категории";
        case "61":
          throw "нельзя сделать отрицацельное количесвто очков";
        case "73":
          throw "Категория в архиве";
      }
    }
    return tokens;
  }
}
