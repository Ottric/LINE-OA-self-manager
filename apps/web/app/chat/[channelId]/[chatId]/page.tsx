"use client";

import { Editor } from "@/components/sender/editor";
import { EmojiTools } from "@/components/sender/emojiTools";
import { SenderContext } from "@/components/sender/provider";
import { SerializedMessage } from "@/components/sender/type";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { use, useContext, useState } from "react";

import { ArrowUp } from "lucide-react";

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
      <div className="flex-1 flex flex-col relative">
        <div className="bg-muted border rounded-lg w-full h-full flex-1" />
        <Separator />
        <div className="w-full my-4 gap-4 flex flex-col">
          <div className="flex items-center gap-4 mx-4">
            <EmojiTools />
          </div>
          <div className="border rounded-4xl px-2 w-[calc(100%-2rem)] relative translate-x-4 dark:bg-muted">
            <Editor />
            <Button
              className="absolute right-2 bottom-3 rounded-full p-2"
              onClick={() => {
                console.log(JSON.stringify(serialize(), null, 2));
              }}
              size="icon-lg"
            >
              <ArrowUp />
            </Button>
          </div>
        </div>
      </div>
      <Separator className="shrink-0" orientation="vertical" />
      <div className="max-w-xl min-w-md flex flex-1 items-center justify-center">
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
