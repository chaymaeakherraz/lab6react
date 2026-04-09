import { useRef, useState } from 'react';

function FocusInput() {
  const inputRef = useRef(null);
  const [text, setText] = useState('');

  const handleClick = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleClick}>Focus</button>
    </div>
  );
}

export default FocusInput;