import React, { useState, memo, useCallback } from 'react';
import './style.css';
const Child = memo(({ onClick }) => {
  console.log('Child Rendered');
  return <button onClick={onClick}>Click Me</button>;
});
function Parent() {
  const [increment, setIncrement] = useState(0);
  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []);

  return (
    <>
      <p>{increment}</p>
      <button onClick={() => setIncrement((prev) => prev + 1)}>
        Increment
      </button>
      <Child onClick={handleClick} />
    </>
  );
}

export default function App() {
  return (
    <div>
      <Parent />
    </div>
  );
}
