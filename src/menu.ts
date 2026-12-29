type MenuItem = {
  name: string;
  price: number;
  art: "coffee" | "bread" | "latte";
};

// 미션 1 · 메뉴 목록
export const menu: MenuItem[] = [
  { name: "아메리카노", price: 3000, art: "coffee" },
  { name: "소금빵", price: 3500, art: "bread" },
  { name: "베이글", price: 5500, art: "bread" },
  { name: "토마토 주스,", price: 4500, art: "coffee" },
  { name: "토마토 주스,", price: 4500, art: "coffee" },
  { name: "토마토 주스,", price: 4500, art: "coffee" },
  { name: "토마토 주스,", price: 4500, art: "coffee" },
  { name: "토마토 주스,", price: 4500, art: "coffee" },
];
