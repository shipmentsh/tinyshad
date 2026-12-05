import { IconRocket } from "@tabler/icons-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "../ui/alert";
import { AspectRatio } from "../ui/aspect-ratio";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "../ui/avatar";
import { Badge } from "../ui/badge";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";
import { Button } from "../ui/button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "../ui/button-group";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "../ui/code-block";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../ui/empty";
import { Grid } from "../ui/grid";
import { Heading } from "../ui/heading";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "../ui/item";
import { Kbd, KbdGroup } from "../ui/kbd";
import { highlightCode } from "../ui/lib/highlighter";
import { OnThisPage } from "../ui/on-this-page";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination";
import { Progress, ProgressLabel, ProgressValue } from "../ui/progress";
import { ScrollArea } from "../ui/scroll-area";
import { Section } from "../ui/section";
import { Separator } from "../ui/separator";
import { Skeleton } from "../ui/skeleton";
import { Spinner } from "../ui/spinner";
import { Stack } from "../ui/stack";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Text } from "../ui/text";
import { Typeset } from "../ui/typeset";
import { Part } from "./part";

const code =
  'export function Hello({ name }: { name: string }) {\n  // Says hello\n  return <p className="hello">Hello, {name}</p>;\n}\n';
const lines = (await highlightCode(code, "tsx")) ?? [];
const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
const picture =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'><rect width='1' height='1' fill='teal'/></svg>";

