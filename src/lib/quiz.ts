export interface Quiz { q: string; options: string[]; answer: number }

/** XP for a correct check-yourself answer, on top of the 5 XP for reading. Paid once per card. */
export const QUIZ_BONUS = 5;

export const quizKey = (cardId: string): string => `quiz:${cardId}`;

export function isCorrect(quiz: Quiz, choice: number): boolean {
  return Number.isInteger(choice) && choice === quiz.answer;
}

/** Valid when there are 2-5 options and the answer indexes one of them. */
export function isValidQuiz(quiz: Quiz): boolean {
  return (
    quiz.q.length > 0 &&
    quiz.options.length >= 2 &&
    quiz.options.length <= 5 &&
    new Set(quiz.options).size === quiz.options.length &&
    Number.isInteger(quiz.answer) &&
    quiz.answer >= 0 &&
    quiz.answer < quiz.options.length
  );
}
