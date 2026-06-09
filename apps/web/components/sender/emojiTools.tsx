"use client";

import {
  Tabs,
  TabsContent,
  TabsContents,
  TabsList,
  TabsTrigger,
} from "@/components/animate-ui/components/radix/tabs";
import { Button } from "@/components/ui/button";
import { EMOJI_CATEGORIES } from "@/lib/emoji";
import { LINE_EMOJIS } from "@/lib/line-emoji";

import { useContext } from "react";

import { DynamicIcon } from "lucide-react/dynamic";

import { SenderContext } from "./provider";

export function EmojiTools() {
  return (
    <Tabs defaultValue="line" className="w-full">
      <TabsList className="rounded-full **:data-[slot=motion-highlight]:rounded-full bg-primary dark:bg-foreground/30 dark:**:data-[slot=motion-highlight]:bg-background">
        <TabsTrigger key="line" value="line">
          <img
            src="/line-emoji/670e0cce840a8236ddd4ee4c/018.png"
            className="size-5"
          />
        </TabsTrigger>
        <TabsTrigger key="text" value="text">
          😍
        </TabsTrigger>
      </TabsList>
      <TabsContents style={{ overflow: "visible" }}>
        <TabsContent key="text" value="text">
          <TextEmojiTab />
        </TabsContent>
        <TabsContent key="line" value="line">
          <LineEmojiTab />
        </TabsContent>
      </TabsContents>
    </Tabs>
  );
}

function TextEmojiTab() {
  const { insertText } = useContext(SenderContext);
  return (
    <Tabs defaultValue="Emotions" className="w-full">
      <TabsList className="absolute z-10 -top-11 left-20">
        {EMOJI_CATEGORIES.map((category) => (
          <TabsTrigger key={category.name} value={category.name}>
            {category.label}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContents>
        {EMOJI_CATEGORIES.map((category) => (
          <TabsContent key={category.name} value={category.name}>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(2.5rem,1fr))] auto-rows-[2.5rem] grid-auto-rows-[2.5rem] gap-2 h-40 overflow-y-auto scrollbar-thin rounded-lg border bg-muted scrollbar-thumb-muted-foreground overflow-x-hidden p-2">
              {category.emojis.map((emoji, index) => (
                <Button
                  key={index}
                  variant={null}
                  size="icon-lg"
                  className="place-self-center text-2xl hover:scale-120 transition-transform"
                  onClick={() => insertText(emoji)}
                >
                  {emoji}
                </Button>
              ))}
            </div>
          </TabsContent>
        ))}
      </TabsContents>
    </Tabs>
  );
}

function LineEmojiTab() {
  const { insertEmoji } = useContext(SenderContext);
  return (
    <Tabs defaultValue="line-friend-1" className="w-full">
      <TabsList className="absolute z-10 -top-11 left-20">
        {LINE_EMOJIS.map((category) => (
          <TabsTrigger key={category.name} value={category.name}>
            <DynamicIcon name={category.label} className="size-5" />
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContents>
        {LINE_EMOJIS.map((category) => {
          const productId = category.productId;

          return (
            <TabsContent key={category.name} value={category.name}>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(2.5rem,1fr))] auto-rows-[2.5rem] grid-auto-rows-[2.5rem] gap-2 h-40 overflow-y-auto scrollbar-thin rounded-lg border bg-muted scrollbar-thumb-muted-foreground overflow-x-hidden p-2">
                {category.emojis.map((emoji, index) => (
                  <Button
                    key={index}
                    variant={null}
                    size="icon-lg"
                    className="place-self-center text-lg hover:scale-120 transition-transform"
                    onClick={() => insertEmoji(productId, emoji)}
                  >
                    <img
                      src={`/line-emoji/${productId}/${emoji}.png`}
                      className="size-8"
                    />
                  </Button>
                ))}
              </div>
            </TabsContent>
          );
        })}
      </TabsContents>
    </Tabs>
  );
}
