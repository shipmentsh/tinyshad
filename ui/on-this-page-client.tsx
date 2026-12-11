"use client";

import * as React from "react";

import { useRefs } from "./lib/shared";

export const hydrate = "idle";

/** Where CSS can't, marks the link to the section being read, like Chrome: the one whose heading the page would scroll to is nearest. Those it can't scroll that far share its last screen. */
function OnThisPageNav({ ref: theirs, ...props }: React.ComponentProps<"nav">) {
  const ref = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    if (CSS.supports("scroll-target-group", "auto")) return;
    const links = [...ref.current!.querySelectorAll<HTMLAnchorElement>("a[href^='#']")];
    function update() {
      const end = document.documentElement.scrollHeight - innerHeight;
      const at = links.map((link) => {
        const section = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        if (!section) return 0;
        const { marginTop, scrollMarginTop } = getComputedStyle(section);
        const margin = (parseFloat(marginTop) || 0) + (parseFloat(scrollMarginTop) || 0);
        return section.getBoundingClientRect().top + scrollY - margin;
      });
      const late = at.findIndex((one) => one > end);
      const from = late > 0 ? Math.min(at[late - 1]!, end) : 0;
      if (late >= 0)
        for (let index = late; index < at.length; index++)
          at[index] = from + ((end - from) * (index - late + 1)) / (at.length - late);
      const distance = at.map((one) => Math.abs(one - scrollY));
      const current = links[distance.indexOf(Math.min(...distance))];
      for (const link of links)
        if (link === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    }
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update, { passive: true });
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [props.children]);
  return <nav ref={useRefs(ref, theirs)} {...props} />;
}

export { OnThisPageNav };
