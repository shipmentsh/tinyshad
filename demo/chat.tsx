"use client";

import { IconRocket, IconX } from "@tabler/icons-react";
import * as React from "react";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "../ui/attachment";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "../ui/bubble";
import { Button } from "../ui/button";
import { Marker, MarkerContent, MarkerIcon } from "../ui/marker";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "../ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "../ui/message-scroller";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "../ui/questionnaire";
import { Spinner } from "../ui/spinner";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "../ui/trace";
import { Part } from "./part";

const states = ["idle", "uploading", "processing", "error", "done"] as const;
const looks = [
  "default",
  "secondary",
  "muted",
  "tinted",
  "outline",
  "ghost",
  "destructive",
] as const;

export function Chat() {
  const [count, setCount] = React.useState(8);
  const [answers, setAnswers] = React.useState("");
  function answer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAnswers(
      new URLSearchParams([...new FormData(event.currentTarget)] as string[][]).toString(),
    );
  }
  return (
    <>
      <Part name="attachment">
        <AttachmentGroup tabIndex={0} role="group" aria-label="Files">
          {states.map((state) => (
            <Attachment key={state} state={state}>
              <AttachmentMedia>
                {state === "uploading" ? <Spinner /> : <IconRocket />}
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{state}.pdf</AttachmentTitle>
                <AttachmentDescription>12 KB</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction aria-label={`Remove ${state}`}>
                  <IconX />
                </AttachmentAction>
              </AttachmentActions>
              <AttachmentTrigger href="#attachment" aria-label={`Open ${state}`} />
            </Attachment>
          ))}
          <Attachment orientation="vertical" size="sm">
            <AttachmentMedia />
            <AttachmentContent>
              <AttachmentTitle>tall.png</AttachmentTitle>
            </AttachmentContent>
          </Attachment>
        </AttachmentGroup>
      </Part>
      <Part name="bubble">
        <BubbleGroup>
          {looks.map((variant) => (
            <Bubble key={variant} variant={variant}>
              <BubbleContent>{variant}</BubbleContent>
            </Bubble>
          ))}
          <Bubble align="end">
            <BubbleContent href="#bubble">At the end</BubbleContent>
            <BubbleReactions>👍</BubbleReactions>
          </Bubble>
        </BubbleGroup>
      </Part>
      <Part name="marker">
        {(["default", "separator", "border"] as const).map((variant) => (
          <Marker key={variant} variant={variant}>
            <MarkerIcon>
              <IconRocket />
            </MarkerIcon>
            <MarkerContent>{variant}</MarkerContent>
          </Marker>
        ))}
      </Part>
      <Part name="message">
        <MessageGroup>
          {(["start", "end"] as const).map((align) => (
            <Message key={align} align={align}>
              <MessageAvatar>
                <Avatar>
                  <AvatarFallback>AB</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <MessageHeader>Ann</MessageHeader>
                <Bubble variant="muted">
                  <BubbleContent>Hello</BubbleContent>
                </Bubble>
                <MessageFooter>Now</MessageFooter>
              </MessageContent>
            </Message>
          ))}
        </MessageGroup>
      </Part>
      <Part name="message-scroller">
        <MessageScrollerProvider autoScroll>
          <MessageScroller className="h-48">
            <MessageScrollerViewport aria-label="Messages">
              <MessageScrollerContent>
                {Array.from({ length: count }, (_, index) => (
                  <MessageScrollerItem key={index} messageId={`${index}`}>
                    <Bubble variant="muted">
                      <BubbleContent>Message {index + 1}</BubbleContent>
                    </Bubble>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
        <Button onClick={() => setCount(count + 1)}>Another</Button>
      </Part>
      <Part name="questionnaire">
        <Questionnaire onSubmit={answer}>
          <QuestionnaireProgress />
          <QuestionnaireItem name="size" required>
            <QuestionnaireTitle>Which size?</QuestionnaireTitle>
            <QuestionnaireDescription>Choose one.</QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="s">
                Small
                <QuestionnaireChoiceDescription>For one</QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="l">Large</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="note">
            <QuestionnaireTitle>Anything else?</QuestionnaireTitle>
            <QuestionnaireInput aria-label="Note" />
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireSkip />
            <QuestionnaireNext />
            <QuestionnaireSubmit />
          </QuestionnaireActions>
        </Questionnaire>
        <output>{answers}</output>
      </Part>
      <Part name="trace">
        <Trace>
          <TraceLine status="running">
            <TraceIcon>
              <Spinner />
            </TraceIcon>
            <TraceTitle>Building</TraceTitle>
            <TraceDescription>3 s</TraceDescription>
          </TraceLine>
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceTitle>Thought</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>About it</TraceCollapsibleContent>
          </TraceCollapsible>
          <TraceLine status="error">
            <TraceTitle>Failed</TraceTitle>
          </TraceLine>
        </Trace>
      </Part>
    </>
  );
}
