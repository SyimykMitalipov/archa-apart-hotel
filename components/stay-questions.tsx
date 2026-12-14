"use client";

import { Accordion } from "@heroui/react";
import type { ReactNode } from "react";

export function StayQuestions({ children }: { children: ReactNode }) {
  return (
    <Accordion className="stay-questions" hideSeparator allowsMultipleExpanded={false}>
      {children}
    </Accordion>
  );
}

export function Question({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Accordion.Item>
      <Accordion.Heading>
        <Accordion.Trigger>
          {title}
          <span className="question-toggle" aria-hidden="true" />
        </Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <div className="question-answer">{children}</div>
      </Accordion.Panel>
    </Accordion.Item>
  );
}
