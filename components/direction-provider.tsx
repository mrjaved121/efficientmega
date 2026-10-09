"use client";

import { Direction } from "radix-ui";

/** Makes Radix/shadcn primitives (Select, Sheet, Accordion…) respect RTL. */
export function DirectionProvider({
  dir,
  children,
}: {
  dir: "ltr" | "rtl";
  children: React.ReactNode;
}) {
  return <Direction.Provider dir={dir}>{children}</Direction.Provider>;
}
