type Class = string | false | null | undefined;

/** Words that set the same. */
const WORDS =
  "block,inline,inline-block,flex,inline-flex,grid,inline-grid,table,inline-table,contents,hidden,flow-root,list-item,table-caption,table-cell,table-column,table-column-group,table-footer-group,table-header-group,table-row,table-row-group;static,fixed,absolute,relative,sticky;visible,invisible,collapse;underline,overline,line-through,no-underline;uppercase,lowercase,capitalize,normal-case;italic,not-italic;truncate,text-ellipsis,text-clip;sr-only,not-sr-only;antialiased,subpixel-antialiased;transform,transform-none,transform-cpu,transform-gpu;border-collapse,border-separate;isolate,isolation-auto;table-auto,table-fixed;transform-3d,transform-flat;transform-border,transform-content,transform-fill,transform-stroke,transform-view;scroll-auto,scroll-smooth;mask-add,mask-subtract,mask-intersect,mask-exclude;mask-alpha,mask-luminance,mask-match".split(
    ";",
  );
const GROUPS = new Map(WORDS.flatMap((words) => words.split(",").map((word) => [word, words])));

const SIDE = "(?:-(?:b[es]|[xytrblse]))?";
const LENGTH = "(?:-(?:\\d.*|px|auto|from-font|\\[(?:length:|-?[\\d.]).*|\\(length:.*))?$";

