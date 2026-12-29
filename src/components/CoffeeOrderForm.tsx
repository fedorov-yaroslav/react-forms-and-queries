import "../App.css";
import { useState } from "react";

type Drink = "espresso" | "cappuccino" | "latte";
type Size = "S" | "M" | "L";
type Addon = "Овсяное молоко" | "Сироп" | "Корица";

export const CoffeeOrderForm = () => {
  const [clientName, setClientName] = useState("");
  const [drink, setDrink] = useState<Drink>("espresso");
  const [size, setSize] = useState<Size>("M");
  const [count, setCount] = useState(1);
  const [lid, setLid] = useState(true);
  const [addons, setAddons] = useState<Addon[]>([]);
  const [comment, setComment] = useState("");

  const toggleAddon = (addon: Addon) => {
    if (addons.includes(addon)) {
      setAddons(addons.filter((item) => item !== addon));
    } else {
      setAddons([...addons, addon]);
    }
  };

  return (
    <div className="container">
      <h2>Заказ кофе</h2>
      <form>
        <label htmlFor="clientName">
          Имя клиента
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            id="clientName"
          />
        </label>
        <select
          value={drink}
          onChange={(e) => setDrink(e.target.value as Drink)}
        >
          <option value="espresso">Эспрессо</option>
          <option value="cappuccino">Капучино</option>
          <option value="latte">Латте</option>
        </select>
        <label>
          <input
            type="radio"
            name="size"
            value="M"
            checked={size === "M"}
            onChange={(e) => setSize(e.target.value as Size)}
          />
          M (Средний)
        </label>
        <label>
          <input
            type="radio"
            name="size"
            value="S"
            checked={size === "S"}
            onChange={(e) => setSize(e.target.value as Size)}
          />{" "}
          S (Маленький)
        </label>
        <label>
          <input
            type="radio"
            name="size"
            value="L"
            checked={size === "L"}
            onChange={(e) => setSize(e.target.value as Size)}
          />{" "}
          L (Большой)
        </label>
        <input
          type="number"
          min="1"
          max="10"
          placeholder="Стаканов: "
          value={count}
          onChange={(e) => setCount(Number(e.target.value) || 1)}
        />
        <label>
          Крышка
          <input
            type="checkbox"
            checked={lid}
            onChange={(e) => setLid(e.target.checked)}
          />
        </label>
        <label>
          Овсяное молоко
          <input
            type="checkbox"
            checked={addons.includes("Овсяное молоко")}
            onChange={() => toggleAddon("Овсяное молоко")}
          />
        </label>
        <label>
          Сироп
          <input
            type="checkbox"
            checked={addons.includes("Сироп")}
            onChange={() => toggleAddon("Сироп")}
          />
        </label>
        <label>
          Корица
          <input
            type="checkbox"
            checked={addons.includes("Корица")}
            onChange={() => toggleAddon("Корица")}
          />
        </label>
        <textarea
          name="comment"
          placeholder="Комментарий бариста"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        ></textarea>
      </form>
      <h2>Результат: </h2>
      <p>Имя: {clientName.trim() || "Гость"}</p>
      <p>Кофе: {drink}</p>
      <p>Размер: {size}</p>
      <p>Порций: {count}</p>
      <p>Крышка: {lid ? "нужна" : "не нужна"}</p>
      <p>Добавки: {addons.join(", ") || "нет"}</p>
      <p>Комментарий бариста: {comment || "нет"}</p>
    </div>
  );
};
