"use client";

import { useEffect, useState } from "react";

/* The page is exported as static HTML, so read the year in the browser rather than at build time. */
export default function Year() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span id="year">{year}</span>;
}
