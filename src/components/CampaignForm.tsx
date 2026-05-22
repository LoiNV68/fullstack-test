import { Card, FormLayout, TextField, Button, Layout, Text, Box } from "@shopify/polaris";
import { useFormContext, Controller, useFieldArray } from "react-hook-form";
import type { CampaignFormData } from "../schemas/campaign.schema";
import { OptionCard } from "./OptionCard";


export function CampaignForm({ isSubmitting }: { isSubmitting: boolean }) {
  const { control, formState: { errors } } = useFormContext<CampaignFormData>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "options"
  });

  const handleAddOption = () => {
    const lastQuantity = fields.length > 0 ? fields[fields.length - 1].quantity : 0;
    append({
      title: "",
      subtitle: "",
      label: "",
      quantity: lastQuantity + 1,
      discountType: "none",
      amount: undefined
    });
  };


  return (
    <Layout>
      <Layout.Section>
        <Card>
          <Box padding="400">
            <Text as="h2" variant="headingMd" fontWeight="bold">General</Text>
            <Box paddingBlockStart="400">
              <FormLayout>
                <Controller
                  control={control}
                  name="campaign"
                  render={({ field }) => (
                    <TextField
                      label="Campaign"
                      value={field.value}
                      onChange={field.onChange}
                      autoComplete="off"
                      error={errors.campaign?.message}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="title"
                  render={({ field }) => (
                    <TextField
                      label="Title"
                      value={field.value}
                      onChange={field.onChange}
                      autoComplete="off"
                      error={errors.title?.message}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="description"
                  render={({ field }) => (
                    <TextField
                      label="Description"
                      value={field.value}
                      onChange={field.onChange}
                      autoComplete="off"
                    />
                  )}
                />
              </FormLayout>
            </Box>
          </Box>
        </Card>
      </Layout.Section>

      <Layout.Section>
        <Card>
          <Box padding="400">
            <Text as="h2" variant="headingMd" fontWeight="bold">Volume discount rule</Text>
          </Box>
          <Box padding="400">
            {fields.map((field, index) => (
              <OptionCard
                key={field.id}
                index={index}
                onRemove={() => remove(index)}
              />
            ))}

            <Box paddingBlockStart="400">
              <Button
                fullWidth
                onClick={handleAddOption}
                variant="primary"
                tone="critical"
              >
                + Add option
              </Button>
            </Box>

            <Box paddingBlockStart="400">
              <Button submit variant="primary" loading={isSubmitting}>
                Save
              </Button>
            </Box>
            {errors.options?.root?.message && <div style={{color: "red", marginTop: "8px"}}>{errors.options.root.message}</div>}
          </Box>
        </Card>
      </Layout.Section>
    </Layout>
  );
}
