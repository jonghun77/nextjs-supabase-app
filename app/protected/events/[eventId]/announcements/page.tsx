export default async function AnnouncementsPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;

  return <div>공지사항 준비 중 (ID: {eventId})</div>;
}
