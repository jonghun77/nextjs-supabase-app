export default async function InvitePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  return <div>초대 코드: {code} 준비 중</div>;
}
