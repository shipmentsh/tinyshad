"use client";

import { IconLayoutSidebar, IconX } from "@tabler/icons-react";
import * as React from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { Button } from "../ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "../ui/carousel";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../ui/command";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { DirectionProvider } from "../ui/direction";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../ui/hover-card";
import { Input } from "../ui/input";
import { Link } from "../ui/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "../ui/sidebar";
import { Stack } from "../ui/stack";
import { toast } from "../ui/toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { Part } from "./part";

function Menu() {
  const [bold, setBold] = React.useState(false);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger variant="outline">Options</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Edit</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => setBold(false)}>
            Reset <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuCheckboxItem checked={bold} onCheckedChange={setBold}>
            Bold
          </DropdownMenuCheckboxItem>
          <DropdownMenuItem href="#settings">Settings</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup defaultValue="a">
          <DropdownMenuRadioItem value="a">A</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="b">B</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Deep</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Popups() {
  const [open, setOpen] = React.useState(false);
  const [inner, setInner] = React.useState(false);
  const [kept, setKept] = React.useState(false);
  const [asked, setAsked] = React.useState(0);
  const [slides, setSlides] = React.useState<CarouselApi>();
  const [slide, setSlide] = React.useState(0);
  React.useEffect(() => {
    const select = () => setSlide(slides!.selectedScrollSnap());
    slides?.on("select", select);
    return () => {
      slides?.off("select", select);
    };
  }, [slides]);
  const [command, setCommand] = React.useState(false);
  const [popover, setPopover] = React.useState(false);
  function keep(next: boolean) {
    if (next) setKept(true);
    else setAsked((count) => count + 1);
  }
  return (
    <>
      <Part name="dialog">
        <Stack orientation="horizontal">
          <Dialog>
            <DialogTrigger variant="outline">Open</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit</DialogTitle>
                <DialogDescription>Change your name.</DialogDescription>
              </DialogHeader>
              <Input aria-label="Name" />
              <Menu />
              <Select items={[{ label: "One", value: "one" }]}>
                <SelectTrigger aria-label="Inside">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="one">One</SelectItem>
                </SelectContent>
              </Select>
              <DialogFooter>
                <Button variant="outline" onClick={() => toast.add({ title: "Kept for now" })}>
                  Tell
                </Button>
                <Dialog open={inner} onOpenChange={setInner}>
                  <DialogTrigger variant="outline">Inner</DialogTrigger>
                  <DialogContent aria-label="Inner">In it.</DialogContent>
                </Dialog>
                <DialogClose variant="outline">Cancel</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>Controlled</DialogTrigger>
            <DialogContent showCloseButton={false} aria-label="Controlled">
              <DialogFooter showCloseButton />
            </DialogContent>
          </Dialog>
          <Dialog open={kept} onOpenChange={keep}>
            <DialogTrigger>Kept</DialogTrigger>
            <DialogContent aria-label="Kept">
              <p>Asked {asked}</p>
              <Button onClick={() => setKept(false)}>Really</Button>
            </DialogContent>
          </Dialog>
          <Dialog modal={false}>
            <DialogTrigger variant="outline">Beside</DialogTrigger>
            <DialogContent aria-label="Beside">
              <Menu />
            </DialogContent>
          </Dialog>
          <Dialog modal={false} disablePointerDismissal>
            <DialogTrigger variant="outline">Staying</DialogTrigger>
            <DialogContent aria-label="Staying">Press on.</DialogContent>
          </Dialog>
        </Stack>
      </Part>
      <Part name="alert-dialog">
        <AlertDialog>
          <AlertDialogTrigger variant="destructive">Delete</AlertDialogTrigger>
          <AlertDialogContent size="sm">
            <AlertDialogHeader>
              <AlertDialogTitle>Sure?</AlertDialogTitle>
              <AlertDialogDescription>It can't be undone.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>No</AlertDialogCancel>
              <AlertDialogAction>Yes</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Part>
      <Part name="sheet">
        <Stack orientation="horizontal">
          {(["top", "right", "bottom", "left"] as const).map((side) => (
            <Sheet key={side}>
              <SheetTrigger variant="outline">{side}</SheetTrigger>
              <SheetContent side={side}>
                <SheetHeader>
                  <SheetTitle>From the {side}</SheetTitle>
                  <SheetDescription>A sheet.</SheetDescription>
                </SheetHeader>
                <SheetFooter>
                  <SheetClose variant="outline">Done</SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          ))}
        </Stack>
      </Part>
      <Part name="popover">
        <Stack orientation="horizontal" justify="center">
          {(["top", "bottom", "left", "right", "inline-start", "inline-end"] as const).map(
            (side) => (
              <Popover key={side}>
                <PopoverTrigger variant="outline">{side}</PopoverTrigger>
                <PopoverContent side={side} sideOffset={8}>
                  <PopoverHeader>
                    <PopoverTitle>On {side}</PopoverTitle>
                    <PopoverDescription>A popover.</PopoverDescription>
                  </PopoverHeader>
                  <Input aria-label={`Field ${side}`} />
                </PopoverContent>
              </Popover>
            ),
          )}
          {(["start", "end"] as const).map((align) => (
            <Popover key={align}>
              <PopoverTrigger variant="outline">{align}</PopoverTrigger>
              <PopoverContent align={align} alignOffset={10} aria-label={align}>
                <p>Aligned</p>
                <Menu />
              </PopoverContent>
            </Popover>
          ))}
          <Popover open={popover} onOpenChange={setPopover}>
            <PopoverTrigger>Controlled</PopoverTrigger>
            <PopoverContent aria-label="Controlled">
              <Button onClick={() => setPopover(false)}>Close it</Button>
            </PopoverContent>
          </Popover>
        </Stack>
      </Part>
      <Part name="dropdown-menu">
        <Menu />
      </Part>
      <Part name="hover-card">
        <HoverCard>
          <HoverCardTrigger href="#nextjs">@nextjs</HoverCardTrigger>
          <HoverCardContent>
            The React Framework. <a href="#more">More</a>
          </HoverCardContent>
        </HoverCard>
      </Part>
      <Part name="tooltip">
        <Stack orientation="horizontal">
          <Tooltip>
            <TooltipTrigger variant="outline">Hover</TooltipTrigger>
            <TooltipContent>A tip</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger href="#tooltip">Link</TooltipTrigger>
            <TooltipContent side="bottom">Another tip</TooltipContent>
          </Tooltip>
          <TooltipProvider delay={300}>
            <Tooltip>
              <TooltipTrigger variant="outline">Wait</TooltipTrigger>
              <TooltipContent>A slow tip</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </Stack>
      </Part>
      <Part name="toast">
        <Stack orientation="horizontal">
          <Button onClick={() => toast.add({ title: "Saved", description: "All of it." })}>
            Toast
          </Button>
          <Button
            onClick={() =>
              toast.add({
                title: "Failed",
                type: "error",
                actionProps: { children: "Retry", onClick: () => toast.close() },
              })
            }
          >
            Error
          </Button>
        </Stack>
      </Part>
      <Part name="command">
        <Command label="Commands">
          <CommandInput placeholder="Search" />
          <CommandList>
            <CommandEmpty>Nothing found</CommandEmpty>
            <CommandGroup heading="Pages">
              <CommandItem>
                Home <CommandShortcut>⌘H</CommandShortcut>
              </CommandItem>
              <CommandItem data-checked="true">Pricing</CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandItem disabled>Off</CommandItem>
          </CommandList>
        </Command>
        <Button onClick={() => setCommand(true)}>Palette</Button>
        <CommandDialog open={command} onOpenChange={setCommand}>
          <Command label="Palette">
            <CommandInput placeholder="Type a command" />
            <CommandList>
              <CommandItem onSelect={() => setCommand(false)}>Run</CommandItem>
            </CommandList>
          </Command>
        </CommandDialog>
      </Part>
      <Part name="navigation-menu">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#one">One</NavigationMenuLink>
                <NavigationMenuLink href="#two" active>
                  Two
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Company</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#about">About</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#pricing">Pricing</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Part>
      <Part name="sidebar">
        <SidebarProvider className="min-h-0">
          <Sidebar className="h-64">
            <SidebarHeader>Docs</SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Start</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton href="#sidebar" isActive>
                        Install
                      </SidebarMenuButton>
                      <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="#sidebar">Sub</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>Footer</SidebarFooter>
          </Sidebar>
          <SidebarTrigger />
        </SidebarProvider>
      </Part>
      <Part name="carousel-api">
        <Carousel setApi={setSlides} opts={{ align: "start" }} aria-label="Photos">
          <CarouselContent>
            {[1, 2, 3, 4].map((number) => (
              <CarouselItem key={number} className="basis-1/2">
                <Link href={`#photo-${number}`}>Photo {number}</Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <p>
          Photo {slide + 1} of {slides?.scrollSnapList().length}
        </p>
        <Button onClick={() => slides?.scrollTo(slides.scrollSnapList().length - 1)}>Last</Button>
      </Part>
      <Part name="sidebar-icons">
        <SidebarProvider defaultOpen={false} className="min-h-0">
          <Sidebar collapsible="icon" variant="inset" className="h-64">
            <SidebarInput aria-label="Find" placeholder="Find" />
            <SidebarSeparator />
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Account</SidebarGroupLabel>
                <SidebarGroupAction aria-label="Add">
                  <IconLayoutSidebar />
                </SidebarGroupAction>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Home">
                      <IconLayoutSidebar />
                      <span>Home</span>
                    </SidebarMenuButton>
                    <SidebarMenuAction showOnHover aria-label="Pin">
                      <IconX />
                    </SidebarMenuAction>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton href="#inbox" tooltip={{ children: "Inbox" }}>
                      <IconLayoutSidebar />
                      <span>Inbox</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>3</SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuSkeleton showIcon />
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
            <SidebarRail />
          </Sidebar>
          <SidebarInset>
            <SidebarTrigger />
          </SidebarInset>
        </SidebarProvider>
      </Part>
      <Part name="direction">
        <DirectionProvider direction="rtl">
          <div dir="rtl">
            <Popover>
              <PopoverTrigger variant="outline">Right to left</PopoverTrigger>
              <PopoverContent side="inline-end" aria-label="Right to left">
                Beside it
              </PopoverContent>
            </Popover>
          </div>
        </DirectionProvider>
      </Part>
    </>
  );
}
