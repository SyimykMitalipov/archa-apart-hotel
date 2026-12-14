"use client";

import type { BookingProps } from "./booking-form";
import { translate } from "../lib/i18n";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const BookingForm = dynamic(
  () => import("./booking-form").then((module) => module.BookingForm),
  { loading: () => <p role="status">…</p> },
);

export function DeferredBookingForm(props: BookingProps) {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!container.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "200px" });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className={props.compact ? "quick-form" : "deferred-booking"}>
      {visible ? <BookingForm {...props} /> : (
        <button className="button" type="button" onClick={() => setVisible(true)}>
          {translate(props.lang)("Выбрать даты", "Choose dates", "Күндөрдү тандоо")}
        </button>
      )}
    </div>
  );
}
