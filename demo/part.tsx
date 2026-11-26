import type * as React from "react";

import { Heading } from "../ui/heading";
import { Stack } from "../ui/stack";

export function Part({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section id={name} aria-label={name}>
      <Stack>
        <Heading level={2}>{name}</Heading>
        {children}
      </Stack>
    </section>
  );
}
