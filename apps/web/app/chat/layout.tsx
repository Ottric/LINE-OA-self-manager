import { Separator } from "@/components/ui/separator";

export default function Layout({
  children,
  chatList,
}: Readonly<{
  children: React.ReactNode;
  chatList: React.ReactNode;
}>) {
  return (
    <>
      <div className="flex-1 m-4">{chatList}</div>
      <Separator className="shrink-0" orientation="vertical" />
      <div className="flex-3 flex">{children}</div>
    </>
  );
}
