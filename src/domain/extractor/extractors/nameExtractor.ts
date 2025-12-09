import { IExtractor, ExtractorResult } from "../types"

export class NameExtractor implements IExtractor {
  key: string = "name"

  async extract(text: string): Promise<ExtractorResult[]> {
    if (!text.trim()) {
      return []
    }

    const match = text.match(/(?:я|меня зовут)\s+([А-Яа-яA-Za-z]+)/i)
    if (!match || !match[1]) {
      return []
    }

    return [{ key: this.key, data: match[1], confidence: 1 }]
  }
}
