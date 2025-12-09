import {ISessionStore, SessionData} from "../../domain/session/types";

export class InMemSessionRepo implements ISessionStore {
    private store: Map<string, SessionData>

    constructor() {
        this.store = new Map<string, SessionData>()
    }

    async get(id: string): Promise<SessionData> {
        if (!this.store.has(id)) {
            const session = {currentStep: '', data: {}};
            this.store.set(id, session);
            return session;
        }
        return this.store.get(id)!;
    }

    async save(id: string, session: SessionData): Promise<void> {
        this.store.set(id, session)
    }

    async remove(id: string): Promise<void> {
        this.store.delete(id)
    }
}
