type MenuItem = {
  name: string;
  price: number;
  art: "coffee" | "bread" | "latte";
};

// 미션 1 · 바닐라라떼(4,500원)를 추가하세요. art는 "latte"입니다.
export const menu: MenuItem[] = [
  { name: "아메리카노", price: 3000, art: "coffee" },
  { name: "소금빵", price: 3500, art: "bread" },
];
