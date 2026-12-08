import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

function Search() {
  const [inputValue, setInputValue] = useState("");
  const [isSearch, setIsSearch] = useState(false);
  const input = useRef(null);
  const icon = `
    block h-[20px] text-[20px]/none w-[20px] bi
    cursor-pointer
  `;

  useEffect(() => {
    if (isSearch) {
      input.current.focus();
    }
  }, [isSearch]);

  return (
    <>
      <span onClick={() => setIsSearch(true)}>Поиск</span>
      {createPortal(
        <form
          action="https://www.google.com/search"
          method="get"
          target="_blank"
        >
          <input type="hidden" name="q" value={`site:57st.su ${inputValue}`} />
          <div
            className={`
              *:rounded-sm
              bg-black/70
              fixed
              flex
              flex-cols
              gap-5
              h-full
              items-center
              justify-center
              left-0
              search ${isSearch ? "" : "hidden"}
              text-white
              top-0
              w-full
            `}
          >
            <div className="bg-white flex h-8 px-2 w-128">
              <input
                minLength={3}
                onChange={(e) => setInputValue(e.target.value)}
                onInvalid={(e) => e.preventDefault()}
                placeholder="Минимум 3 символа"
                ref={input}
                required
                type="text"
                className="flex-1 h-8 outline-none text-black"
              />
            </div>

            <button
              className={`
                border-1
                border-solid
                border-white/50
                cursor-pointer
                duration-200
                h-8
                hover:border-(--a-color)
                transition-[border-color]
                w-16
              `}
              type="submit"
            >
              Найти
            </button>

            <span
              className={`
                content-center
                cursor-pointer
                duration-200
                h-8
                hover:text-(--a-color)
                transition-[color]
              `}
              onClick={() => setIsSearch(false)}
            >
              <i className={`${icon} bi-x-circle-fill`} />
            </span>
          </div>
        </form>,
        document.body,
      )}
    </>
  );
}

export default Search;
