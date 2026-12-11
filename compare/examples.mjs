// One example per component, written the way shadcn's docs write it.
// `@@outline` on a trigger is `render={<Button variant="outline" />}` in shadcn and `variant="outline"` in tinyshad.
// `@@href:/x` is `render={<a href="/x" />} nativeButton={false}` in shadcn and `href="/x"` in tinyshad.
// `@@a:/x` is `render={<a href="/x" />}` in shadcn and `href="/x"` in tinyshad.
// `s` and `t` replace `code` on one side. `client` puts the example in a "use client" file.

const rows = (n) => Array.from({ length: n }, (_, i) => `<p>Line ${i + 1}</p>`).join("");

export const examples = {
  accordion: {
    code: `<Accordion>
  <AccordionItem value="a"><AccordionTrigger>Is it accessible?</AccordionTrigger><AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent></AccordionItem>
  <AccordionItem value="b"><AccordionTrigger>Is it styled?</AccordionTrigger><AccordionContent>Yes.</AccordionContent></AccordionItem>
  <AccordionItem value="c"><AccordionTrigger>Is it animated?</AccordionTrigger><AccordionContent>Yes.</AccordionContent></AccordionItem>
</Accordion>`,
  },
  alert: {
    code: `<Alert><AlertTitle>Heads up!</AlertTitle><AlertDescription>You can add components to your app using the cli.</AlertDescription></Alert>`,
  },
  "alert-dialog": {
    code: `<AlertDialog>
  <AlertDialogTrigger @@outline>Delete account</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader><AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle><AlertDialogDescription>This action cannot be undone.</AlertDialogDescription></AlertDialogHeader>
    <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction>Continue</AlertDialogAction></AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  },
  "aspect-ratio": {
    code: `<div className="w-64"><AspectRatio ratio={16 / 9} className="bg-muted"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="Photo" className="size-full object-cover" /></AspectRatio></div>`,
  },
  attachment: {
    code: `<AttachmentGroup>
  <Attachment>
    <AttachmentMedia />
    <AttachmentContent><AttachmentTitle>report.pdf</AttachmentTitle><AttachmentDescription>12 KB</AttachmentDescription></AttachmentContent>
    <AttachmentActions><AttachmentAction aria-label="Remove report.pdf">×</AttachmentAction></AttachmentActions>
  </Attachment>
</AttachmentGroup>`,
  },
  avatar: {
    code: `<Avatar><AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" /><AvatarFallback>CN</AvatarFallback></Avatar>`,
  },
  badge: {
    code: `<div className="flex gap-2"><Badge>Badge</Badge><Badge variant="secondary">Secondary</Badge><Badge variant="destructive">Destructive</Badge><Badge variant="outline">Outline</Badge></div>`,
  },
  breadcrumb: {
    code: `<Breadcrumb><BreadcrumbList>
  <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator />
  <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem><BreadcrumbSeparator />
  <BreadcrumbItem><BreadcrumbLink href="/docs">Components</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator />
  <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
</BreadcrumbList></Breadcrumb>`,
  },
  bubble: {
    code: `<BubbleGroup>
  <Bubble variant="muted"><BubbleContent>Hello</BubbleContent></Bubble>
  <Bubble align="end"><BubbleContent>Hi there</BubbleContent><BubbleReactions>👍</BubbleReactions></Bubble>
</BubbleGroup>`,
  },
  button: {
    code: `<div className="flex gap-2"><Button>Button</Button><Button variant="outline">Outline</Button><Button variant="ghost" size="sm">Ghost</Button><Button @@href:/docs>Link</Button></div>`,
  },
  "button-group": {
    code: `<ButtonGroup><Button variant="outline">Archive</Button><Button variant="outline">Report</Button><ButtonGroupSeparator /><Button variant="outline">Snooze</Button></ButtonGroup>`,
  },
  calendar: { code: `<Calendar mode="single" className="rounded-md border" />` },
  card: {
    code: `<Card className="w-80">
  <CardHeader><CardTitle>Login to your account</CardTitle><CardDescription>Enter your email below.</CardDescription><CardAction><Button variant="link">Sign up</Button></CardAction></CardHeader>
  <CardContent><Input type="email" aria-label="Email" placeholder="m@example.com" /></CardContent>
  <CardFooter><Button className="w-full">Login</Button></CardFooter>
</Card>`,
  },
  carousel: {
    code: `<Carousel className="mx-12 w-full max-w-xs">
  <CarouselContent>${[1, 2, 3, 4, 5].map((n) => `<CarouselItem><Card><CardContent className="flex aspect-square items-center justify-center p-6">${n}</CardContent></Card></CarouselItem>`).join("")}</CarouselContent>
  <CarouselPrevious /><CarouselNext />
</Carousel>`,
  },
  checkbox: {
    code: `<div className="flex items-center gap-2"><Checkbox id="terms" /><Label htmlFor="terms">Accept terms and conditions</Label></div>`,
  },
  "code-block": {
    async: true,
    code: `<CodeBlock>
  <CodeBlockHeader><CodeBlockTitle>hello.ts</CodeBlockTitle><CodeBlockActions><CodeBlockCopyButton value={source} /></CodeBlockActions></CodeBlockHeader>
  <CodeBlockContent lineNumbers>{lines?.map((line, i) => <CodeBlockLine key={i}>{line}</CodeBlockLine>)}</CodeBlockContent>
</CodeBlock>`,
  },
  collapsible: {
    code: `<Collapsible className="w-80">
  <CollapsibleTrigger @@outline>@peduarte starred 3 repositories</CollapsibleTrigger>
  <CollapsibleContent><div className="rounded-md border px-4 py-2">@radix-ui/primitives</div><div className="rounded-md border px-4 py-2">@stitches/react</div></CollapsibleContent>
</Collapsible>`,
  },
  combobox: {
    client: true,
    code: `<Combobox items={["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"]}>
  <ComboboxInput placeholder="Select a framework" aria-label="Framework" />
  <ComboboxContent>
    <ComboboxEmpty>No items found.</ComboboxEmpty>
    <ComboboxList>{(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}</ComboboxList>
  </ComboboxContent>
</Combobox>`,
  },
  command: {
    code: `<Command className="w-80 rounded-lg border">
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions"><CommandItem>Calendar</CommandItem><CommandItem>Search Emoji</CommandItem><CommandItem>Calculator</CommandItem></CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Settings"><CommandItem>Profile<CommandShortcut>⌘P</CommandShortcut></CommandItem><CommandItem>Settings<CommandShortcut>⌘S</CommandShortcut></CommandItem></CommandGroup>
  </CommandList>
</Command>`,
  },
  dialog: {
    code: `<Dialog>
  <DialogTrigger @@outline>Edit profile</DialogTrigger>
  <DialogContent>
    <DialogHeader><DialogTitle>Edit profile</DialogTitle><DialogDescription>Make changes to your profile here.</DialogDescription></DialogHeader>
    <Input aria-label="Name" defaultValue="Pedro Duarte" />
    <DialogFooter><DialogClose @@outline>Cancel</DialogClose><Button type="submit">Save changes</Button></DialogFooter>
  </DialogContent>
</Dialog>`,
  },
  direction: { code: `<DirectionProvider direction="rtl"><p dir="rtl">مرحبا</p></DirectionProvider>` },
  "dropdown-menu": {
    code: `<DropdownMenu>
  <DropdownMenuTrigger @@outline>Open</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup><DropdownMenuLabel>My Account</DropdownMenuLabel><DropdownMenuItem>Profile<DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut></DropdownMenuItem><DropdownMenuItem>Billing</DropdownMenuItem></DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuSub><DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger><DropdownMenuSubContent><DropdownMenuItem>Email</DropdownMenuItem><DropdownMenuItem>Message</DropdownMenuItem></DropdownMenuSubContent></DropdownMenuSub>
    <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
  },
  empty: {
    code: `<Empty><EmptyHeader><EmptyMedia variant="icon">∅</EmptyMedia><EmptyTitle>No Projects Yet</EmptyTitle><EmptyDescription>Get started by creating your first project.</EmptyDescription></EmptyHeader><EmptyContent><Button>Create Project</Button></EmptyContent></Empty>`,
  },
  field: {
    code: `<form className="w-80"><FieldSet>
  <FieldLegend>Payment Method</FieldLegend><FieldDescription>All transactions are secure and encrypted</FieldDescription>
  <FieldGroup>
    <Field><FieldLabel htmlFor="name">Name on Card</FieldLabel><Input id="name" placeholder="Evil Rabbit" required /></Field>
    <Field orientation="horizontal"><Checkbox id="same" defaultChecked /><FieldLabel htmlFor="same" className="font-normal">Same as shipping address</FieldLabel></Field>
    <Field><FieldLabel htmlFor="comments">Comments</FieldLabel><Textarea id="comments" /><FieldError>Required</FieldError></Field>
  </FieldGroup>
</FieldSet></form>`,
  },
  input: { code: `<Input type="email" placeholder="Email" aria-label="Email" className="w-64" />` },
  "input-group": {
    code: `<InputGroup className="w-80"><InputGroupInput placeholder="Search..." aria-label="Search" /><InputGroupAddon><InputGroupText>⌕</InputGroupText></InputGroupAddon><InputGroupAddon align="inline-end"><InputGroupButton>Search</InputGroupButton></InputGroupAddon></InputGroup>`,
  },
  "input-otp": {
    code: `<InputOTP maxLength={6}><InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup><InputOTPSeparator /><InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup></InputOTP>`,
  },
  item: {
    code: `<Item variant="outline" className="w-96"><ItemContent><ItemTitle>Basic Item</ItemTitle><ItemDescription>A simple item with title and description.</ItemDescription></ItemContent><ItemActions><Button variant="outline" size="sm">Action</Button></ItemActions></Item>`,
  },
  kbd: { code: `<KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>` },
  label: { code: `<div className="grid gap-2"><Label htmlFor="email">Your email address</Label><Input id="email" /></div>` },
  marker: {
    code: `<Marker><MarkerIcon>★</MarkerIcon><MarkerContent>Pinned</MarkerContent></Marker>`,
  },
  message: {
    code: `<MessageGroup>
  <Message><MessageAvatar><Avatar><AvatarFallback>AB</AvatarFallback></Avatar></MessageAvatar><MessageContent><MessageHeader>Ann</MessageHeader><Bubble variant="muted"><BubbleContent>Hello</BubbleContent></Bubble><MessageFooter>Now</MessageFooter></MessageContent></Message>
  <Message align="end"><MessageContent><Bubble><BubbleContent>Hi!</BubbleContent></Bubble></MessageContent></Message>
</MessageGroup>`,
  },
  "message-scroller": {
    code: `<MessageScrollerProvider autoScroll>
  <MessageScroller className="h-48 w-80">
    <MessageScrollerViewport aria-label="Messages">
      <MessageScrollerContent>{Array.from({ length: 20 }, (_, i) => <MessageScrollerItem key={i} messageId={String(i)}><Bubble variant="muted"><BubbleContent>Message {i + 1}</BubbleContent></Bubble></MessageScrollerItem>)}</MessageScrollerContent>
    </MessageScrollerViewport>
    <MessageScrollerButton />
  </MessageScroller>
</MessageScrollerProvider>`,
  },
  "native-select": {
    code: `<NativeSelect aria-label="Status"><NativeSelectOption value="">Select status</NativeSelectOption><NativeSelectOption value="todo">Todo</NativeSelectOption><NativeSelectOption value="done">Done</NativeSelectOption></NativeSelect>`,
  },
  "navigation-menu": {
    code: `<NavigationMenu><NavigationMenuList>
  <NavigationMenuItem><NavigationMenuTrigger>Getting started</NavigationMenuTrigger><NavigationMenuContent><ul className="grid w-96 gap-2"><li><NavigationMenuLink href="/docs">Introduction</NavigationMenuLink></li><li><NavigationMenuLink href="/docs/installation">Installation</NavigationMenuLink></li></ul></NavigationMenuContent></NavigationMenuItem>
  <NavigationMenuItem><NavigationMenuTrigger>Components</NavigationMenuTrigger><NavigationMenuContent><ul className="grid w-96 gap-2"><li><NavigationMenuLink href="/docs/alert">Alert</NavigationMenuLink></li><li><NavigationMenuLink href="/docs/dialog">Dialog</NavigationMenuLink></li></ul></NavigationMenuContent></NavigationMenuItem>
  <NavigationMenuItem><NavigationMenuLink href="/docs" className={navigationMenuTriggerStyle()}>Docs</NavigationMenuLink></NavigationMenuItem>
</NavigationMenuList></NavigationMenu>`,
  },
  pagination: {
    code: `<Pagination><PaginationContent>
  <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
  <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
  <PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem>
  <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
  <PaginationItem><PaginationEllipsis /></PaginationItem>
  <PaginationItem><PaginationNext href="#" /></PaginationItem>
</PaginationContent></Pagination>`,
  },
  popover: {
    code: `<Popover>
  <PopoverTrigger @@outline>Open popover</PopoverTrigger>
  <PopoverContent><PopoverHeader><PopoverTitle>Dimensions</PopoverTitle><PopoverDescription>Set the dimensions for the layer.</PopoverDescription></PopoverHeader><Input aria-label="Width" defaultValue="100%" /></PopoverContent>
</Popover>`,
  },
  progress: { code: `<Progress value={60} aria-label="Upload" className="w-64" />` },
  questionnaire: {
    code: `<Questionnaire>
  <QuestionnaireProgress />
  <QuestionnaireItem name="size" required>
    <QuestionnaireTitle>Which size?</QuestionnaireTitle><QuestionnaireDescription>Choose one.</QuestionnaireDescription>
    <QuestionnaireChoices><QuestionnaireChoice value="s">Small<QuestionnaireChoiceDescription>For one</QuestionnaireChoiceDescription></QuestionnaireChoice><QuestionnaireChoice value="l">Large</QuestionnaireChoice></QuestionnaireChoices>
    <QuestionnaireError />
  </QuestionnaireItem>
  <QuestionnaireItem name="note"><QuestionnaireTitle>Anything else?</QuestionnaireTitle><QuestionnaireInput aria-label="Note" /><QuestionnaireError /></QuestionnaireItem>
  <QuestionnaireActions><QuestionnairePrevious /><QuestionnaireSkip /><QuestionnaireNext /><QuestionnaireSubmit /></QuestionnaireActions>
</Questionnaire>`,
  },
  "radio-group": {
    code: `<RadioGroup defaultValue="comfortable">
  <div className="flex items-center gap-2"><RadioGroupItem value="default" id="r1" /><Label htmlFor="r1">Default</Label></div>
  <div className="flex items-center gap-2"><RadioGroupItem value="comfortable" id="r2" /><Label htmlFor="r2">Comfortable</Label></div>
  <div className="flex items-center gap-2"><RadioGroupItem value="compact" id="r3" /><Label htmlFor="r3">Compact</Label></div>
</RadioGroup>`,
  },
  "scroll-area": {
    code: `<ScrollArea className="h-48 w-48 rounded-md border"><div className="p-4">${rows(40)}</div></ScrollArea>`,
  },
  select: {
    code: `<Select items={[{ label: "Apple", value: "apple" }, { label: "Banana", value: "banana" }, { label: "Blueberry", value: "blueberry" }]}>
  <SelectTrigger className="w-44" aria-label="Fruit"><SelectValue /></SelectTrigger>
  <SelectContent><SelectGroup><SelectLabel>Fruits</SelectLabel><SelectItem value="apple">Apple</SelectItem><SelectItem value="banana">Banana</SelectItem><SelectItem value="blueberry">Blueberry</SelectItem></SelectGroup></SelectContent>
</Select>`,
  },
  separator: { code: `<div><p>Radix Primitives</p><Separator className="my-4" /><div className="flex h-5 gap-4"><span>Blog</span><Separator orientation="vertical" /><span>Docs</span></div></div>` },
  sheet: {
    code: `<Sheet>
  <SheetTrigger @@outline>Open</SheetTrigger>
  <SheetContent>
    <SheetHeader><SheetTitle>Edit profile</SheetTitle><SheetDescription>Make changes to your profile here.</SheetDescription></SheetHeader>
    <div className="px-4"><Input aria-label="Name" defaultValue="Pedro Duarte" /></div>
    <SheetFooter><Button type="submit">Save changes</Button><SheetClose @@outline>Close</SheetClose></SheetFooter>
  </SheetContent>
</Sheet>`,
  },
  sidebar: {
    code: `<SidebarProvider>
  <Sidebar>
    <SidebarContent><SidebarGroup><SidebarGroupLabel>Application</SidebarGroupLabel><SidebarGroupContent><SidebarMenu>
      ${["Home", "Inbox", "Calendar", "Search", "Settings"].map((n) => `<SidebarMenuItem><SidebarMenuButton @@a:#${n.toLowerCase()}>${n}</SidebarMenuButton></SidebarMenuItem>`).join("")}
    </SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent>
  </Sidebar>
  <SidebarInset><SidebarTrigger /><p className="p-4">Main</p></SidebarInset>
</SidebarProvider>`,
  },
  skeleton: { code: `<div className="flex items-center gap-4"><Skeleton className="size-12 rounded-full" /><div className="space-y-2"><Skeleton className="h-4 w-60" /><Skeleton className="h-4 w-48" /></div></div>` },
  slider: { code: `<Slider defaultValue={[50]} max={100} step={1} className="w-60" aria-label="Volume" />` },
  spinner: { code: `<Spinner />` },
  switch: { code: `<div className="flex items-center gap-2"><Switch id="airplane-mode" /><Label htmlFor="airplane-mode">Airplane Mode</Label></div>` },
  table: {
    code: `<Table><TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader><TableRow><TableHead>Invoice</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader>
  <TableBody>${["INV001", "INV002", "INV003"].map((i) => `<TableRow><TableCell>${i}</TableCell><TableCell>Paid</TableCell><TableCell className="text-right">$250.00</TableCell></TableRow>`).join("")}</TableBody>
  <TableFooter><TableRow><TableCell colSpan={2}>Total</TableCell><TableCell className="text-right">$750.00</TableCell></TableRow></TableFooter>
</Table>`,
  },
  tabs: {
    code: `<Tabs defaultValue="account" className="w-96">
  <TabsList><TabsTrigger value="account">Account</TabsTrigger><TabsTrigger value="password">Password</TabsTrigger></TabsList>
  <TabsContent value="account">Make changes to your account here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
</Tabs>`,
  },
  textarea: { code: `<Textarea placeholder="Type your message here." aria-label="Message" className="w-80" />` },
  toast: {
    client: true,
    code: `<Toaster><Button variant="outline" onClick={() => toast.add({ title: "Event has been created", description: "Sunday, December 03, 2023 at 9:00 AM" })}>Show Toast</Button></Toaster>`,
  },
  toggle: { code: `<Toggle aria-label="Toggle bold">B</Toggle>` },
  "toggle-group": {
    code: `<ToggleGroup variant="outline"><ToggleGroupItem value="bold" aria-label="Toggle bold">B</ToggleGroupItem><ToggleGroupItem value="italic" aria-label="Toggle italic">I</ToggleGroupItem><ToggleGroupItem value="underline" aria-label="Toggle underline">U</ToggleGroupItem></ToggleGroup>`,
  },
  tooltip: {
    code: `<TooltipProvider><Tooltip><TooltipTrigger @@outline>Hover</TooltipTrigger><TooltipContent><p>Add to library</p></TooltipContent></Tooltip></TooltipProvider>`,
  },
  trace: {
    code: `<Trace>
  <TraceLine status="running"><TraceIcon><Spinner /></TraceIcon><TraceTitle>Building</TraceTitle><TraceDescription>3 s</TraceDescription></TraceLine>
  <TraceCollapsible><TraceCollapsibleTrigger><TraceLine><TraceTitle>Thought</TraceTitle></TraceLine></TraceCollapsibleTrigger><TraceCollapsibleContent>About it</TraceCollapsibleContent></TraceCollapsible>
  <TraceLine status="error"><TraceTitle>Failed</TraceTitle></TraceLine>
</Trace>`,
  },

  // tinyshad only
  container: { only: "t", code: `<Container><p>Centered and padded.</p></Container>` },
  section: { only: "t", code: `<Section variant="muted"><p>A band of the page.</p></Section>` },
  stack: { only: "t", code: `<Stack orientation="horizontal"><Button>Start</Button><Button variant="outline">Docs</Button></Stack>` },
  grid: { only: "t", code: `<Grid columns="1 md:3"><Card>One</Card><Card>Two</Card><Card>Three</Card></Grid>` },
  heading: { only: "t", code: `<Heading size="xl">Sites that load at once</Heading>` },
  text: { only: "t", code: `<Text variant="muted" size="lg">With nothing to download.</Text>` },
  typeset: { only: "t", code: `<Typeset><h2>Title</h2><p>Some <a href="#">Markdown</a> text.</p><ul><li>One</li><li>Two</li></ul></Typeset>` },
  "on-this-page": {
    only: "t",
    code: `<div className="flex gap-8"><div>${["Intro", "Install", "Usage"].map((h) => `<h2 id="${h.toLowerCase()}" className="h-96">${h}</h2>`).join("")}</div><OnThisPage items={[{ id: "intro", text: "Intro", level: 2 }, { id: "install", text: "Install", level: 2 }, { id: "usage", text: "Usage", level: 2 }]} /></div>`,
  },

  // shadcn only
  chart: {
    only: "s",
    client: true,
    head: `import { Bar, BarChart } from "recharts";`,
    code: `<ChartContainer config={{ desktop: { label: "Desktop", color: "var(--chart-1)" } }} className="h-48 w-80"><BarChart data={[{ m: "Jan", desktop: 186 }, { m: "Feb", desktop: 305 }, { m: "Mar", desktop: 237 }]}><Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} /><ChartTooltip content={<ChartTooltipContent />} /></BarChart></ChartContainer>`,
  },
  "context-menu": {
    only: "s",
    code: `<ContextMenu><ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-md border border-dashed">Right click here</ContextMenuTrigger><ContextMenuContent><ContextMenuItem>Back</ContextMenuItem><ContextMenuItem>Forward</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem>Reload</ContextMenuItem></ContextMenuContent></ContextMenu>`,
  },
  drawer: {
    only: "s",
    code: `<Drawer><DrawerTrigger render={<Button variant="outline" />}>Open Drawer</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Move Goal</DrawerTitle><DrawerDescription>Set your daily activity goal.</DrawerDescription></DrawerHeader><DrawerFooter><Button>Submit</Button><DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose></DrawerFooter></DrawerContent></Drawer>`,
  },
  "hover-card": {
    code: `<HoverCard><HoverCardTrigger href="https://github.com/shadcn">@nextjs</HoverCardTrigger><HoverCardContent>The React Framework – created and maintained by @vercel.</HoverCardContent></HoverCard>`,
  },
  menubar: {
    only: "s",
    code: `<Menubar><MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent><MenubarItem>New Tab<MenubarShortcut>⌘T</MenubarShortcut></MenubarItem><MenubarItem>New Window</MenubarItem><MenubarSeparator /><MenubarItem>Print</MenubarItem></MenubarContent></MenubarMenu><MenubarMenu><MenubarTrigger>Edit</MenubarTrigger><MenubarContent><MenubarItem>Undo</MenubarItem><MenubarItem>Redo</MenubarItem></MenubarContent></MenubarMenu></Menubar>`,
  },
  resizable: {
    only: "s",
    code: `<ResizablePanelGroup orientation="horizontal" className="max-w-md rounded-lg border"><ResizablePanel defaultSize="50%"><div className="flex h-48 items-center justify-center p-6">One</div></ResizablePanel><ResizableHandle /><ResizablePanel defaultSize="50%"><div className="flex h-48 items-center justify-center p-6">Two</div></ResizablePanel></ResizablePanelGroup>`,
  },
};

// Whole pages: a typical landing page, and every part both sides have.
const join = (parts) => `<div className="grid gap-8">${parts.map((p) => examples[p].code).join("\n")}</div>`;
examples["page-landing"] = {
  code: join(["navigation-menu", "badge", "button", "card", "tabs", "accordion", "dialog", "tooltip", "separator"]),
};
examples["page-all"] = {
  code: join(Object.keys(examples).filter((p) => !examples[p].only && !examples[p].client && !examples[p].async && !p.startsWith("page-"))),
};
