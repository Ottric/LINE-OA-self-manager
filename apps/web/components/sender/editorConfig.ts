import { EmojiNode } from "./EmojiNode";

export const editorConfig = {
  namespace: "chat-editor",

  theme: {},

  onError(error: Error) {
    throw error;
  },

  nodes: [EmojiNode],
};
