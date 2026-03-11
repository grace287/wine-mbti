export const MBTI_TYPES = [
	'ENFP', 'INFP', 'ENFJ', 'INFJ',
	'ENTP', 'INTP', 'ENTJ', 'INTJ',
	'ESFP', 'ISFP', 'ESTP', 'ISTP',
	'ESFJ', 'ISFJ', 'ESTJ', 'ISTJ'
] as const;

export type MBTICode = typeof MBTI_TYPES[number];

export const ANIMATION = {
	QUESTION_TRANSITION: 300,
	BACK_TRANSITION: 200,
	TOAST_DURATION: 2500
} as const;

export const QUESTION_COUNT = 12;
