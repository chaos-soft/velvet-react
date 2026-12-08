"use strict";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";

import Search from "./components/search";
import Stream from "./components/stream";
import Theme from "./components/theme";

const functions = [
  () => {
    const element = document.getElementById("stream");
    if (!element) {
      return;
    }
    const code = JSON.parse(document.getElementById("data").textContent);
    createRoot(element).render(
      <Stream code={code}>
        <StrictMode />
      </Stream>,
    );
  },

  () => {
    createRoot(document.getElementById("search_anchor")).render(
      <Search>
        <StrictMode />
      </Search>,
    );
    createRoot(document.getElementById("theme")).render(
      <Theme>
        <StrictMode />
      </Theme>,
    );
  },
];

document.addEventListener("DOMContentLoaded", () => {
  for (const f of functions) {
    try {
      f();
    } catch (e) {
      console.error(e);
    }
  }
});
