import React from "react";

const Topbar = ({ usuario }) => {
  return (
    <header className="topbar">
      <span className="topbar-user">
        {usuario?.nombre} ({usuario?.rol})
      </span>
    </header>
  );
};

export default Topbar;
