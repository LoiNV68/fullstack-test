export async function saveCampaign(data: any) {
  return fetch("https://docs.google.com/document/d/1Xrvp1fbS030dK8-KDvD8KGgPh8K3ADwmId1ijypVNxM/edit?tab=t.0", {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json"
    }
  });
}
