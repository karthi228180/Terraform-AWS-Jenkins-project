import type { MacroKeywordDefinition } from "ajv";
import type { GetDefinition } from "./_types";
type RequiredKwd = "anyRequired" | "oneRequired";
export default function getRequiredDef(keyword: RequiredKwd): GetDefinition<MacroKeywordDefinition>;
export {};
