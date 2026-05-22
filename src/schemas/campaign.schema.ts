import { z } from "zod";

export const optionSchema = z.object({
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional(),
  label: z.string().optional(),
  quantity: z.number({ message: "Quantity must be a number" }).min(1, "Must be > 0"),
  discountType: z.string(),
  amount: z.number({ message: "Amount must be a number" }).optional()
}).superRefine((data, ctx) => {
  if (data.discountType !== "none" && (data.amount === undefined || data.amount <= 0)) {
    ctx.addIssue({
      code: "custom",
      message: "Amount is required",
      path: ["amount"]
    });
  }
});

export const campaignSchema = z.object({
  campaign: z.string().min(1, "Campaign is required"),
  title: z.string().optional(),
  description: z.string().optional(),
  options: z.array(optionSchema).min(1, "At least one option is required")
});

export type CampaignFormData = z.infer<typeof campaignSchema>;
