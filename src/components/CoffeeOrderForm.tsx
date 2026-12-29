import { useState } from "react";

export const CoffeeOrderForm = () => {
  const [drink, setDrink] = useState("");
  const [size, setSize] = useState("medium");
  const [toGo, setToGo] = useState(false);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Заказ: ", drink, toGo);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={drink}
          onChange={(e) => setDrink(e.target.value)}
        />
        <button type="submit">Заказать</button>
        <select value={size} onChange={(e) => setSize(e.target.value)}>
          <option value="small">Маленький (250мл)</option>
          <option value="medium">Средний (350 мл)</option>
          <option value="large">Большой (450 мл)</option>
        </select>
        <label>
          С собой
          <input
            type="checkbox"
            checked={toGo}
            onChange={(e) => setToGo(e.target.checked)}
          />
        </label>
      </form>
      <p>Напиток: {drink}</p>
      <p>Размер: {size}</p>
    </div>
  );
};
