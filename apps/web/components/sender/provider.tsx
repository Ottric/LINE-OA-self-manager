"use client";

import { createContext } from "react";

import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $createTextNode, $insertNodes } from "lexical";

import { $createEmojiNode } from "./EmojiNode";
import { serializeLexical } from "./serializeLexical";
import { SerializedMessage } from "./type";

export const SenderContext = createContext({
  insertEmoji: (productId: string, emojiId: string) => {},
  insertText: (text: string) => {},
  serialize: (): SerializedMessage => ({ text: "", emojis: {} }),
});

export function SenderProvider({ children }: { children: React.ReactNode }) {
  const [editor] = useLexicalComposerContext();

  const insertEmoji = (productId: string, emojiId: string) => {
    editor.update(() => {
      $insertNodes([$createEmojiNode(productId, emojiId)]);
    });
  };

  const insertText = (text: string) => {
    editor.update(() => {
      $insertNodes([$createTextNode(text)]);
    });
  };

  const serialize = () => {
    return editor.getEditorState().read(() => {
      const result = serializeLexical();
      return result;
    });
  };

  return (
    <SenderContext.Provider value={{ insertEmoji, insertText, serialize }}>
      {children}
    </SenderContext.Provider>
  );
}