export function Content() {
  return (
    <>
      <Part name="heading">
        <Heading level={3} size="xl">
          Extra large
        </Heading>
        <Heading level={3} size="lg">
          Large
        </Heading>
        <Heading level={3}>Small</Heading>
      </Part>
      <Part name="text">
        <Text size="lg">Large text</Text>
        <Text variant="muted">Muted text</Text>
        <Text size="sm" as="div">
          Small text
        </Text>
      </Part>
      <Part name="section">
        <Section variant="muted" size="sm">
          Muted
        </Section>
        <Section variant="dark" size="sm">
          Dark
        </Section>
      </Part>
      <Part name="grid">
        <Grid columns="2 md:3 lg:6">
          {[1, 2, 3, 4, 5, 6].map((number) => (
            <Card key={number} size="sm">
              <CardContent>{number}</CardContent>
            </Card>
          ))}
        </Grid>
        <Grid columns="md:1/3" gap="lg" align="center">
          <Text>One third</Text>
          <Text>The rest</Text>
        </Grid>
      </Part>
      <Part name="button">
        <Stack orientation="horizontal" align="center">
          {variants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
          <Button disabled>disabled</Button>
          <Button href="#button">link</Button>
        </Stack>
        <Stack orientation="horizontal" align="center">
          <Button size="xs">xs</Button>
          <Button size="sm">sm</Button>
          <Button size="lg">lg</Button>
          {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
            <Button key={size} size={size} aria-label={size}>
              <IconRocket />
            </Button>
          ))}
        </Stack>
      </Part>
      <Part name="button-group">
        <ButtonGroup>
          <Button variant="outline">One</Button>
          <Button variant="outline">Two</Button>
          <ButtonGroupSeparator />
          <ButtonGroupText>Text</ButtonGroupText>
        </ButtonGroup>
        <ButtonGroup orientation="vertical">
          <Button variant="outline">One</Button>
          <Button variant="outline">Two</Button>
        </ButtonGroup>
      </Part>
      <Part name="badge">
        <Stack orientation="horizontal">
          {variants.map((variant) => (
            <Badge key={variant} variant={variant}>
              {variant}
            </Badge>
          ))}
          <Badge href="#badge">link</Badge>
        </Stack>
      </Part>
      <Part name="card">
        <Card>
          <CardHeader>
            <CardTitle>Pro</CardTitle>
            <CardDescription>For teams.</CardDescription>
            <CardAction>
              <Button size="sm">Edit</Button>
            </CardAction>
          </CardHeader>
          <CardContent>What's in it</CardContent>
          <CardFooter>
            <Button>Buy</Button>
          </CardFooter>
        </Card>
      </Part>
      <Part name="alert">
        <Alert>
          <IconRocket />
          <AlertTitle>Sent</AlertTitle>
          <AlertDescription>It's on its way.</AlertDescription>
          <AlertAction>
            <Button size="xs">Undo</Button>
          </AlertAction>
        </Alert>
        <Alert variant="destructive">
          <AlertTitle>Failed</AlertTitle>
        </Alert>
      </Part>
      <Part name="accordion">
        <Accordion defaultValue={["one"]}>
          <AccordionItem value="one">
            <AccordionTrigger>One</AccordionTrigger>
            <AccordionContent>First</AccordionContent>
          </AccordionItem>
          <AccordionItem value="two">
            <AccordionTrigger>Two</AccordionTrigger>
            <AccordionContent>Second</AccordionContent>
          </AccordionItem>
          <AccordionItem value="three" disabled>
            <AccordionTrigger>Three</AccordionTrigger>
            <AccordionContent>Third</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion multiple>
          <AccordionItem>
            <AccordionTrigger>Four</AccordionTrigger>
            <AccordionContent>Fourth</AccordionContent>
          </AccordionItem>
          <AccordionItem>
            <AccordionTrigger>Five</AccordionTrigger>
            <AccordionContent>Fifth</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Part>
      <Part name="aspect-ratio">
        <AspectRatio ratio={16 / 9}>
          <img src={picture} alt="Teal" />
        </AspectRatio>
      </Part>
      <Part name="avatar">
        <Stack orientation="horizontal" align="center">
          {(["sm", "default", "lg"] as const).map((size) => (
            <Avatar key={size} size={size}>
              <AvatarFallback>AB</AvatarFallback>
              <AvatarImage src={picture} alt="Ada Bell" />
              <AvatarBadge />
            </Avatar>
          ))}
          <AvatarGroup>
            <Avatar>
              <AvatarFallback>CD</AvatarFallback>
              <AvatarImage src="/missing.png" alt="Cleo Dunn" />
            </Avatar>
            <Avatar>
              <AvatarFallback>EF</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
        </Stack>
      </Part>
      <Part name="breadcrumb">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#breadcrumb">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Here</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Part>
      <Part name="carousel">
        <Carousel opts={{ align: "start" }} aria-label="Slides">
          <CarouselContent>
            {[1, 2, 3].map((number) => (
              <CarouselItem key={number}>
                <Card>
                  <CardContent>Slide {number}</CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <Carousel orientation="vertical" aria-label="Pages">
          <CarouselContent className="h-32">
            {[1, 2, 3].map((number) => (
              <CarouselItem key={number}>Page {number}</CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Part>
      <Part name="code-block">
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>hello.ts</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value="hello" />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers startLine={9}>
            {"const a = 1;\n\nconst b = 2;\n"}
          </CodeBlockContent>
          <CodeBlockFooter>3 lines</CodeBlockFooter>
        </CodeBlock>
        <CodeBlock size="sm" variant="destructive">
          <CodeBlockContent wrap aria-label="A change">
            <CodeBlockLine variant="removed">old</CodeBlockLine>
            <CodeBlockLine variant="added">new</CodeBlockLine>
            <CodeBlockLine variant="highlighted">same</CodeBlockLine>
          </CodeBlockContent>
        </CodeBlock>
        <CodeBlock>
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
          <CodeBlockContent lineNumbers aria-label="Highlighted">
            {lines.map((line, index) => (
              <CodeBlockLine key={index}>{line}</CodeBlockLine>
            ))}
          </CodeBlockContent>
        </CodeBlock>
      </Part>
      <Part name="collapsible">
        <Collapsible>
          <CollapsibleTrigger variant="outline">More</CollapsibleTrigger>
          <CollapsibleContent>There it is</CollapsibleContent>
        </Collapsible>
      </Part>
      <Part name="empty">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconRocket />
            </EmptyMedia>
            <EmptyTitle>Nothing yet</EmptyTitle>
            <EmptyDescription>Make the first one.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Make one</Button>
          </EmptyContent>
        </Empty>
      </Part>
      <Part name="item">
        <ItemGroup>
          <Item variant="outline">
            <ItemMedia variant="icon">
              <IconRocket />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Title</ItemTitle>
              <ItemDescription>Description</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size="sm">Open</Button>
            </ItemActions>
          </Item>
          <Item variant="muted" size="sm">
            <ItemHeader>Header</ItemHeader>
            <ItemContent>Content</ItemContent>
            <ItemFooter>Footer</ItemFooter>
          </Item>
        </ItemGroup>
        <ItemSeparator />
        <Item href="#item" size="xs">
          A link
        </Item>
      </Part>
      <Part name="kbd">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Part>
      <Part name="on-this-page">
        <OnThisPage
          items={[
            { id: "accordion", text: "Accordion" },
            { id: "code-block", text: "Code block" },
            { id: "collapsible", text: "Collapsible", level: 3 },
            { id: "typeset", text: "Typeset" },
          ]}
        />
      </Part>
      <Part name="pagination">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#pagination" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#pagination" isActive>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#pagination" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Part>
      <Part name="progress">
        <Progress value={40}>
          <ProgressLabel>Uploading</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={null} aria-label="Waiting" />
      </Part>
      <Part name="scroll-area">
        <ScrollArea className="h-24">
          <div className="h-96">Tall</div>
        </ScrollArea>
      </Part>
      <Part name="separator">
        <Separator />
        <Stack orientation="horizontal">
          One
          <Separator orientation="vertical" />
          Two
        </Stack>
      </Part>
      <Part name="skeleton">
        <Skeleton className="h-4 w-40" />
      </Part>
      <Part name="spinner">
        <Spinner />
      </Part>
      <Part name="table">
        <Table>
          <TableCaption>Plans</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Plan</TableHead>
              <TableHead>Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Pro</TableCell>
              <TableCell>10</TableCell>
            </TableRow>
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell>Total</TableCell>
              <TableCell>10</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </Part>
      <Part name="tabs">
        <Tabs defaultValue="code">
          <TabsList>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="off" disabled>
              Off
            </TabsTrigger>
          </TabsList>
          <TabsContent value="code">The code</TabsContent>
          <TabsContent value="preview">The preview</TabsContent>
        </Tabs>
        <Tabs defaultValue="a" orientation="vertical">
          <TabsList variant="line">
            <TabsTrigger value="a">A</TabsTrigger>
            <TabsTrigger value="b">B</TabsTrigger>
          </TabsList>
          <TabsContent value="a">Page A</TabsContent>
          <TabsContent value="b">Page B</TabsContent>
        </Tabs>
      </Part>
      <Part name="typeset">
        <Typeset>
          <h3>A heading</h3>
          <p>
            A paragraph with <a href="#typeset">a link</a> and <code>code</code>.
          </p>
          <ul>
            <li>One</li>
            <li>Two</li>
          </ul>
          <blockquote>
            <p>A quote</p>
          </blockquote>
          <div className="not-typeset">
            <ul>
              <li>Plain</li>
            </ul>
          </div>
        </Typeset>
      </Part>
    </>
  );
}
