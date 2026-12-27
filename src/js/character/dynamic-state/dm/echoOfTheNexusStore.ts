import { searchParamsStore } from "@/js/character/dynamic-state/searchParamsStore";
import { registerLongRestReset } from "@/js/hooks/useLongRest";
import { createSearchParamStore } from "@/js/stores/primitives/createSearchParamStore";
import { numberCodec } from "@/js/stores/primitives/queryCodecs";

export const $echoOfTheNexusUsed = createSearchParamStore<number | undefined>(searchParamsStore, "echo-of-the-nexus-used", undefined, numberCodec);

registerLongRestReset(() => $echoOfTheNexusUsed.set(undefined));
