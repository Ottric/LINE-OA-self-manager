const LINE_FRIEND_1 = Array.from({ length: 211 }, (_, i) =>
  (i + 1).toString().padStart(3, "0")
);

const LINE_FRIEND_2 = Array.from({ length: 250 }, (_, i) =>
  (i + 1).toString().padStart(3, "0")
);

const HOLIDAY = Array.from({ length: 182 }, (_, i) =>
  (i + 1).toString().padStart(3, "0")
);

const HAND = Array.from({ length: 222 }, (_, i) =>
  (i + 1).toString().padStart(3, "0")
);

const OFFICE = Array.from({ length: 247 }, (_, i) =>
  (i + 1).toString().padStart(3, "0")
);

const SIGN = Array.from({ length: 239 }, (_, i) =>
  (i + 1).toString().padStart(3, "0")
);

const FOOD = Array.from({ length: 194 }, (_, i) =>
  (i + 1).toString().padStart(3, "0")
);

const LIFESTYLE = Array.from({ length: 188 }, (_, i) =>
  (i + 1).toString().padStart(3, "0")
);

const LIFEGOODS = Array.from({ length: 248 }, (_, i) =>
  (i + 1).toString().padStart(3, "0")
);

export const LINE_EMOJIS = [
  // line friend 1
  {
    name: "line-friend-1",
    label: "smile" as const,
    productId: "670e0cce840a8236ddd4ee4c",
    emojis: LINE_FRIEND_1,
  },
  // line friend 2
  {
    name: "line-friend-2",
    label: "smile-plus" as const,
    productId: "5ac1bfd5040ab15980c9b435",
    emojis: LINE_FRIEND_2,
  },
  // holiday
  {
    name: "holiday",
    label: "party-popper" as const,
    productId: "5ac2213e040ab15980c9b447",
    emojis: HOLIDAY,
  },
  // hand
  {
    name: "hand",
    label: "handshake" as const,
    productId: "5ac21e6c040ab15980c9b444",
    emojis: HAND,
  },
  // office
  {
    name: "office",
    label: "printer" as const,
    productId: "5ac22b23040ab15980c9b44d",
    emojis: OFFICE,
  },
  // sign
  {
    name: "sign",
    label: "octagon-alert" as const,
    productId: "5ac21a18040ab15980c9b43e",
    emojis: SIGN,
  },
  // food
  {
    name: "food",
    label: "salad" as const,
    productId: "5ac1de17040ab15980c9b438",
    emojis: FOOD,
  },
  // lifestyle
  {
    name: "lifestyle",
    label: "shopping-bag" as const,
    productId: "5ac2216f040ab15980c9b448",
    emojis: LIFESTYLE,
  },
  // lifegoods
  {
    name: "lifegoods",
    label: "chess-rook" as const,
    productId: "5ac21542031a6752fb806d55",
    emojis: LIFEGOODS,
  },
];
