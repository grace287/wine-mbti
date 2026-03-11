import { describe, it, expect } from 'vitest';
import { results } from './results';
import { MBTI_TYPES } from './constants';

describe('results 데이터 검증', () => {
	it('16개 MBTI 타입이 모두 존재해야 함', () => {
		expect(Object.keys(results)).toHaveLength(16);
	});

	it('모든 표준 MBTI 타입이 포함되어 있어야 함', () => {
		for (const type of MBTI_TYPES) {
			expect(results).toHaveProperty(type);
		}
	});

	it('각 결과에 필수 필드가 있어야 함', () => {
		const requiredFields = ['type', 'name', 'emoji', 'desc', 'detail', 'wines', 'pairing', 'celeb'] as const;

		for (const [key, result] of Object.entries(results)) {
			for (const field of requiredFields) {
				expect(result, `${key}.${field} 필드가 없음`).toHaveProperty(field);
				expect(result[field], `${key}.${field}가 비어있음`).toBeTruthy();
			}
		}
	});

	it('wines 필드는 배열이어야 함', () => {
		for (const [key, result] of Object.entries(results)) {
			expect(Array.isArray(result.wines), `${key}.wines가 배열이 아님`).toBe(true);
			expect(result.wines.length, `${key}.wines가 비어있음`).toBeGreaterThan(0);
		}
	});

	it('type 필드가 키와 일치해야 함', () => {
		for (const [key, result] of Object.entries(results)) {
			expect(result.type).toBe(key);
		}
	});

	it('emoji 필드가 비어있지 않아야 함', () => {
		for (const [key, result] of Object.entries(results)) {
			expect(result.emoji.length, `${key}.emoji가 비어있음`).toBeGreaterThan(0);
		}
	});
});
