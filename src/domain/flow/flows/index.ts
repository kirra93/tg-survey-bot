import { FlowDefinition } from "../types"
import {exampleFlow} from "./exampleFlow";

export const flows: FlowDefinition[] = [exampleFlow]

export { exampleFlow }

/**
 * Функция для получения флоу по идентификатору
 */
export function getFlowById(flowId: string): FlowDefinition | undefined {
  return flows.find((f) => f.id === flowId)
}


