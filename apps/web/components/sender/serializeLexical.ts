import { $getRoot, $isTextNode, ElementNode, LexicalNode } from "lexical";
import Crypto from "node:crypto";

import { EmojiNode } from "./EmojiNode";
import { SerializedMessage } from "./type";

function generateEmojiKey() {
  return `emoji_${Crypto.randomBytes(2).toString("hex")}`;
}

export function serializeLexical(): SerializedMessage {
  const emojis: SerializedMessage["emojis"] = {};

  let text = "";

  function walk(node: LexicalNode) {
    if ($isTextNode(node)) {
      text += node.getTextContent();
      return;
    }

    if (node instanceof EmojiNode) {
      const key = generateEmojiKey();

      emojis[key] = {
        type: "emoji",
        productId: node.__productId,
        emojiId: node.__emojiId,
      };

      text += `{${key}}`;
      return;
    }

    if (node instanceof ElementNode) {
      node.getChildren().forEach(walk);

      if (node.getType() === "paragraph") {
        text += "\n";
      }
    }
  }

  $getRoot().getChildren().forEach(walk);

  return {
    text: text.replace(/\n$/, ""),
    emojis,
  };
}
