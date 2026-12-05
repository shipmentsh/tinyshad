import type * as React from "react";
import { createHighlighterCore, type HighlighterCore, type ThemedToken } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

// Add the languages you need. Each one loads the first time it's used.
const languages = {
  bash: () => import("shiki/langs/shellscript.mjs"),
  css: () => import("shiki/langs/css.mjs"),
  diff: () => import("shiki/langs/diff.mjs"),
  html: () => import("shiki/langs/html.mjs"),
  javascript: () => import("shiki/langs/javascript.mjs"),
  json: () => import("shiki/langs/json.mjs"),
  jsx: () => import("shiki/langs/jsx.mjs"),
  markdown: () => import("shiki/langs/markdown.mjs"),
  python: () => import("shiki/langs/python.mjs"),
  sql: () => import("shiki/langs/sql.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
  typescript: () => import("shiki/langs/typescript.mjs"),
  yaml: () => import("shiki/langs/yaml.mjs"),
};

const aliases: Record<string, keyof typeof languages> = {
  js: "javascript",
  md: "markdown",
  py: "python",
  sh: "bash",
  shell: "bash",
  shellscript: "bash",
  ts: "typescript",
  yml: "yaml",
  zsh: "bash",
};

let highlighter: Promise<HighlighterCore> | undefined;

/** The token's color, light and dark, and its font. None for the text color, which is the site's. */
function styleOf(token: ThemedToken, text: string) {
  const css = token.htmlStyle as Record<string, string | undefined>;
  const [light, dark] = [css["--shiki-light"], css["--shiki-dark"]];
  const style = {
    color:
      `${light} ${dark}`.toLowerCase() === text
        ? undefined
        : light === dark
          ? light
          : `light-dark(${light},${dark})`,
    fontStyle: css["--shiki-light-font-style"],
    fontWeight: css["--shiki-light-font-weight"],
    textDecoration: css["--shiki-light-text-decoration"],
  };
  return Object.values(style).some(Boolean) ? (style as React.CSSProperties) : undefined;
}

/** One React node per line, on the server, or null for a language that isn't listed. */
export async function highlightCode(code: string, language: string) {
  const name = language.toLowerCase();
  const lang = name === "ansi" || name in languages ? name : aliases[name];
  if (!lang) return null;
  highlighter ??= createHighlighterCore({
    themes: [
      import("shiki/themes/github-light-default.mjs"),
      import("shiki/themes/github-dark-default.mjs"),
    ],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
  const shiki = await highlighter;
  if (lang !== "ansi" && !shiki.getLoadedLanguages().includes(lang))
    await shiki.loadLanguage(languages[lang as keyof typeof languages]);
  const text = ["github-light-default", "github-dark-default"]
    .map((theme) => shiki.getTheme(theme).fg)
    .join(" ")
    .toLowerCase();
  const { tokens } = shiki.codeToTokens(code.replace(/\n$/, ""), {
    lang,
    themes: { light: "github-light-default", dark: "github-dark-default" },
    defaultColor: false,
  });
  return tokens.map((line) => {
    const runs: { key: string; style?: React.CSSProperties; text: string }[] = [];
    for (const token of line) {
      const style = styleOf(token, text);
      const key = JSON.stringify(style ?? {});
      const last = runs.at(-1);
      if (last && (last.key === key || !token.content.trim())) last.text += token.content;
      else runs.push({ key, style, text: token.content });
    }
    return runs.map(({ style, text }, index) =>
      style ? (
        <span key={index} style={style}>
          {text}
        </span>
      ) : (
        text
      ),
    );
  });
}
