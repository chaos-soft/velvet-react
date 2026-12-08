import "bootstrap-icons/font/bootstrap-icons.css";
import React, { useState, useEffect, useRef } from "react";

import { toggleFullscreen } from "./common";

function Anchor({ name, url, v, f }) {
  return (
    <a
      className={v ? "text-(--a-color)" : ""}
      href={url}
      onClick={(e) => {
        f(!v);
        e.preventDefault();
      }}
    >
      {name}
    </a>
  );
}

function Stream({ code }) {
  const [chat, setChat] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [gc, setGc] = useState(false);
  const [gp, setGp] = useState(false);
  const [mc, setMc] = useState(false);
  const [tc, setTc] = useState(false);
  const [tp, setTp] = useState(false);
  const [vc, setVc] = useState(false);
  const [vp, setVp] = useState(false);
  const [yc, setYc] = useState(false);
  const [yp, setYp] = useState(false);
  const stream = useRef(null);
  const [gcUrl, setGcUrl] = useState("");
  const [gpUrl, setGpUrl] = useState("");
  const [mcUrl, setMcUrl] = useState("");
  const [tcUrl, setTcUrl] = useState("");
  const [tpUrl, setTpUrl] = useState("");
  const [vcUrl, setVcUrl] = useState("");
  const [vpUrl, setVpUrl] = useState("");
  const [ycUrl, setYcUrl] = useState("");
  const [ypUrl, setYpUrl] = useState("");
  const icon = `
    block h-[20px] text-[20px]/none w-[20px] bi
    cursor-pointer
  `;

  function fullscreenchange() {
    if (document.fullscreenElement) {
      setChat(true);
      setFullscreen(true);
    } else {
      setChat(false);
      setFullscreen(false);
    }
  }

  function keyup(e) {
    if (e.code === "KeyF") {
      onClickFullscreen();
    }
  }

  function onClickFullscreen() {
    toggleFullscreen(stream.current);
  }

  useEffect(() => {
    const host = window.location.hostname;
    setChat(false);
    setFullscreen(false);
    setGc(false);
    setGp(false);
    setMc(false);
    setTc(false);
    setTp(false);
    setVc(false);
    setYc(false);
    setYp(false);
    setGcUrl(`https://goodgame.ru/${code.gc}/chat`);
    setGpUrl(`https://goodgame.ru/player?${code.gp}`);
    setMcUrl(code.m);
    setTcUrl(`https://www.twitch.tv/embed/${code.t}/chat?parent=${host}`);
    setTpUrl(`https://player.twitch.tv/?channel=${code.t}&parent=${host}`);
    setVcUrl(
      `https://widgets.live.vkvideo.ru/web-view/${code.v}/chat?opacity=100&textSize=14`,
    );
    setVpUrl(`https://live.vkvideo.ru/app/embed/${code.v}`);
    setYcUrl(
      `https://www.youtube.com/live_chat?v=${code.y}&embed_domain=${host}`,
    );
    setYpUrl(`https://www.youtube-nocookie.com/embed/${code.y}`);
  }, [code]);

  useEffect(() => {
    document.addEventListener("fullscreenchange", fullscreenchange);
    document.addEventListener("keyup", keyup);
    return () => {
      document.removeEventListener("fullscreenchange", fullscreenchange);
      document.removeEventListener("keyup", keyup);
    };
  }, []);

  return (
    <div
      className={`
        bg-black
        bg-center
        bg-cover
        bg-no-repeat
        flex
        h-screen
        lg:h-200
        mt-10
        overflow-hidden
        relative
      `}
      ref={stream}
      style={code.i ? { backgroundImage: `url(${code.i})` } : {}}
    >
      <div
        className={`
          ${chat ? "translate-y-[calc(100%-var(--spacing)*3)]" : ""}
          -translate-x-1/2
          absolute
          bg-black/70
          bottom-0
          duration-200
          hidden
          hover:-translate-y-0
          left-1/2
          lg:p-5
          lg:w-auto
          overflow-x-auto
          py-5
          rounded-t-sm
          sm:block
          transition-[translate]
          w-full
        `}
      >
        <div className="*:grow *:h-166 *:min-w-1/2 *:pb-5 flex lg:*:min-w-96 lg:gap-5">
          {gc && <iframe src={gcUrl} />}
          {mc && <iframe src={mcUrl} />}
          {yc && <iframe src={ycUrl} />}
          {tc && <iframe src={tcUrl} />}
          {vc && <iframe src={vcUrl} />}
        </div>

        <div
          className={`
            [&_a]:hover:underline
            [&_a]:no-underline
            flex
            gap-2
            justify-center
            select-none
            text-white
          `}
        >
          <span>плееры:</span>
          {code.gp && <Anchor name={"gg"} url={gpUrl} v={gp} f={setGp} />}
          {code.t && <Anchor name={"tw"} url={tpUrl} v={tp} f={setTp} />}
          {code.v && <Anchor name={"vk"} url={vpUrl} v={vp} f={setVp} />}
          {code.y && <Anchor name={"yt"} url={ypUrl} v={yp} f={setYp} />}

          <span>чаты:</span>
          {code.gc && <Anchor name={"gg"} url={gcUrl} v={gc} f={setGc} />}
          {code.m && <Anchor name={"miranda"} url={mcUrl} v={mc} f={setMc} />}
          {code.t && <Anchor name={"tw"} url={tcUrl} v={tc} f={setTc} />}
          {code.v && <Anchor name={"vk"} url={vcUrl} v={vc} f={setVc} />}
          {code.y && <Anchor name={"yt"} url={ycUrl} v={yc} f={setYc} />}

          <i
            className={`${icon} bi-chat-left-text ${chat ? "text-(--a-color)" : ""}`}
            onClick={() => setChat(!chat)}
            title="Показать, скрыть панель"
          />
          <i
            className={`${icon} bi-fullscreen ${fullscreen ? "hidden" : ""}`}
            onClick={onClickFullscreen}
            title="Полноэкранный режим (f)"
          />
          <i
            className={`${icon} bi-arrows-angle-contract ${fullscreen ? "text-(--a-color)" : "hidden"}`}
            onClick={onClickFullscreen}
            title="Выйти из полноэкранного режима (f)"
          />
        </div>
      </div>
      {gp && <iframe className="grow h-[37%] lg:h-auto" src={gpUrl} />}
      {tp && <iframe className="grow h-[37%] lg:h-auto" src={tpUrl} />}
      {vp && <iframe className="grow h-[37%] lg:h-auto" src={vpUrl} />}
      {yp && <iframe className="grow h-[37%] lg:h-auto" src={ypUrl} />}
    </div>
  );
}

export default Stream;
