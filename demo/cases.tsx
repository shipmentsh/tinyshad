import * as React from "react";
import { createRoot } from "react-dom/client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext } from "../ui/carousel";
import { Checkbox } from "../ui/checkbox";
import { CodeBlock, CodeBlockCopyButton } from "../ui/code-block";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "../ui/dialog";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group";
import { Item, ItemGroup } from "../ui/item";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Progress } from "../ui/progress";
import { Slider } from "../ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Toaster, createToastManager } from "../ui/toast";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Trace, TraceCollapsible, TraceCollapsibleTrigger } from "../ui/trace";

import "./style.css";

const said: string[] = [];
Object.assign(window, { said });
const say = (what: string) => () => said.push(what);

/** A ref that says what it's set to, once. */
const refs: Record<string, React.RefCallback<HTMLElement>> = {};
function ref(name: string) {
  refs[name] ??= (element) => {
    said.push(`${name} ${element?.dataset.slot ?? "gone"}`);
  };
  return refs[name];
}

function Slides(props: React.ComponentProps<typeof CarouselContent>) {
  return (
    <Carousel aria-label="Slides" className="mx-12 w-75">
      <CarouselContent {...props}>
        {[1, 2, 3, 4, 5, 6].map((slide) => (
          <CarouselItem key={slide}>{slide}</CarouselItem>
        ))}
      </CarouselContent>
      <CarouselNext />
    </Carousel>
  );
}

const toasts = createToastManager();
let count = 0;
let done = () => {};

