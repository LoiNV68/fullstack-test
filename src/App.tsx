import { Page, Layout } from "@shopify/polaris";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { campaignSchema } from "./schemas/campaign.schema";
import type { CampaignFormData } from "./schemas/campaign.schema";
import { saveCampaign } from "./services/api";
import { CampaignForm } from "./components/CampaignForm";
import { PreviewTable } from "./components/PreviewTable";
import { useState } from "react";

function App() {
  const methods = useForm<CampaignFormData>({
    resolver: zodResolver(campaignSchema),
    mode: "onChange",
    defaultValues: {
      campaign: "Volume discount #2",
      title: "Buy more and save",
      description: "Apply for all products in store",
      options: [
        { title: "Single", subtitle: "Standard price", label: "", quantity: 1, discountType: "none" },
        { title: "Duo", subtitle: "Save 10%", label: "Popular", quantity: 2, discountType: "percent", amount: 10 }
      ]
    }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data: CampaignFormData) => {
    setIsSubmitting(true);
    try {
      await saveCampaign(data);
      alert("Saved successfully!");
    } catch (error) {
      alert("Failed to save.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Page
      title="Create volume discount"
      backAction={{ content: 'Settings', url: '#' }}
    >
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <Layout>
            <Layout.Section>
              <CampaignForm isSubmitting={isSubmitting} />
            </Layout.Section>

            <Layout.Section variant="oneThird">
              <PreviewTable />
            </Layout.Section>
          </Layout>
        </form>
      </FormProvider>
    </Page>
  );
}

export default App;
