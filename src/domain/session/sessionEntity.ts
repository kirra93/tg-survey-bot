// export class SessionEntity {
//     currentStep: string;
//     data: Record<string, any>;
//
//     constructor(data?: Partial<SessionData>) {
//         this.currentStep = data?.currentStep ?? "start";
//         this.data = data?.data ?? {};
//     }
//
//     set(key: string, value: any): void {
//         this.data[key] = value;
//     }
//
//     remove(key: string): void {
//         delete this.data[key];
//     }
//
//     get(key: string): any {
//         return this.data[key];
//     }
//
//     has(key: string): boolean {
//         return key in this.data;
//     }
//
//     merge(values: Record<string, any>): void {
//         this.data = {
//             ...this.data,
//             ...values
//         };
//     }
//
//     clear(): void {
//         this.data = {};
//     }
//
//     toJSON(): SessionData {
//         return {
//             currentStep: this.currentStep,
//             data: { ...this.data }
//         };
//     }
// }
