export default async function EventSettingsPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;

  return <div>이벤트 설정 준비 중 (ID: {eventId})</div>;
}
