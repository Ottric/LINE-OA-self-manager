import { Button } from "@/components/ui/button";

import { Command } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="flex">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">Project ready!</h1>
          <p>You may now add components and start building.</p>
          <p>We&apos;ve already added the button component for you.</p>
          <Button className="mt-2">Button</Button>
        </div>
        <div className="inline-flex items-center font-mono text-xs text-muted-foreground">
          (Press&nbsp;
          <Command className="size-3" />
          &nbsp;+&nbsp;<kbd>d</kbd>&nbsp;to toggle dark mode)
        </div>
      </div>
      <div className="ml-auto">
        <Link href="/chat/test-channel">
          <Button variant="outline">Go to Chat</Button>
        </Link>
      </div>
    </div>
  );
}
