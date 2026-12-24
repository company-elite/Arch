"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 850);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="loading-screen" role="status" aria-label="جارٍ تحميل الموقع">
      <div className="loading-mark"><b>AR</b><span>AL RIFAEE</span></div>
      <div className="loading-bar" />
    </div>
  );
}
