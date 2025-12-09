import { IExtractor, ExtractorResult, IExtractDataProcessor } from "./types"

export class ExtractDataProcessor implements IExtractDataProcessor {
  constructor(private extractors: IExtractor[]) {}

  async extract(text: string): Promise<ExtractorResult[]> {
    if (!text.trim()) {
      return []
    }

    try {
      const results = await Promise.all(
        this.extractors.map((ex) =>
          ex.extract(text).catch((error) => {
            console.error(`Extractor error:`, error)
            return []
          })
        )
      )

      const flat = results.flat().filter((el) => el !== null && el !== undefined)

      // Стратегия: брать максимальную confidence для каждого ключа
      const merged = new Map<string, ExtractorResult>()

      for (const item of flat) {
        const existing = merged.get(item.key)
        if (!existing || item.confidence > existing.confidence) {
          merged.set(item.key, item)
        }
      }

      return Array.from(merged.values())
    } catch (error) {
      console.error("ExtractDataProcessor error:", error)
      return []
    }
  }
}
