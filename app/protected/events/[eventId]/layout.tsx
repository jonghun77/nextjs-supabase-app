import Link from "next/link";

export default async function EventLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;

  const tabs = [
    { label: "개요", href: `/protected/events/${eventId}` },
    { label: "공지", href: `/protected/events/${eventId}/announcements` },
    { label: "참여자", href: `/protected/events/${eventId}/participants` },
    { label: "정산", href: `/protected/events/${eventId}/expenses` },
    { label: "카풀", href: `/protected/events/${eventId}/carpool` },
    { label: "설정", href: `/protected/events/${eventId}/settings` },
  ];

  return (
    <div className="flex flex-col gap-6">
      <nav className="flex gap-1 border-b">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className="px-4 py-2 text-sm font-medium hover:text-foreground"
          >
            {tab.label}
          </Link>
        ))}
      </nav>
      {children}
    </div>
  );
}
