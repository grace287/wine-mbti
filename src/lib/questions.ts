export interface Question {
	id: number;
	question: string;
	answers: {
		text: string;
		type: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
	}[];
}

export const questions: Question[] = [
	// E vs I
	{
		id: 1,
		question: '와인 파티에 초대받았을 때 나는?',
		answers: [
			{ text: '신나! 새로운 사람들 만나는 거 좋아!', type: 'E' },
			{ text: '음... 친한 사람이랑만 조용히 마시고 싶은데', type: 'I' }
		]
	},
	{
		id: 2,
		question: '와인바에서 나는?',
		answers: [
			{ text: '직원이랑 수다 떨고 옆 테이블이랑도 대화', type: 'E' },
			{ text: '조용히 와인에만 집중하며 음미', type: 'I' }
		]
	},
	{
		id: 3,
		question: '와인을 마신 후 에너지 충전은?',
		answers: [
			{ text: '사람들이랑 떠들면서 더 활력 생김', type: 'E' },
			{ text: '혼자만의 시간으로 재충전', type: 'I' }
		]
	},

	// S vs N
	{
		id: 4,
		question: '와인을 고를 때 나는?',
		answers: [
			{ text: '산지, 빈티지, 품종 등 구체적인 정보 확인', type: 'S' },
			{ text: '이 와인이 주는 느낌, 상상되는 분위기', type: 'N' }
		]
	},
	{
		id: 5,
		question: '와인 테이스팅 노트를 쓴다면?',
		answers: [
			{ text: '체리, 바닐라, 타닌 강도 등 구체적으로', type: 'S' },
			{ text: '가을밤 감성, 첫사랑의 느낌 같은 추상적으로', type: 'N' }
		]
	},
	{
		id: 6,
		question: '와인을 배울 때 나는?',
		answers: [
			{ text: '실제 시음하며 경험으로 배우는 게 좋아', type: 'S' },
			{ text: '와인의 역사, 철학, 문화적 의미가 궁금해', type: 'N' }
		]
	},

	// T vs F
	{
		id: 7,
		question: '친구가 비싼 와인을 샀는데 맛이 별로라면?',
		answers: [
			{ text: '솔직하게 말해줘야 다음엔 낭비 안 함', type: 'T' },
			{ text: '기분 상할까봐 좋은 점 찾아서 칭찬', type: 'F' }
		]
	},
	{
		id: 8,
		question: '와인을 선물할 때 나는?',
		answers: [
			{ text: '가성비, 품질, 평점 기준으로 선택', type: 'T' },
			{ text: '받는 사람 취향과 감동 생각하며 선택', type: 'F' }
		]
	},
	{
		id: 9,
		question: '와인 모임에서 의견이 갈릴 때?',
		answers: [
			{ text: '논리적 근거로 내 의견 명확히 주장', type: 'T' },
			{ text: '분위기 상하지 않게 조율하며 대화', type: 'F' }
		]
	},

	// J vs P
	{
		id: 10,
		question: '와이너리 투어 계획을 짤 때?',
		answers: [
			{ text: '동선, 시간, 예약까지 완벽하게 계획', type: 'J' },
			{ text: '대충 정하고 그때그때 즉흥적으로', type: 'P' }
		]
	},
	{
		id: 11,
		question: '와인 컬렉션 관리는?',
		answers: [
			{ text: '산지별, 빈티지별로 체계적으로 정리', type: 'J' },
			{ text: '그냥 아무데나 두고 생각날 때 마심', type: 'P' }
		]
	},
	{
		id: 12,
		question: '와인 공부를 한다면?',
		answers: [
			{ text: '체계적으로 커리큘럼 짜서 단계별 학습', type: 'J' },
			{ text: '흥미 가는 대로 이것저것 자유롭게', type: 'P' }
		]
	}
];
