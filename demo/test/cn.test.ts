import { __unstable__loadDesignSystem as load } from "@tailwindcss/node";
import { cn as theirs } from "cn";
import { expect, test } from "vite-plus/test";

import { cn } from "../../ui/lib/cn";

test("joins classes, and the last of those that set the same wins", () => {
  expect(cn("a", false, null, undefined, "b")).toBe("a b");
  expect(cn("px-4 py-2", "p-3")).toBe("p-3");
  expect(cn("p-3", "px-4")).toBe("p-3 px-4");
  expect(cn("text-sm text-red-500", "text-lg")).toBe("text-red-500 text-lg");
  expect(cn("hover:bg-muted", "bg-card")).toBe("hover:bg-muted bg-card");
  expect(cn("data-[state=a:b]:p-1", "data-[state=a:b]:p-2")).toBe("data-[state=a:b]:p-2");
  expect(cn("p-1!", "p-2")).toBe("p-1! p-2");
});

/** A few of each kind of class that Tailwind has. */
async function classes() {
  const tailwind = await load('@import "tailwindcss";', { base: import.meta.dirname });
  const kinds = new Map<string, string[]>();
  for (const [name] of tailwind.getClassList()) {
    const kind = name.replace(/(?<=-)[a-z]+-\d+$/, "C").replace(/\d+(\.\d+)?(\/\d+)?/g, "N");
    const some = kinds.get(kind) ?? [];
    if (some.length < 2) kinds.set(kind, [...some, name]);
  }
  return [...kinds.values()].flat();
}

test("does what shadcn's does", async () => {
  const all = await classes();
  const random = seeded(1);
  const pick = () => all[Math.floor(random() * all.length)]!;
  let pairs = 0;
  const different: string[] = [];
  function compare(one: string, other: string) {
    pairs++;
    const both = `${one} ${other}`;
    if (one !== other && cn(both) !== theirs(both)) different.push(both);
  }
  for (let i = 0; i < 100000; i++) compare(pick(), pick());
  expect(different.length / pairs, different.slice(0, 20).join("\n")).toBeLessThan(0.0005);
}, 60000);

function seeded(seed: number) {
  return () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
}
