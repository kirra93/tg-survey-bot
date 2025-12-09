import * as chrono from "chrono-node"
import { IExtractor, ExtractorResult } from "../types"

export class BirthdayExtractor implements IExtractor {
  key: string = "birthday"

  async extract(text: string): Promise<ExtractorResult[]> {
    if (!text.trim()) {
      return []
    }

    const results = chrono.parse(text, new Date())
    if (results.length === 0) {
      return []
    }

    const date = results[0]?.start.date()
    if (!date) {
      return []
    }

    return [
      {
        key: this.key,
        data: {
          day: date.getDate(),
          month: date.getMonth() + 1,
        },
        confidence: 1,
      },
    ]
  }
}
