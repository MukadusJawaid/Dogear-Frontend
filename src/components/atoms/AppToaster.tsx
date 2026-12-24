"use client";

import { Toaster } from "sonner";

/** The one toast host for the whole website: top right, dark. Mounted once in the root layout. */
export function AppToaster() {
  return <Toaster theme="dark" position="top-right" closeButton />;
}