/** What a class sets is the text a rule matches, and its name where others start the same. */
const RULES: [rule: RegExp, name?: string][] = [
  [/^\[([^:]+):/],
  [/^text-(?:left|center|right|justify|start|end)$/, "text-align"],
  [/^text-(?:wrap|nowrap|balance|pretty)$/, "text-wrap"],
  [
    /^text-(?:xs|sm|base|lg|\d?xl|\[(?:length:|-?[\d.]).*|\((?:length|size):.*)(?:\/.*)?$/,
    "font-size",
  ],
  [
    /^font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black|\[\d.*)$/,
    "font-weight",
  ],
  [/^flex-(?:row|col)/, "flex-direction"],
  [/^flex-(?:no)?wrap/, "flex-wrap"],
  [/^(?:bg|object)-(?=top|bottom|left|right|center)/],
  [/^bg-(?=cover|contain|auto$)/, "bg-size"],
  [/^bg-(?=fixed|local|scroll$)/, "bg-attachment"],
  [/^bg-(?:no-)?repeat/, "bg-repeat"],
  [/^bg-(?:linear|radial|conic|gradient|none|\[url)/, "bg-image"],
  [/^mask-(linear|conic)-(?=\d)/, "mask"],
  [/^(?:bg|mask)-(?:blend|clip|origin)|^mix-blend/],
  [
    /^(border(?:-[xytrblse])?|divide|decoration|outline)-(?:solid|dashed|dotted|double|hidden|none|wavy)$/,
    "style",
  ],
  [/^(from|via|to)-(?=\d|\[\d)/, "stop"],
  [/^(mask-(?:[trblxy]|linear|radial|conic)-(?:from|to))-(?=\d|\[\d)/, "stop"],
  [
    /^((?:(?:drop|text|inset)-)?shadow|inset-ring)(?=$|\/|-(?:\d|xs|sm|md|lg|xl|none|inner|\[(?:inset|-?[\d.])))/,
    "size",
  ],
  [/^snap-(?:mandatory|proximity)/, "snap-type"],
  [/^snap-(?:start|end|center|align)/, "snap-align"],
  [/^snap-(?:normal|always)/, "snap-stop"],
  [/^touch-pan-[xlr]/, "touch-x"],
  [/^touch-(?:pan|pinch)/],
  [
    /^break-(?:before|after|inside)|^font-stretch|^list-image|^transition-(?=normal|discrete)|^(?:space|divide)-[xy]-reverse|^box-decoration|^ring-inset|^(?:scale|translate)-3d|^perspective-origin|^hue-rotate|^backdrop-[a-z]+|^border-spacing(?:-[xy])?|^contain-(?:inline-size|size|layout|paint|style)|^scrollbar-(?:thumb|track|gutter)|^content-(?=none|\[)|^list-(?=inside|outside)/,
  ],
  [
    new RegExp(
      `^(?:border${SIDE}|divide-[xy]|outline|ring|ring-offset|decoration(?!-(?:clone|slice))|stroke)(?=${LENGTH})`,
    ),
  ],
  [
    /^(?:(?:scroll-)?[pm](?:b[es]|[xytrblse])?|rounded(?:-[trblse]{1,2}(?=-|$))?|(?:min-|max-)?(?:[wh]|inline|block)|size|gap(?:-[xy])?|space-[xy]|inset(?:-(?:b[es]|[xyse]))?(?!-(?:ring|shadow))|z|order|basis|grow|shrink|flex|col(?:-start|-end)?|row(?:-start|-end)?|grid-(?:cols|rows|flow)|auto-(?:cols|rows)|justify(?:-items|-self)?|items|self|content|place-(?:content|items|self)|leading|tracking|font|opacity|overflow(?:-[xy])?|overscroll(?:-[xy])?|cursor|select|pointer-events|whitespace|break|duration|ease|delay|transition|animate|rotate(?:-[xyz])?|scale(?:-[xyz])?|translate(?:-[xyz])?|skew(?:-[xy])?|origin|aspect|object|list|align|line-clamp|underline-offset|outline-offset|blur|resize|appearance|will-change|touch|snap|columns|float|clear|isolation|box|indent|tab|zoom|brightness|contrast|saturate|sepia|invert|grayscale|scheme|hyphens|caption|backface|wrap|contain|perspective|field-sizing|forced-color-adjust|@container)(?=-|$)/,
  ],
  [
    new RegExp(
      `^(border${SIDE}|(?:(?:drop|text|inset)-)?shadow|inset-ring|ring(?:-offset)?|mask-(?:[trblxy]|linear|radial|conic)-(?:from|to)|scrollbar|bg|text|divide|outline|decoration|stroke|fill|caret|accent|placeholder|from|via|to)(?=-)`,
    ),
    "color",
  ],
];

function root(name: string) {
  const word = GROUPS.get(name);
  if (word) return word;
  if (/^(?:top|right|bottom|left|start|end)-/.test(name)) return `inset-${name[0]}`;
  for (const [rule, kind] of RULES) {
    const found = rule.exec(name);
    if (found) return kind ? `${found[1] ?? ""} ${kind}` : found[0];
  }
  return name;
}

const SIDED =
  /^(scroll-[pm]|[pm]|rounded|border-spacing|border|inset|gap|overflow|overscroll|scale|translate)-?([xyz]|b[es]|[trblse]{1,2})?( color)?$/;
const AXES: Record<string, RegExp> = { x: /^[lrse]$/, y: /^(?:[tb]|b[es])$/ };
/** What's replaced besides the sides, such as a text's line height by its size. */
const ALSO: Record<string, RegExp> = {
  size: /^[wh]$/,
  flex: /^(?:grow|shrink|basis)$/,
  "line-clamp": /^(?:overflow|block,.*)$/,
  " font-size": /^leading$/,
  touch: /^(?:touch-| touch)/,
};

/** Whether a later class replaces an earlier one: `p-2` replaces `p-4`, and `px-4` too. */
function covers(over: string, under: string) {
  if (over === under || ALSO[over]?.test(under)) return true;
  const [, a, side, color] = SIDED.exec(over) ?? [];
  const [, b, part, other] = SIDED.exec(under) ?? [];
  if (!a || a !== b || color !== other || !part) return false;
  if (!side) return part !== "z";
  return AXES[side]?.test(part) || (a === "rounded" && part[+!"tb".includes(side)] === side);
}

const seen = new Map<string, string>();

/** Joins classes. A later one replaces those before it that set the same. */
export function cn(...classes: Class[]) {
  const joined = classes.filter(Boolean).join(" ").trim();
  const known = seen.get(joined);
  if (known !== undefined) return known;
  const kept: { name: string; when: string; root: string }[] = [];
  for (const name of joined.split(/\s+/)) {
    const start =
      name.replace(/\[[^\]]*\]|\([^)]*\)/g, (text) => "_".repeat(text.length)).lastIndexOf(":") + 1;
    const bare = name.slice(start);
    const when = name.slice(0, start) + (/^!|!$/.test(bare) ? "!" : "");
    const next = { name, when, root: root(bare.replace(/^!|!$|^-/g, "")) };
    for (let i = kept.length - 1; i >= 0; i--)
      if (kept[i]!.when === when && covers(next.root, kept[i]!.root)) kept.splice(i, 1);
    kept.push(next);
  }
  const result = kept.map((one) => one.name).join(" ");
  if (seen.size > 5000) seen.clear();
  seen.set(joined, result);
  return result;
}
