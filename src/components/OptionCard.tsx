import { FormLayout, TextField, Select, Button, InlineGrid, Box, Divider } from "@shopify/polaris";
import { useFormContext, Controller, useWatch } from "react-hook-form";
import type { CampaignFormData } from "../schemas/campaign.schema";
import { Trash2 } from "lucide-react";

export function OptionCard({ index, onRemove }: { index: number, onRemove: () => void }) {
  const { control, formState: { errors } } = useFormContext<CampaignFormData>();
  const discountType = useWatch({ control, name: `options.${index}.discountType` });

  const discountOptions = [
    { label: "None", value: "none" },
    { label: "% discount", value: "percent" },
    { label: "Discount / each", value: "fixed" }
  ];

  const optionErrors = errors.options?.[index];

  return (
    <Box>
      <div style={{ position: 'relative', border: '1px solid #E1E3E5', borderRadius: '8px', marginBottom: '16px', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px' }}>
          <div style={{
            backgroundColor: '#ED4D2D',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '0 0 8px 0',
            fontWeight: 'bold',
            position: 'absolute',
            top: 0,
            left: 0,
            fontSize: '12px'
          }}>
            OPTION {index + 1}
          </div>
          <div style={{ marginLeft: 'auto', marginTop: '-8px', marginRight: '-8px' }}>
            <Button icon={<Trash2 size={20} color="#8C9196" />} variant="plain" onClick={onRemove} />
          </div>
        </div>

        <Box padding="400" paddingBlockStart="0">
          <FormLayout>
            <InlineGrid columns={3} gap="400">
              <Controller
                control={control}
                name={`options.${index}.title`}
                render={({ field }) => (
                  <TextField
                    label="Title"
                    value={field.value}
                    onChange={field.onChange}
                    autoComplete="off"
                    error={optionErrors?.title?.message}
                  />
                )}
              />
              <Controller
                control={control}
                name={`options.${index}.subtitle`}
                render={({ field }) => (
                  <TextField
                    label="Subtitle"
                    value={field.value || ""}
                    onChange={field.onChange}
                    autoComplete="off"
                  />
                )}
              />
              <Controller
                control={control}
                name={`options.${index}.label`}
                render={({ field }) => (
                  <TextField
                    label="Label (optional)"
                    value={field.value || ""}
                    onChange={field.onChange}
                    autoComplete="off"
                  />
                )}
              />
            </InlineGrid>

            <InlineGrid columns={3} gap="400">
              <Controller
                control={control}
                name={`options.${index}.quantity`}
                render={({ field }) => (
                  <TextField
                    label="Quantity"
                    type="number"
                    value={field.value !== undefined ? String(field.value) : ""}
                    onChange={(v) => field.onChange(v ? Number(v) : undefined)}
                    autoComplete="off"
                    error={optionErrors?.quantity?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name={`options.${index}.discountType`}
                render={({ field }) => (
                  <Select
                    label="Discount type"
                    options={discountOptions}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />

              {discountType !== "none" && (
                <Controller
                  control={control}
                  name={`options.${index}.amount`}
                  render={({ field }) => (
                    <TextField
                      label="Amount"
                      type="number"
                      value={field.value !== undefined ? String(field.value) : ""}
                      onChange={(v) => field.onChange(v ? Number(v) : undefined)}
                      suffix={discountType === "percent" ? "%" : "$"}
                      autoComplete="off"
                      error={optionErrors?.amount?.message}
                    />
                  )}
                />
              )}
            </InlineGrid>
          </FormLayout>
        </Box>
      </div>
      <Divider />
      <Box paddingBlockEnd="400" />
    </Box>
  );
}
