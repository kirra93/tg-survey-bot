import {ISessionStore, SessionData} from "../../domain/session/types";

export class InMemSessionRepo implements ISessionStore {
    private sessions: Map<string, SessionData>

    constructor() {
        this.sessions = new Map<string, SessionData>()
    }

    async get(id: string): Promise<SessionData | null> {
        return this.sessions.get(id) ?? null
    }

    async save(id: string, session: SessionData): Promise<void> {
        this.sessions.set(id, session)
    }

    async clear(id: string): Promise<void> {
        this.sessions.delete(id)
    }
}
