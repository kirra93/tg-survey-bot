import { IExtractor, ExtractorResult } from "../types"

export class CompanyExtractor implements IExtractor {
  key: string = "company"

  async extract(text: string): Promise<ExtractorResult[]> {
    if (!text.trim()) {
      return []
    }

    const normalized = text.toLowerCase().trim()

    // 1. Специальные шаблоны
    const patterns = [
      /(?:компания|фирма)\s+(?:занимается|делает|производит|это)\s+(.+)/i,
      /я работаю в компании\s+(.+)/i,
      /моя компания\s+(?:занимается|делает|это)?\s*(.+)/i,
      /мы\s+(?:занимаемся|делаем|производим)\s+(.+)/i,
      /мы\s+(.+?)\s+(?:компания|фирма)/i,
    ]

    for (const pattern of patterns) {
      const match = text.match(pattern)
      if (match && match[1]) {
        const data = match[1]
          .trim()
          .replace(/^[—–-]/, "")
          .trim()
        if (data) {
          return [{ key: this.key, data, confidence: 0.9 }]
        }
      }
    }

    // 2. fallback: если человек просто упомянул слово "компания" в середине фразы
    if (normalized.includes("компания")) {
      const data = this.pickAfterKeyword(text, "компания")
      if (data) {
        return [
          {
            key: this.key,
            data,
            confidence: 0.5,
          },
        ]
      }
    }

    return []
  }

  private pickAfterKeyword(text: string, keyword: string): string {
    const idx = text.toLowerCase().indexOf(keyword)
    if (idx === -1) {
      return ""
    }

    const tail = text.slice(idx + keyword.length)

    return tail
      .replace(/^[—–:,.]/, "")
      .trim()
      .split(/[.!?]/)[0]
      .trim()
  }
}
