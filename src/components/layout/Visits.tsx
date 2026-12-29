"use client";

import { Analytics } from "@vercel/analytics/react";

/** Cuenta visitas sin guardar el nombre que lleva un enlace personalizado. */
export default function Visits() {
  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url);
        url.searchParams.delete("para");
        return { ...event, url: url.href };
      }}
    />
  );
}
