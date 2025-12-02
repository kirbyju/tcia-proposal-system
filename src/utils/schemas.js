import { z } from "zod";

export const collectionProposalSchema = z.object({
    submitterName: z.string().min(1, "Name is required"),
    submitterEmail: z.string().email("Invalid email address"),
    submitterInstitution: z.string().min(1, "Institution is required"),

    collectionName: z.string().min(1, "Collection name is required"),
    description: z.string().min(10, "Please provide a brief description"),
    fundingSource: z.string().optional(),

    modalities: z.string().min(1, "Please list modalities (e.g., CT, MRI)"),
    subjectCount: z.string().min(1, "Estimated number of subjects is required"),
    dataSize: z.string().optional(),

    irbStatus: z.enum(["approved", "pending", "exempt", "not_applicable"], {
        errorMap: () => ({ message: "Please select an IRB status" }),
    }),

    agreeToDsa: z.literal(true, {
        errorMap: () => ({ message: "You must agree to sign the Data Submission Agreement" }),
    }),
});

export const analysisProposalSchema = z.object({
    submitterName: z.string().min(1, "Name is required"),
    submitterEmail: z.string().email("Invalid email address"),
    submitterInstitution: z.string().min(1, "Institution is required"),

    analysisTitle: z.string().min(1, "Analysis title is required"),
    parentCollection: z.string().min(1, "Parent collection name is required"),
    description: z.string().min(10, "Please provide a brief description"),

    analysisType: z.string().min(1, "Analysis type is required (e.g., Segmentation)"),
    subjectCount: z.string().min(1, "Number of subjects is required"),

    agreeToDsa: z.literal(true, {
        errorMap: () => ({ message: "You must agree to sign the Data Submission Agreement" }),
    }),
});
