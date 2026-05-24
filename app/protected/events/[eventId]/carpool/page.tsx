export default async function CarpoolPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;

  return <div>카풀 준비 중 (ID: {eventId})</div>;
}
