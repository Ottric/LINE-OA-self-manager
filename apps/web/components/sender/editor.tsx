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
            className={cn(
              "m-4 w-[calc(100%-3.5rem)] text-xl leading-7 outline-none"
            )}
          />
        }
        placeholder={
          <span className="text-muted-foreground absolute text-xl top-1/2 left-6 -translate-y-1/2 pointer-events-none">
            Type your message...
          </span>
        }
        ErrorBoundary={({ children }) => children}
      />

      <HistoryPlugin />
    </>
  );
}
