"use client";

import { Editor } from "@/components/sender/editor";
import { SenderContext } from "@/components/sender/provider";
import { SerializedMessage } from "@/components/sender/type";
import { Separator } from "@/components/ui/separator";

import { use, useContext, useState } from "react";

export default function Page({
  params,
}: {
  params: Promise<{ channelId: string; chatId: string }>;
}) {
  const [message, setMessage] = useState<SerializedMessage>({
    text: "",
    emojis: {},
  });
  const { channelId, chatId } = use(params);
  const { serialize, insertText, insertEmoji } = useContext(SenderContext);
  return (
    <div className="flex h-full w-full">
      <div className="grow m-4">
        <Editor />
        <button
          className="mt-4 px-4 py-2 rounded bg-primary text-primary-foreground"
          onClick={() => insertText("🥪")}
        >
          Insert Text
        </button>
        <button
          className="mt-4 px-4 py-2 rounded bg-primary text-primary-foreground"
          onClick={() => insertEmoji("670e0cce840a8236ddd4ee4c", "042")}
        >
          Insert Emoji
        </button>
      </div>
      <Separator className="shrink-0" orientation="vertical" />
      <div className="w-xl flex items-center justify-center">
        <pre className="text-sm text-muted-foreground">
          {JSON.stringify(message, null, 2)}
        </pre>
        <button
          className="absolute bottom-4 right-4 px-4 py-2 rounded bg-primary text-primary-foreground"
          onClick={() => setMessage(serialize())}
        >
          Serialize
        </button>
      </div>
    </div>
  );
}
