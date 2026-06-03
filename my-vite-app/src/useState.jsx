import { useState } from 'react';

function StatefulCounter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Лічильник: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Збільшити
      </button>
    </div>
  );
}

export default StatefulCounter;