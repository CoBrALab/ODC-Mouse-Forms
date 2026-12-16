/* eslint-disable perfectionist/sort-objects */

const { defineInstrument } = await import(
  "/runtime/v1/@opendatacapture/runtime-core/index.js"
);
const { z } = await import("/runtime/v1/zod@3.23.x/index.js");

export default defineInstrument({
  kind: "FORM",
  language: "en",
  tags: ["Mouse", "Sample", "Storage", "End of sample"],
  internal: {
    edition: 1,
    name: "MOUSE_END_OF_SAMPLE_FORM",
  },
  defaultMeasureVisibility: "visible",
  content: {
    sample: {
      kind: "string",
      variant: "select",
      label: "Sample",
      options: {
        Brain: "Brain",
        Gut: "Gut",
        "Fat tissue": "Fat tissue",
        Heart: "Heart",
        Liver: "Liver",
        Tail: "Tail",
        Blood: "Blood",
      },
    },
    sampleOutcome: {
      kind: "string",
      variant: "textarea",
      label: "Describe what happened to this sample",
      description:
        'For example: "brain was sliced for immunofluorescence" or "gut was shipped to collaborator".',
    },
  },
  clientDetails: {
    estimatedDuration: 1,
    instructions: [
      "To be filled in when a stored sample from the mouse is no longer tracked, for example when it is cut up and used for a study, sent away or discarded. Fill in one form for each sample.",
    ],
  },
  details: {
    description:
      "A form to record that a stored sample from a mouse no longer exists as a tracked sample, and what happened to it.",
    license: "Apache-2.0",
    title: "Mouse End Of Sample Form",
  },
  measures: {
    sample: {
      kind: "const",
      ref: "sample",
    },
    sampleOutcome: {
      kind: "const",
      ref: "sampleOutcome",
    },
  },
  validationSchema: z.object({
    sample: z.enum([
      "Brain",
      "Gut",
      "Fat tissue",
      "Heart",
      "Liver",
      "Tail",
      "Blood",
    ]),
    sampleOutcome: z.string().min(1),
  }),
});
