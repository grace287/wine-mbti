import { QUESTION_COUNT } from './constants';

type MBTIType = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export function calculateMBTI(answers: MBTIType[]): string {
	if (answers.length !== QUESTION_COUNT) {
		throw new Error(
			`답변 수가 올바르지 않습니다. 필요: ${QUESTION_COUNT}, 받음: ${answers.length}`
		);
	}

	const counts: Record<MBTIType, number> = {
		E: 0,
		I: 0,
		S: 0,
		N: 0,
		T: 0,
		F: 0,
		J: 0,
		P: 0
	};

	answers.forEach((answer) => {
		counts[answer]++;
	});

	const result =
		(counts.E >= counts.I ? 'E' : 'I') +
		(counts.S >= counts.N ? 'S' : 'N') +
		(counts.T >= counts.F ? 'T' : 'F') +
		(counts.J >= counts.P ? 'J' : 'P');

	return result;
}
