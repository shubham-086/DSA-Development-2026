import { useState } from "react";

export function ButtonPrimary() {
  const [count, setCount] = useState(0); //hook
  return (
    <button className="button" onClick={() => setCount(count + 1)}>
      Button {count}
    </button>
  );
}

export function ButtonSecondary() {
  return <button>Click Me</button>;
}
