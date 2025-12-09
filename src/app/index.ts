import {InMemSessionRepo} from "../infra/session/inMemSessionRepo";
import {ExtractDataProcessor} from "../domain/extractor/extractDataProcessor";
import {AIExtractor, BirthdayExtractor, CompanyExtractor, NameExtractor} from "../domain/extractor/extractors";
import {HandleMessage} from "./handleMessage";
import {appConfig} from "../config/config";

export function createApp() {
    const sessionRepo = new InMemSessionRepo();

    const extractorProcessor = new ExtractDataProcessor([
        new NameExtractor(),
        new BirthdayExtractor(),
        new CompanyExtractor(),
        new AIExtractor(
            appConfig.openAIApiKey,
            appConfig.openRouterApiUrl,
            appConfig.openAIModel
        )
    ]);

    const flowEngine = new FlowEngine();

    const handleMessage = new HandleMessage(
        sessionRepo,
        extractorProcessor,
        flowEngine
    );

    return {
        sessionRepo,
        flowEngine,
        extractorProcessor,
        handleMessage
    };
}