import { useState } from "react";

export const NewsLetterForm = () => {
  const [email, setEmail] = useState<string>("");
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);

  const isValid = email.includes("@") && email.trim().includes(".");

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValid) return;
    setIsSubscribed(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={handleEmailChange}
        placeholder="you@example.com"
      />
      <button type="submit" disabled={!isValid}>
        Отправить
      </button>
    </form>
  );
};
