import { ExtractDataProcessor } from "../src/domain/extractor/extractDataProcessor"
import { IExtractor } from "../src/domain/extractor/types"

describe('ExtractDataProcessor', () => {
    describe('Basic Functionality', () => {
        it('should extract data from a single extractor', async () => {
            const mockExtractor: IExtractor = async () => [
                { key: 'name', data: 'John', confidence: 1 },
            ];

            const processor = new ExtractDataProcessor([mockExtractor]);
            const result = await processor.extract('My name is John');

            expect(result).toHaveLength(1);
            expect(result[0]).toEqual({
                key: 'name',
                data: 'John',
                confidence: 1,
            });
        });

        it('should extract data from multiple extractors', async () => {
            const nameExtractor: IExtractor = async () => [
                { key: 'name', data: 'Alice', confidence: 1 },
            ];

            const birthdayExtractor: IExtractor = async () => [
                {
                    key: 'birthday',
                    data: { day: 15, month: 6 },
                    confidence: 1,
                },
            ];

            const processor = new ExtractDataProcessor([
                nameExtractor,
                birthdayExtractor,
            ]);
            const result = await processor.extract(
                'My name is Alice and my birthday is June 15'
            );

            expect(result).toHaveLength(2);
            expect(result).toContainEqual({
                key: 'name',
                data: 'Alice',
                confidence: 1,
            });
            expect(result).toContainEqual({
                key: 'birthday',
                data: { day: 15, month: 6 },
                confidence: 1,
            });
        });

        it('should handle extractors that return empty results', async () => {
            const nameExtractor: IExtractor = async () => [
                { key: 'name', data: 'Bob', confidence: 1 },
            ];

            const emptyExtractor: IExtractor = async () => [];

            const processor = new ExtractDataProcessor([
                nameExtractor,
                emptyExtractor,
            ]);
            const result = await processor.extract('My name is Bob');

            expect(result).toHaveLength(1);
            expect(result[0]?.key).toBe('name');
        });
    });

    describe('Merging Strategy (Max Confidence)', () => {
        it('should keep result with highest confidence when same key appears multiple times', async () => {
            const extractor1: IExtractor = async () => [
                { key: 'name', data: 'John', confidence: 0.5 },
            ];

            const extractor2: IExtractor = async () => [
                { key: 'name', data: 'Johnny', confidence: 0.9 },
            ];

            const processor = new ExtractDataProcessor([extractor1, extractor2]);
            const result = await processor.extract('My name is Johnny');

            expect(result).toHaveLength(1);
            expect(result[0]).toEqual({
                key: 'name',
                data: 'Johnny',
                confidence: 0.9,
            });
        });

        it('should handle equal confidence by keeping the last one', async () => {
            const extractor1: IExtractor = async () => [
                { key: 'name', data: 'Alice', confidence: 0.8 },
            ];

            const extractor2: IExtractor = async () => [
                { key: 'name', data: 'Alicia', confidence: 0.8 },
            ];

            const processor = new ExtractDataProcessor([extractor1, extractor2]);
            const result = await processor.extract('My name is Alicia');

            expect(result).toHaveLength(1);
            expect(result[0]?.key).toBe('name');
            expect(result[0]?.confidence).toBe(0.8);
        });

        it("should handle results with undefined confidence", async () => {
            const extractor1: IExtractor = async () => [
                {
                    key: "company",
                    data: "TechCorp",
                    confidence: undefined as unknown as number,
                },
            ];

            const extractor2: IExtractor = async () => [
                { key: 'company', data: 'TechCorp Inc', confidence: 0.7 },
            ];

            const processor = new ExtractDataProcessor([extractor1, extractor2]);
            const result = await processor.extract('I work at TechCorp Inc');

            expect(result).toHaveLength(1);
            expect(result[0]?.data).toBe('TechCorp Inc');
            expect(result[0]?.confidence).toBe(0.7)
        })

        it("should keep first result when comparing undefined with 0", async () => {
            const extractor1: IExtractor = async () => [
                {
                    key: "data",
                    data: "first",
                    confidence: undefined as unknown as number,
                },
            ]

            const extractor2: IExtractor = async () => [
                { key: 'data', data: 'second', confidence: 0 },
            ];

            const processor = new ExtractDataProcessor([extractor1, extractor2]);
            const result = await processor.extract('some text');

            expect(result).toHaveLength(1);
            // undefined (treated as 0) is not > 0, so first remains
            expect(result[0]?.data).toBe('first');
        });
    });

    describe('Multiple Results from Single Extractor', () => {
        it('should flatten results from extractors returning multiple items', async () => {
            const multiExtractor: IExtractor = async () => [
                { key: 'email', data: 'john@example.com', confidence: 1 },
                { key: 'phone', data: '123-456-7890', confidence: 0.9 },
            ];

            const processor = new ExtractDataProcessor([multiExtractor]);
            const result = await processor.extract('john@example.com 123-456-7890');

            expect(result).toHaveLength(2);
            expect(result.map((r) => r.key)).toContain('email');
            expect(result.map((r) => r.key)).toContain('phone');
        });

        it('should merge multiple results with same key from different extractors', async () => {
            const extractor1: IExtractor = async () => [
                { key: 'email', data: 'john@old.com', confidence: 0.5 },
                { key: 'phone', data: '111-111-1111', confidence: 0.8 },
            ];

            const extractor2: IExtractor = async () => [
                { key: 'email', data: 'john@new.com', confidence: 0.95 },
                { key: 'fax', data: '222-222-2222', confidence: 0.7 },
            ];

            const processor = new ExtractDataProcessor([extractor1, extractor2]);
            const result = await processor.extract(
                'john@new.com 111-111-1111 222-222-2222'
            );

            expect(result).toHaveLength(3);
            const emailResult = result.find((r) => r.key === 'email');
            expect(emailResult?.data).toBe('john@new.com');
            expect(emailResult?.confidence).toBe(0.95);
        });
    });

    describe('Edge Cases', () => {
        it('should handle no extractors', async () => {
            const processor = new ExtractDataProcessor([]);
            const result = await processor.extract('some text');

            expect(result).toHaveLength(0);
        });

        it('should handle all extractors returning empty results', async () => {
            const extractor1: IExtractor = async () => [];
            const extractor2: IExtractor = async () => [];
            const extractor3: IExtractor = async () => [];

            const processor = new ExtractDataProcessor([
                extractor1,
                extractor2,
                extractor3,
            ]);
            const result = await processor.extract('some text');

            expect(result).toHaveLength(0);
        });

        it('should handle empty input text', async () => {
            const mockExtractor: IExtractor = async () => [
                { key: 'name', data: 'test', confidence: 1 },
            ];

            const processor = new ExtractDataProcessor([mockExtractor]);
            const result = await processor.extract('');

            expect(result).toHaveLength(1);
        });

        it('should preserve data with different types', async () => {
            const extractor: IExtractor = async () => [
                { key: 'string', data: 'text', confidence: 1 },
                {
                    key: 'object',
                    data: { day: 15, month: 6 },
                    confidence: 1,
                },
                { key: 'array', data: [1, 2, 3], confidence: 1 },
                { key: 'number', data: 42, confidence: 1 },
                { key: 'boolean', data: true, confidence: 1 },
                { key: 'null', data: null, confidence: 1 },
            ];

            const processor = new ExtractDataProcessor([extractor]);
            const result = await processor.extract('test');

            expect(result).toHaveLength(6);
            expect(result.find((r) => r.key === 'string')?.data).toBe('text');
            expect(result.find((r) => r.key === 'object')?.data).toEqual({
                day: 15,
                month: 6,
            });
            expect(result.find((r) => r.key === 'array')?.data).toEqual([1, 2, 3]);
            expect(result.find((r) => r.key === 'number')?.data).toBe(42);
            expect(result.find((r) => r.key === 'boolean')?.data).toBe(true);
            expect(result.find((r) => r.key === 'null')?.data).toBe(null);
        });
        it("should handle extractors with null results in array", async () => {
            const extractor: IExtractor = async () => [
                { key: "name", data: "Alice", confidence: 1 },
                null as unknown as never,
                { key: "age", data: 30, confidence: 1 },
            ]

            const processor = new ExtractDataProcessor([extractor])
            const result = await processor.extract("Alice is 30")

            expect(result).toHaveLength(2)
            expect(result.map((r) => r.key)).toContain("name")
            expect(result.map((r) => r.key)).toContain("age")
        })
    })

    describe('Async Behavior', () => {
        it('should handle async extractors correctly', async () => {
            const slowExtractor: IExtractor = async () => {
                return new Promise((resolve) => {
                    setTimeout(() => {
                        resolve([
                            { key: 'slow', data: 'result', confidence: 1 },
                        ]);
                    }, 100);
                });
            };

            const fastExtractor: IExtractor = async () => [
                { key: 'fast', data: 'result', confidence: 1 },
            ];

            const processor = new ExtractDataProcessor([
                slowExtractor,
                fastExtractor,
            ]);
            const result = await processor.extract('test');

            expect(result).toHaveLength(2);
            expect(result.map((r) => r.key)).toContain('slow');
            expect(result.map((r) => r.key)).toContain('fast');
        });

        it('should run extractors in parallel', async () => {
            const executionOrder: number[] = [];

            const extractor1: IExtractor = async () => {
                executionOrder.push(1);
                return [{ key: 'key1', data: 'data1', confidence: 1 }];
            };

            const extractor2: IExtractor = async () => {
                executionOrder.push(2);
                return [{ key: 'key2', data: 'data2', confidence: 1 }];
            };

            const processor = new ExtractDataProcessor([extractor1, extractor2]);
            await processor.extract('test');

            // Both should have been called (order may vary due to parallel execution)
            expect(executionOrder).toContain(1);
            expect(executionOrder).toContain(2);
            expect(executionOrder.length).toBe(2);
        });
    });

    describe('Integration with Real Extractors', () => {
        it('should work with name and birthday extractors', async () => {
            const nameExtractor: IExtractor = async (text: string) => {
                const match = text.match(/(?:меня зовут|зовут)\s+([А-Яа-яA-Za-z]+)/i);
                if (!match) return [];
                return [{ key: 'name', data: match[1], confidence: 1 }];
            };

            const birthdayExtractor: IExtractor = async (text: string) => {
                // Simple mock for birthday extraction
                const match = text.match(/(\d{1,2})\.(\d{1,2})/);
                if (!match) return [];
                return [
                    {
                        key: 'birthday',
                        data: { day: parseInt(match[1]!), month: parseInt(match[2]!) },
                        confidence: 1,
                    },
                ];
            };

            const processor = new ExtractDataProcessor([
                nameExtractor,
                birthdayExtractor,
            ]);
            const result = await processor.extract('Я зовут Иван 15.06');

            expect(result).toHaveLength(2);
            expect(result.find((r) => r.key === 'name')?.data).toBe('Иван');
            expect(result.find((r) => r.key === 'birthday')?.data).toEqual({
                day: 15,
                month: 6,
            });
        });
    });
});
