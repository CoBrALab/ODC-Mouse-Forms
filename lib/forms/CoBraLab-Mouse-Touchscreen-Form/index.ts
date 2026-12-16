/* eslint-disable perfectionist/sort-objects */

const { defineInstrument } = await import(
  "/runtime/v1/@opendatacapture/runtime-core/index.js"
);
const { z } = await import("/runtime/v1/zod@3.23.x/index.js");

export default defineInstrument({
  kind: "FORM",
  language: "en",
  tags: ["Mouse, Touchscreen", "PVD", "5-choice"],
  internal: {
    edition: 5,
    name: "MOUSE_TOUCHSCREEN_FORM",
  },
  content: {
    experimentType: {
      kind: "string",
      variant: "radio",
      label: "Type of touchscreen session",
      options: {
        PVD: "PVD (Pairwise Discrimination)",
        "5-choice": "5CSRTT (5 choice serial reaction time task)",
      },
    },
    experimentStage: {
      kind: "string",
      variant: "select",
      label: "Experiment stage",
      options: {
        habituation: "Habituation 1",
        habituation2a: "Habituation 2a",
        habituation2b: "Habituation 2b",
        "initial touch": "Initial Touch",
        "must touch": "Must Touch",
        "must initiate": "Must Initiate",
        "punish incorrect": "Punish Incorrect",
        "full session": "Task (training complete)",
      },
    },
    pvdStage: {
      kind: "dynamic",
      deps: ["experimentType", "experimentStage"],
      render(data) {
        if (
          data.experimentType === "PVD" &&
          data.experimentStage === "full session"
        ) {
          return {
            kind: "string",
            variant: "radio",
            label: "PVD experiment stage",
            options: {
              "punish incorrect": "Punish Incorrect (PI)",
              acquisition: "Acquisition (ACQ)",
              baseline: "Baseline (B)",
              "reversal 10 trials": "Reversal 10 trials (PVR10)",
              reversal: "Reversal (PVR)",
              "re-reversal": "Re-Reversal (RR)",
            },
          };
        }
        return null;
      },
    },
    fiveChoiceStage: {
      kind: "dynamic",
      deps: ["experimentType", "experimentStage"],
      render(data) {
        if (
          data.experimentType === "5-choice" &&
          data.experimentStage === "full session"
        ) {
          return {
            kind: "string",
            variant: "radio",
            label: "5-choice experiment stage",
            options: {
              "4 second stimulus": "4 second stimulus",
              "2 second stimulus": "2 second stimulus",
              "Probe trial": "Probe trial",
            },
          };
        }
        return null;
      },
    },
    probeStimulusDuration: {
      kind: "dynamic",
      deps: ["experimentType", "experimentStage", "fiveChoiceStage"],
      render(data) {
        if (
          data.experimentType === "5-choice" &&
          data.experimentStage === "full session" &&
          data.fiveChoiceStage === "Probe trial"
        ) {
          return {
            kind: "string",
            variant: "radio",
            label: "Probe trial stimulus duration (optional)",
            options: {
              "0.6 s": "0.6 s",
              "0.8 s": "0.8 s",
              "1.0 s": "1.0 s",
              "1.5 s": "1.5 s",
              "2.0 s": "2.0 s",
            },
          };
        }
        return null;
      },
    },
    chamberNumber: {
      kind: "number",
      variant: "input",
      label: "Chamber number (1-12)",
    },
    chamberSerialCode: {
      kind: "string",
      variant: "input",
      label: "Chamber serial code",
    },
    milkshakeBrand: {
      kind: "string",
      variant: "radio",
      label: "Milkshake brand",
      options: {
        "Neilson Strawberry Milkshake": "Neilson Strawberry Milkshake",
        Other: "Other",
      },
    },
    milkshakeBrandOther: {
      kind: "dynamic",
      deps: ["milkshakeBrand"],
      render(data) {
        if (data.milkshakeBrand === "Other") {
          return {
            kind: "string",
            variant: "input",
            label: "Brand Name",
          };
        }
        return null;
      },
    },
    milkshakeExpiration: {
      kind: "date",
      label: "Milkshake batch expiration date",
    },
    trialFailed: {
      kind: "boolean",
      variant: "radio",
      label: "Did the mouse fail the session?",
      description:
        "Optional. Leave this empty for a stage that has no pass/fail criterion.",
    },
    failureReason: {
      kind: "dynamic",
      deps: ["trialFailed"],
      render(data) {
        if (data.trialFailed) {
          return {
            kind: "string",
            variant: "textarea",
            label: "Reason for failure",
          };
        }
        return null;
      },
    },
    additionalComments: {
      kind: "string",
      variant: "textarea",
      label: "Additional Comments",
    },
  },
  clientDetails: {
    estimatedDuration: 2,
    instructions: [
      "Please answer the forms questions as accurately as possible, this form is meant be filled in per mouse used",
    ],
  },
  details: {
    description:
      "This is a form to collect data from a mouses touchscreen session",
    license: "Apache-2.0",
    title: "Mouse Touchscreen form",
  },
  measures: {
    experimentType: {
      kind: "const",
      label: "Touchscreen session type",
      ref: "experimentType",
    },
    experimentStage: {
      kind: "const",
      label: "Touchscreen session stage",
      ref: "experimentStage",
    },
    pvdStage: {
      kind: "const",
      label: "PVD session stage",
      ref: "pvdStage",
    },
    fiveChoiceStage: {
      kind: "const",
      label: "5-choice session stage",
      ref: "fiveChoiceStage",
    },
    probeStimulusDuration: {
      kind: "const",
      label: "Probe trial stimulus duration",
      ref: "probeStimulusDuration",
    },
    chamberNumber: {
      kind: "const",
      label: "Chamber number",
      ref: "chamberNumber",
    },
    chamberSerialCode: {
      kind: "const",
      label: "Chamber serial code",
      ref: "chamberSerialCode",
    },
    milkshakeExpiration: {
      kind: "const",
      label: "Milkshake expiration date",
      ref: "milkshakeExpiration",
    },
    milkshakeBrand: {
      kind: "const",
      label: "Milkshake brand",
      ref: "milkshakeBrand",
    },
    milkshakeBrandOther: {
      kind: "const",
      label: "Other brand",
      ref: "milkshakeBrandOther",
    },
    trialFailed: {
      kind: "const",
      label: "Trial failed",
      ref: "trialFailed",
    },
    failureReason: {
      kind: "const",
      label: "Reason for failure",
      ref: "failureReason",
    },
    additionalComments: {
      kind: "const",
      label: "Additional Comments",
      ref: "additionalComments",
    },
  },
  validationSchema: z.object({
    experimentType: z.enum(["PVD", "5-choice"]),
    experimentStage: z.enum([
      "habituation",
      "habituation2a",
      "habituation2b",
      "initial touch",
      "must touch",
      "must initiate",
      "punish incorrect",
      "full session",
    ]),
    pvdStage: z
      .enum([
        "punish incorrect",
        "acquisition",
        "baseline",
        "reversal 10 trials",
        "reversal",
        "re-reversal",
      ])
      .optional(),
    fiveChoiceStage: z
      .enum(["4 second stimulus", "2 second stimulus", "Probe trial"])
      .optional(),
    probeStimulusDuration: z
      .enum(["0.6 s", "0.8 s", "1.0 s", "1.5 s", "2.0 s"])
      .optional(),
    chamberNumber: z.number().min(1).max(12),
    chamberSerialCode: z.string(),
    milkshakeExpiration: z.date(),
    milkshakeBrand: z.enum(["Neilson Strawberry Milkshake", "Other"]),
    milkshakeBrandOther: z.string().optional(),
    trialFailed: z.boolean().optional(),
    failureReason: z.string().optional(),
    additionalComments: z.string().optional(),
  }),
});
