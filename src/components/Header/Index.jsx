import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

import "./Header.css";

const Header = () => {
  return (
    <div className="head">
      <span>
        <FontAwesomeIcon icon={faCheck} />
      </span>
      <h1>Pomofocus</h1>
    </div>
  );
};

export default Header;
