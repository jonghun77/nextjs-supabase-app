export default async function EventOverviewPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;

  return <div>이벤트 개요 준비 중 (ID: {eventId})</div>;
}