const cases: Record<string, React.ReactNode> = {
  refs: (
    <>
      <Slides ref={ref("a")} />
      <Collapsible>
        <CollapsibleContent ref={ref("b")} />
      </Collapsible>
      <Tooltip>
        <TooltipContent ref={ref("c")} />
      </Tooltip>
      <ToggleGroup ref={ref("d")} />
      <Dialog>
        <DialogTrigger>Dialog</DialogTrigger>
        <DialogContent ref={ref("e")} showCloseButton={false}>
          <DialogTitle>Title</DialogTitle>
        </DialogContent>
      </Dialog>
      <Popover>
        <PopoverContent ref={ref("f")} />
      </Popover>
      <Accordion>
        <AccordionItem ref={ref("g")} />
      </Accordion>
      <Tabs>
        <TabsList ref={ref("h")} />
      </Tabs>
    </>
  ),
  ids: (
    <>
      <Popover>
        <PopoverTrigger>Popover</PopoverTrigger>
        <PopoverContent id="popover">In it</PopoverContent>
      </Popover>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Menu</NavigationMenuTrigger>
            <NavigationMenuContent id="menu">In it</NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Dialog>
        <DialogTrigger>Dialog</DialogTrigger>
        <DialogContent id="dialog">
          <DialogTitle id="title">Title</DialogTitle>
        </DialogContent>
      </Dialog>
      <Collapsible defaultOpen>
        <CollapsibleTrigger>Collapsible</CollapsibleTrigger>
        <CollapsibleContent id="collapsible">In it</CollapsibleContent>
      </Collapsible>
      <Tooltip>
        <TooltipTrigger>Tooltip</TooltipTrigger>
        <TooltipContent id="tooltip">In it</TooltipContent>
      </Tooltip>
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger id="tab" value="a">
            Tab
          </TabsTrigger>
        </TabsList>
        <TabsContent id="panel" value="a">
          In it
        </TabsContent>
      </Tabs>
    </>
  ),
  handlers: (
    <>
      <Popover>
        <PopoverTrigger>Popover</PopoverTrigger>
        <PopoverContent onToggle={say("popover")}>In it</PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger>Dialog</DialogTrigger>
        <DialogContent onCancel={(event) => event.preventDefault()} onClose={say("dialog")}>
          <DialogTitle>Title</DialogTitle>
        </DialogContent>
      </Dialog>
      <Checkbox
        aria-label="Checkbox"
        onChange={say("checkbox")}
        onCheckedChange={(checked) => said.push(String(checked))}
      />
      <Collapsible>
        <CollapsibleTrigger onClick={(event) => event.preventDefault()}>
          Collapsible
        </CollapsibleTrigger>
        <CollapsibleContent>In it</CollapsibleContent>
      </Collapsible>
    </>
  ),
  endless: (
    <>
      <Dialog>
        <DialogTrigger>Dialog</DialogTrigger>
        <DialogContent className="before:animate-spin before:content-['x']">
          <DialogTitle>Title</DialogTitle>
        </DialogContent>
      </Dialog>
      <Popover>
        <PopoverTrigger>Popover</PopoverTrigger>
        <PopoverContent className="animate-pulse">In it</PopoverContent>
      </Popover>
    </>
  ),
  accordion: (
    <>
      <Accordion value={["a"]} onValueChange={(value) => said.push(value.join())}>
        <AccordionItem value="a">
          <AccordionTrigger>A</AccordionTrigger>
          <AccordionContent>In a</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>B</AccordionTrigger>
          <AccordionContent>In b</AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion multiple defaultValue={["c"]}>
        <AccordionItem value="c" onOpenChange={(open) => said.push(`c ${open}`)}>
          <AccordionTrigger>C</AccordionTrigger>
          <AccordionContent>
            <Accordion>
              <AccordionItem>
                <AccordionTrigger>Inner</AccordionTrigger>
              </AccordionItem>
            </Accordion>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="d">
          <AccordionTrigger>D</AccordionTrigger>
        </AccordionItem>
      </Accordion>
      <Trace>
        <TraceCollapsible defaultOpen onOpenChange={(open) => said.push(`trace ${open}`)}>
          <TraceCollapsibleTrigger>Trace</TraceCollapsibleTrigger>
        </TraceCollapsible>
      </Trace>
    </>
  ),
  found: (
    <Collapsible>
      <CollapsibleTrigger>Collapsible</CollapsibleTrigger>
      <CollapsibleContent hiddenUntilFound>In it</CollapsibleContent>
    </Collapsible>
  ),
  addon: (
    <>
      <InputGroup>
        <InputGroupInput aria-label="First" />
        <InputGroupAddon>
          <Popover>
            <PopoverTrigger>Popover</PopoverTrigger>
            <PopoverContent>
              <p>In it</p>
              <input type="hidden" />
              <button type="button" className="hidden">
                Hidden
              </button>
              <button type="button">Shown</button>
            </PopoverContent>
          </Popover>
        </InputGroupAddon>
      </InputGroup>
      <Dialog defaultOpen modal={false} disablePointerDismissal>
        <DialogContent>
          <DialogTitle>Title</DialogTitle>
          <InputGroup>
            <InputGroupInput aria-label="Second" />
            <InputGroupAddon>Addon</InputGroupAddon>
          </InputGroup>
        </DialogContent>
      </Dialog>
    </>
  ),
  carousel: (
    <>
      <Slides onScroll={say("scroll")} />
      <div dir="rtl">
        <Slides />
      </div>
      <Dialog>
        <DialogTrigger>Dialog</DialogTrigger>
        <DialogContent>
          <DialogTitle>Title</DialogTitle>
          <Slides />
        </DialogContent>
      </Dialog>
    </>
  ),
  keys: (
    <>
      <Tabs defaultValue="none">
        <TabsList>
          <TabsTrigger value="a" disabled>
            A
          </TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
          <TabsTrigger value="c">C</TabsTrigger>
        </TabsList>
      </Tabs>
      <ToggleGroup disabled>
        <ToggleGroupItem value="toggle" disabled={false}>
          Toggle
        </ToggleGroupItem>
      </ToggleGroup>
      <Collapsible disabled>
        <CollapsibleTrigger disabled={false}>Collapsible</CollapsibleTrigger>
      </Collapsible>
    </>
  ),
  names: (
    <>
      <ItemGroup>
        <Item href="#a">A</Item>
        <Item href="#b">B</Item>
      </ItemGroup>
      <Slider aria-label="Price" defaultValue={[10, 20]} />
      <span id="size">Size</span>
      <Slider aria-labelledby="size" defaultValue={[10, 20]} />
      <CodeBlock>
        <CodeBlockCopyButton value="a" />
      </CodeBlock>
    </>
  ),
  toasts: (
    <Toaster toastManager={toasts} timeout={500} limit={2}>
      <button onClick={() => toasts.add({ title: `Toast ${++count}` })}>Add</button>
      <button
        onClick={() =>
          void toasts.promise(new Promise<void>((resolve) => (done = resolve)), {
            loading: "Saving",
            success: { title: "Saved", timeout: 0 },
            error: "Failed",
          })
        }
      >
        Promise
      </button>
      <button onClick={() => done()}>Resolve</button>
    </Toaster>
  ),
  empty: (
    <>
      <Progress value={5} min={5} max={5} />
      <Progress value={150} />
      <Slider aria-label="One" min={5} max={5} defaultValue={[5]} />
      <div dir="rtl" className="w-60">
        <Slider aria-label="Ends" defaultValue={[0, 100]} />
      </div>
    </>
  ),
};

createRoot(document.getElementById("root")!).render(<main>{cases[location.search.slice(1)]}</main>);
