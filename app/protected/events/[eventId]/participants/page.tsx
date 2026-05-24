export default async function ParticipantsPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;

  return <div>참여자 관리 준비 중 (ID: {eventId})</div>;
}
