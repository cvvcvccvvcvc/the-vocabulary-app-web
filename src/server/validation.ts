import { z } from "zod";

const trimmedText = (maximum: number) => z.string().trim().min(1).max(maximum);
const learningText = trimmedText(300);
const meaningText = trimmedText(600);

export const wordContentSchema = z
  .object({
    learningText,
    meanings: z.array(meaningText).min(1).max(8),
    comment: z.string().trim().max(12_000).default(""),
  })
  .superRefine((value, context) => {
    const normalized = value.meanings.map((meaning) =>
      meaning.normalize("NFKC").toLocaleLowerCase(),
    );
    if (new Set(normalized).size !== normalized.length) {
      context.addIssue({
        code: "custom",
        path: ["meanings"],
        message: "Meanings must be unique",
      });
    }
  });

export const updateWordSchema = wordContentSchema.and(
  z.object({ version: z.number().int().positive() }),
);

export const showWordSchema = z.object({
  direction: z.enum(["learning-to-known", "known-to-learning"]),
});

export const answerWordSchema = z.object({
  correct: z.boolean(),
  mode: z.enum(["scheduled", "free"]),
  operationId: z.uuid(),
});

export const statisticsQuerySchema = z.object({
  timeZone: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .refine((value) => {
      try {
        new Intl.DateTimeFormat("en", { timeZone: value });
        return true;
      } catch {
        return false;
      }
    }, "Time zone must be a valid IANA identifier"),
});

export const reviewTransitionSchema = z.object({
  operationId: z.uuid(),
  answer: z.object({
    wordId: z.uuid(),
    correct: z.boolean(),
    mode: z.enum(["scheduled", "free"]),
  }),
  shown: z.object({
    wordId: z.uuid(),
    direction: z.enum(["learning-to-known", "known-to-learning"]),
  }),
});

export const telegramReminderSettingsSchema = z.object({
  enabled: z.boolean(),
});

export const telegramReminderResultsSchema = z.object({
  results: z.array(z.object({
    eventId: z.uuid(),
    ok: z.boolean(),
    errorCode: z.number().int().positive().nullable(),
  })).max(20),
});

const settingsInputSchema = z.object({
  learningLanguage: z.string().trim().regex(/^[a-z]{2,3}(?:-[A-Z]{2})?$/),
  knownLanguage: z.string().trim().regex(/^[a-z]{2,3}(?:-[A-Z]{2})?$/),
  theme: z.enum(["system", "light", "dark"]),
  translationMethod: z.enum(["google", "yandex"]),
  translationMaxMeanings: z.number().int().min(1).max(8),
});

export const settingsSchema = settingsInputSchema
  .extend({
    translationMethod: settingsInputSchema.shape.translationMethod.default("google"),
    translationMaxMeanings: settingsInputSchema.shape.translationMaxMeanings.default(3),
  })
  .refine((value) => value.learningLanguage !== value.knownLanguage, {
    message: "Learning and known languages must be different",
  });

export const settingsPatchSchema = settingsInputSchema.partial();

export const translationSuggestionsSchema = z.union([
  z.object({ text: learningText, direction: z.literal("learning-to-known").default("learning-to-known") }),
  z.object({ text: meaningText, direction: z.literal("known-to-learning") }),
]);
