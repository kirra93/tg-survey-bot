export type SessionData = {
  currentStep?: string
  data: Record<string, any>
}

export interface ISessionStore {
  get(id: string): Promise<SessionData>
  save(id: string, session: SessionData): Promise<void>
  remove(id: string): Promise<void>
}
