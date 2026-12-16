/* eslint-disable perfectionist/sort-objects */

const { defineInstrument } = await import(
  "/runtime/v1/@opendatacapture/runtime-core/index.js"
);
const { z } = await import("/runtime/v1/zod@3.23.x/index.js");

export default defineInstrument({
  kind: "FORM",
  language: "en",
  tags: ["Mouse", "Sample", "Storage", "Transfer"],
  internal: {
    edition: 1,
    name: "MOUSE_SAMPLE_TRANSFER_FORM",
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
    storageSolution: {
      kind: "string",
      variant: "select",
      label: "Solution the sample is transferred into",
      options: {
        Ethanol: "Ethanol 70%",
        "Sodium Azide": "Sodium Azide",
        "Gadolinium Bath": "Gadolinium Bath",
        PFA: "PFA",
        None: "None",
        Other: "Other",
      },
    },
    storageSolutionOther: {
      kind: "dynamic",
      deps: ["storageSolution"],
      render(data) {
        if (data.storageSolution === "Other") {
          return {
            kind: "string",
            variant: "input",
            label: "Specify the other solution",
          };
        }
        return null;
      },
    },
    storageType: {
      kind: "string",
      variant: "select",
      label: "Sample storage type",
      options: {
        Fridge: "Fridge",
        "-20° Freezer": "-20° Freezer",
        "-80° Freezer": "-80° Freezer",
        "Room temperature storage": "Room temperature storage",
      },
    },
  },
  clientDetails: {
    estimatedDuration: 1,
    instructions: [
      "To be filled in each time a sample from the mouse is transferred into a different solution or storage, also for an intermediate solution. Fill in one form for each sample.",
    ],
  },
  details: {
    description:
      "A form to track the transfer of a sample from a mouse into a storage solution and storage type.",
    license: "Apache-2.0",
    title: "Mouse Sample Transfer Form",
  },
  measures: {
    sample: {
      kind: "const",
      ref: "sample",
    },
    storageSolution: {
      kind: "const",
      ref: "storageSolution",
    },
    storageSolutionOther: {
      kind: "const",
      ref: "storageSolutionOther",
    },
    storageType: {
      kind: "const",
      ref: "storageType",
    },
  },
  validationSchema: z
    .object({
      sample: z.enum([
        "Brain",
        "Gut",
        "Fat tissue",
        "Heart",
        "Liver",
        "Tail",
        "Blood",
      ]),
      storageSolution: z.enum([
        "Ethanol",
        "Sodium Azide",
        "Gadolinium Bath",
        "PFA",
        "None",
        "Other",
      ]),
      storageSolutionOther: z.string().optional(),
      storageType: z.enum([
        "Fridge",
        "-20° Freezer",
        "-80° Freezer",
        "Room temperature storage",
      ]),
    })
    .superRefine((data, ctx) => {
      if (data.storageSolution === "Other" && !data.storageSolutionOther) {
        ctx.addIssue({
          code: "custom",
          path: ["storageSolutionOther"],
          message: "Specify the other solution.",
        });
      }
    }),
});
