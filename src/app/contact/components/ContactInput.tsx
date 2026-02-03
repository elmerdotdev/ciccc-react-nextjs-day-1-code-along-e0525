'use client';

import { useState } from 'react';

const ContactInput = () => {
  const [input, setInput] = useState<string>('');

  return (
    <input
      type="text"
      value={input}
      onChange={(e) => setInput(e.target.value)}
      placeholder="Enter username..."
    />
  );
};

export default ContactInput;
