import React from "react";

function Button({ children, color, onClick }) {
  return (
    <button onClick={onClick} style={{ backgroundColor: color }}>
      {children}
    </button>
  );
}

export default Button;
