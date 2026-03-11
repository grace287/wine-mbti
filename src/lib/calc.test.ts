import { describe, it, expect } from 'vitest';
import { calculateMBTI } from './calc';
import { QUESTION_COUNT } from './constants';

type AnswerType = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

function makeAnswers(pattern: AnswerType[]): AnswerType[] {
	// QUESTION_COUNT(12) 길이 맞추기: [E,I,S,N,T,F,J,P] 패턴을 반복
	const result: AnswerType[] = [];
	for (let i = 0; i < QUESTION_COUNT; i++) {
		result.push(pattern[i % pattern.length]);
	}
	return result;
}

describe('calculateMBTI', () => {
	it('모든 E, S, T, J 답변 시 ESTJ 반환', () => {
		const answers = makeAnswers(['E', 'S', 'T', 'J']);
		expect(calculateMBTI(answers)).toBe('ESTJ');
	});

	it('모든 I, N, F, P 답변 시 INFP 반환', () => {
		const answers = makeAnswers(['I', 'N', 'F', 'P']);
		expect(calculateMBTI(answers)).toBe('INFP');
	});

	it('E가 I보다 많으면 E 포함 결과 반환', () => {
		// E 7개, I 5개, 나머지는 N/T/J
		const answers: AnswerType[] = ['E','E','E','E','E','E','E','I','I','I','I','I'].slice(0,QUESTION_COUNT) as AnswerType[];
		// 12개 중 E:7, I:5 → E 선택
		// 나머지는 S/N T/F J/P 기준 없음 → 동수시 첫 번째(S, T, J) 선택
		const result = calculateMBTI(answers.map((v, i) => {
			if (i < 7) return 'E';
			if (i < 9) return 'I';
			if (i < 10) return 'N';
			if (i < 11) return 'F';
			return 'P';
		}) as AnswerType[]);
		expect(result[0]).toBe('E');
	});

	it('잘못된 답변 수(적은 경우) 시 에러 발생', () => {
		const answers: AnswerType[] = ['E', 'I', 'S'];
		expect(() => calculateMBTI(answers)).toThrow();
	});

	it('잘못된 답변 수(많은 경우) 시 에러 발생', () => {
		const answers: AnswerType[] = Array(QUESTION_COUNT + 1).fill('E') as AnswerType[];
		expect(() => calculateMBTI(answers)).toThrow();
	});

	it('빈 배열 시 에러 발생', () => {
		expect(() => calculateMBTI([])).toThrow();
	});

	it('결과는 항상 4자리 문자열', () => {
		const answers = makeAnswers(['E', 'N', 'F', 'P']);
		const result = calculateMBTI(answers);
		expect(result).toHaveLength(4);
	});

	it('16가지 MBTI 타입이 모두 생성 가능', () => {
		const dimensions: [AnswerType, AnswerType][] = [
			['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']
		];
		const types = new Set<string>();

		for (const e of dimensions[0]) {
			for (const s of dimensions[1]) {
				for (const t of dimensions[2]) {
					for (const j of dimensions[3]) {
						// 3개씩 각 차원 답변 (총 12개)
						const answers: AnswerType[] = [
							e, e, e,
							s, s, s,
							t, t, t,
							j, j, j
						];
						types.add(calculateMBTI(answers));
					}
				}
			}
		}

		expect(types.size).toBe(16);
	});
});
