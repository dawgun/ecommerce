import { atom, type PreinitializedWritableAtom } from "nanostores";

export type Language = "en" | "es";

export const languageSelected: PreinitializedWritableAtom<Language> =
  atom("es");
