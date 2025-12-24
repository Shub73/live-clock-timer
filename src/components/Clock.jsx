import { useEffect, useState } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center">
      <h2 className="text-lg font-medium mb-2">Current Time</h2>
      <p className="text-3xl font-bold">
        {time.toLocaleTimeString()}
      </p>
    </div>
  );
}

export default Clock;
