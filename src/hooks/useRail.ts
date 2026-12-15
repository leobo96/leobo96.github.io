import { useCallback, useEffect, useState } from "react";

export function useRail() {
  const [collapsed, setCollapsedState] = useState(false);

  useEffect(() => {
    try {
      const r = localStorage.getItem("leo-rail");
      if (r === "collapsed" || r === "expanded")
        setCollapsedState(r === "collapsed");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-rail",
      collapsed ? "collapsed" : "expanded",
    );
  }, [collapsed]);

  const toggleRail = useCallback(() => {
    setCollapsedState((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("leo-rail", next ? "collapsed" : "expanded");
      } catch {}
      return next;
    });
  }, []);

  return { collapsed, toggleRail };
}
