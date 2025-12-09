// Типы для извлеченных данных
// export type ExtractedData = string | { day: number; month: number } | Record<string, unknown>

export type ExtractorResult = {
  key: string
  data: any
  confidence: number
}

export interface IExtractor {
  extract(text: string): Promise<ExtractorResult[]>
}

export interface IExtractDataProcessor {
  extract(text: string): Promise<ExtractorResult[]>
}
