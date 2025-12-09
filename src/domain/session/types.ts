import { ExtractedData } from "../extractor/types"

export type SessionData = {
  currentStep: string
  data: Map<string, ExtractedData>
}

export interface ISessionStore {
  get(id: string): Promise<SessionData | null>
  save(id: string, session: SessionData): Promise<void>
  clear(id: string): Promise<void>
}