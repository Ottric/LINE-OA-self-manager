"use client";

import { cn } from "@/lib/utils";

import { DecoratorNode, NodeKey } from "lexical";

export type EmojiPayload = {
  productId: string;
  emojiId: string;
};

export class EmojiNode extends DecoratorNode<React.ReactElement> {
  __productId: string;
  __emojiId: string;

  static getType(): string {
    return "emoji";
  }

  static clone(node: EmojiNode): EmojiNode {
    return new EmojiNode(node.__productId, node.__emojiId, node.__key);
  }

  constructor(productId: string = "", emojiId: string = "", key?: NodeKey) {
    super(key);

    this.__productId = productId;
    this.__emojiId = emojiId;
  }

  getEmojiData() {
    return {
      productId: this.__productId,
      emojiId: this.__emojiId,
    };
  }

  createDOM(): HTMLElement {
    const span = document.createElement("span");
    return span;
  }

  updateDOM(): false {
    return false;
  }

  decorate(): React.ReactElement {
    return (
      <span style={{ position: "relative", display: "inline-block" }}>
        &emsp;
        <span
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url("https://stickershop.line-scdn.net/sticonshop/v1/sticon/${this.__productId}/android/${this.__emojiId}.png")`,
            backgroundPosition: "center",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
      </span>
    );
  }
}

export function $createEmojiNode(productId: string, emojiId: string) {
  return new EmojiNode(productId, emojiId);
}
