import { IExtractor, ExtractorResult } from "../types"
import axios, { AxiosError } from "axios"

/**
 * Сгенерила нейронка + правки :)
 * AIExtractor – извлекает имена, дату рождения, компанию и т.п.
 * Можно легко расширять (описано в prompt).
 */
export class AIExtractor implements IExtractor {
  constructor(
    private apiKey: string,
    private apiUrl: string,
    private model: string
  ) {}

  async extract(text: string): Promise<ExtractorResult[]> {
    if (!text.trim()) {
      return []
    }

    const prompt = `
Ты — NER-модель. Извлеки структурированные данные из текста.
Формат ответа:
[
  { "key": "...", "data": "...", "confidence": 0-1 },
  ...
]

Извлекай:
- name — если человек сам представился
- birthday — дата, день и месяц рождения (формат: { "day": число, "month": число })
- company — описание компании или чем занимается

Текст: "${text}"
`

    try {
      const response = await axios.post(
        this.apiUrl,
        {
          model: this.model,
          messages: [
            {
              role: "system",
              content: "You are an information extractor. Always respond with valid JSON array.",
            },
            { role: "user", content: prompt },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
          },
          timeout: 10000, // 10 seconds timeout
        }
      )

      const raw = response.data?.choices?.[0]?.message?.content

      // console.log(raw)

      if (!raw) {
        console.warn("AI Extractor: Empty response from API")
        return []
      }

      try {
        const parsed: ExtractorResult[] = JSON.parse(raw)

        // Валидация результата
        if (!Array.isArray(parsed)) {
          console.warn("AI Extractor: Response is not an array")
          return []
        }

        return parsed.filter((item) => {
          return (
            item &&
            typeof item === "object" &&
            typeof item.key === "string" &&
            typeof item.confidence === "number" &&
            item.confidence >= 0 &&
            item.confidence <= 1
          )
        })
      } catch (parseError) {
        console.error("AI Extractor: Failed to parse JSON response:", parseError)
        return []
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError
        console.error("AI Extractor: API error:", axiosError.message)
      } else {
        console.error("AI Extractor: Unexpected error:", error)
      }
      return []
    }
  }
}
