export default async function ExpensesPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;

  return <div>정산 준비 중 (ID: {eventId})</div>;
}
