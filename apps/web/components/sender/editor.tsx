"use client";

import { cn } from "@/lib/utils";

import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";

export function Editor() {
  return (
    <>
      <RichTextPlugin
        contentEditable={
          <ContentEditable
            className={cn("m-4 w-full text-lg leading-7 outline-none")}
          />
        }
        ErrorBoundary={({ children }) => children}
      />

      <HistoryPlugin />
    </>
  );
}
