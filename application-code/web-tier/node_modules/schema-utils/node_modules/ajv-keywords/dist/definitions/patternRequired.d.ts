import type { CodeKeywordDefinition, ErrorObject } from "ajv";
export type PatternRequiredError = ErrorObject<"patternRequired", {
    missingPattern: string;
}>;
export default function getDef(): CodeKeywordDefinition;
