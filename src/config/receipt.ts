/** 領収書ページのアクセスキー（?key= の値） */
export const receiptAccessKey = "onecoin-receipt";

export const receiptConfig = {
  amount: 500,
  description: "入場料",
  taxNote: "（内消費税等含む）",
  maxPeople: 26,
} as const;
