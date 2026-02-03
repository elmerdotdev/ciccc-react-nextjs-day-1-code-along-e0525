'use client';

import { useState } from 'react';

type Props = {
  todoCompleted: boolean;
};

const CompleteButton = ({ todoCompleted }: Props) => {
  const [completed, setCompleted] = useState<boolean>(todoCompleted);

  const handleUpdate = async () => {
    // DO A PUT REQUEST TO SERVER
  };

  return (
    <button
      className="border p-1 bg-blue-500 text-white"
      onClick={() => setCompleted((prev) => !prev)}
    >
      {completed ? 'Mark Incomplete' : 'Mark Complete'}
    </button>
  );
};

export default CompleteButton;
