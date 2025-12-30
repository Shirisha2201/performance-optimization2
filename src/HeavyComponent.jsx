import React from "react";

const HeavyComponent = () => {
  console.log("Heavy Component Rendered");

  // Simulate heavy computation
  let sum = 0;
  for (let i = 0; i < 100000000; i++) {
    sum += i;
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Heavy Component</h2>
      <p>This is a heavy UI section.</p>
    </div>
  );
};

export default React.memo(HeavyComponent);
