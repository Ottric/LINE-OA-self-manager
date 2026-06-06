export type SerializedEmoji = {
  type: "emoji";
  productId: string;
  emojiId: string;
};

export type SerializedMessage = {
  text: string;
  emojis: Record<string, SerializedEmoji>;
};
