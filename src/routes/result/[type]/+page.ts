import { error } from '@sveltejs/kit';
import { MBTI_TYPES } from '$lib/constants';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const type = params.type.toUpperCase();
	if (!(MBTI_TYPES as readonly string[]).includes(type)) {
		error(404, '유효하지 않은 MBTI 타입입니다. 테스트를 다시 진행해주세요.');
	}
	return { mbtiType: type };
};
