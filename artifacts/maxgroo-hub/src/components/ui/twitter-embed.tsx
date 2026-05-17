"use client";

import { useEffect } from "react";

export const TwitterEmbed = () => {
  useEffect(() => {
    // @ts-ignore
    if (window.twttr) {
      // @ts-ignore
      window.twttr.widgets.load();
    } else {
      const script = document.createElement("script");
      script.src = "https://platform.twitter.com/widgets.js";
      script.async = true;
      script.charset = "utf-8";
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="flex justify-center w-full">
      <blockquote className="twitter-tweet">
        <p lang="en" dir="ltr">
          📈 Just wrapped the hero for MR Builder&#39;s site. think i nailed the construction vibe with bold typography + project visuals hit different for construction businesses, thoughts... 💬
          <a href="https://twitter.com/MaxGroo_Hub?ref_src=twsrc%5Etfw">@MaxGroo_Hub</a>{" "}
          <a href="https://t.co/VBJ7Dkj1dX">pic.twitter.com/VBJ7Dkj1dX</a>
        </p>
        &mdash; Dinesh M (@mr_dinesh_io){" "}
        <a href="https://twitter.com/mr_dinesh_io/status/2022200318617133079?ref_src=twsrc%5Etfw">
          February 13, 2026
        </a>
      </blockquote>
    </div>
  );
};
