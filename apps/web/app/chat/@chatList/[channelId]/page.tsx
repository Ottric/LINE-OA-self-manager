export default async function Page({
  params,
}: {
  params: Promise<{ channelId: string }>;
}) {
  const { channelId } = await params;
  return (
    <div className="flex items-center justify-center h-full">
      <h1 className="text-muted-foreground">
        Chatting in channel: {channelId}
      </h1>
    </div>
  );
}
