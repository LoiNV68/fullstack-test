import { Card, DataTable, Box, Text } from "@shopify/polaris";
import { useFormContext, useWatch } from "react-hook-form";
import type { CampaignFormData } from "../schemas/campaign.schema";

export function PreviewTable() {
  const { control } = useFormContext<CampaignFormData>();
  const options = useWatch({ control, name: "options" }) || [];
  const title = useWatch({ control, name: "title" });
  const description = useWatch({ control, name: "description" });

  const rows = options.map((opt) => {
    const amountDisplay = opt.discountType === "none"
      ? ""
      : opt.amount !== undefined
        ? `${opt.amount}${opt.discountType === "percent" ? "%" : "$"}`
        : "";

    return [
      opt.title || "",
      opt.discountType === "none" ? "None" : opt.discountType === "percent" ? "% discount" : "Discount / each",
      opt.quantity?.toString() || "",
      amountDisplay
    ];
  });

  return (
    <Card>
      <Box padding="400">
        <Text as="h2" variant="headingMd" fontWeight="bold">Preview</Text>
        <Box paddingBlockStart="400" paddingBlockEnd="400">
          <div style={{ textAlign: "center" }}>
            <Text as="h3" variant="headingLg" fontWeight="bold">
              {title || "Buy more and save"}
            </Text>
            <Text as="p" tone="subdued">
              {description || "Apply for all products in store"}
            </Text>
          </div>
        </Box>
        <DataTable
          columnContentTypes={["text", "text", "numeric", "text"]}
          headings={["Title", "Discount Type", "Quantity", "Amount"]}
          rows={rows}
          hideScrollIndicator
        />
      </Box>
    </Card>
  );
}
