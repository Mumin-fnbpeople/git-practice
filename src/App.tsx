import { useState } from "react";
import { menu } from "./menu";
import { discount } from "./discount";
import { points } from "./points";
import { notice } from "./notice";

const icons = { coffee: "☕", bread: "🥐", latte: "🥤" };
const won = (amount: number) => amount.toLocaleString("ko-KR") + "원";

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [result, setResult] = useState("");
  const items = menu.filter(item => cart[item.name] > 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * cart[item.name], 0);
  const saved = discount(subtotal);
  const total = subtotal - saved;

  function change(name: string, delta: number) {
    setCart(prev => ({ ...prev, [name]: Math.max(0, (prev[name] ?? 0) + delta) }));
    setResult("");
  }

  function reset(message = "") {
    setCart({});
    setResult(message);
  }

  return (
    <>
      <header><b>✳ Morning Club</b><span>연습용 키오스크</span></header>
      <main>
        <section>
          <small>ALL DAY CAFÉ</small>
          <h1>오늘의 메뉴</h1>
          <p id="notice">{notice}</p>
          <div id="menu">
            {menu.map(({ name, art, price }) => (
              <button key={name} className="card" onClick={() => change(name, 1)}>
                <div className={"art " + art} aria-hidden="true">{icons[art]}</div>
                <strong><i aria-hidden="true">+</i>{name}</strong>
                <span>{won(price)}</span>
              </button>
            ))}
          </div>
        </section>
        <aside>
          <h2>내 주문 <button id="reset" onClick={() => reset()}>비우기</button></h2>
          <div id="cart">
            {!items.length && "메뉴를 눌러 담아 보세요."}
            {items.map(({ name }) => (
              <div className="row" key={name}>
                {name}
                <div>
                  <button aria-label={name + " 빼기"} onClick={() => change(name, -1)}>−</button>
                  {" "}{cart[name]}{" "}
                  <button aria-label={name + " 추가"} onClick={() => change(name, 1)}>+</button>
                </div>
              </div>
            ))}
          </div>
          <div aria-live="polite">
            <p>상품 금액 <b id="subtotal">{won(subtotal)}</b></p>
            <p>할인 <b id="discount">{won(saved ? -saved : 0)}</b></p>
            <p>적립 예정 <b id="points">{points(total).toLocaleString("ko-KR")}P</b></p>
            <h2>결제 금액 <span id="total">{won(total)}</span></h2>
          </div>
          <button id="order" disabled={!items.length}
            onClick={() => reset(won(total) + " 연습 주문 완료!")}>주문하기</button>
          <div role="status" id="result">{result}</div>
        </aside>
      </main>
    </>
  );
}
