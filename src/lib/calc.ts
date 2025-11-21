type MBTIType = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export function calculateMBTI(answers: MBTIType[]): string {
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
