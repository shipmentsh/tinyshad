"use client";

import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import type * as React from "react";

import { CheckIcon } from "./icons";
import { trigger, type ButtonVariants } from "./lib/button-variants";
import { cn } from "./lib/cn";
import type { PartProps } from "./lib/shared";

export const start = "use";

function Questionnaire({ className, ...props }: PartProps<typeof QuestionnairePrimitive.Root>) {
  return (
    <QuestionnairePrimitive.Root
      data-slot="questionnaire"
      className={cn("flex w-full min-w-0 flex-col gap-4", className)}
      {...props}
    />
  );
}

function QuestionnaireProgress({
  className,
  ...props
}: PartProps<typeof QuestionnairePrimitive.Progress>) {
  return (
    <QuestionnairePrimitive.Progress
      data-slot="questionnaire-progress"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

function QuestionnaireItem({ className, ...props }: PartProps<typeof QuestionnairePrimitive.Item>) {
  return (
    <QuestionnairePrimitive.Item
      data-slot="questionnaire-item"
      className={cn("flex min-w-0 flex-col gap-4 outline-none", className)}
      {...props}
    />
  );
}

function QuestionnaireTitle({
  className,
  ...props
}: PartProps<typeof QuestionnairePrimitive.Title>) {
  return (
    <QuestionnairePrimitive.Title
      data-slot="questionnaire-title"
      className={cn("font-heading font-bold", className)}
      {...props}
    />
  );
}

function QuestionnaireDescription({
  className,
  ...props
}: PartProps<typeof QuestionnairePrimitive.Description>) {
  return (
    <QuestionnairePrimitive.Description
      data-slot="questionnaire-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

function QuestionnaireChoices({
  className,
  ...props
}: PartProps<typeof QuestionnairePrimitive.Choices>) {
  return (
    <QuestionnairePrimitive.Choices
      data-slot="questionnaire-choices"
      className={cn("grid min-w-0 gap-2", className)}
      {...props}
    />
  );
}

function QuestionnaireChoice({
  className,
  children,
  ...props
}: PartProps<typeof QuestionnairePrimitive.Choice>) {
  return (
    <QuestionnairePrimitive.Choice
      data-slot="questionnaire-choice"
      className={cn(
        "group/questionnaire-choice relative flex items-start gap-2 rounded-md border border-input p-3 select-none has-[>input:focus-visible]:outline-2 has-[>input:focus-visible]:outline-ring data-disabled:opacity-50 data-invalid:border-destructive",
        className,
      )}
      {...props}
    >
      <QuestionnairePrimitive.ChoiceInput
        data-slot="questionnaire-choice-input"
        className="absolute inset-0 z-10 size-full opacity-0"
      />
      <span
        aria-hidden="true"
        data-slot="questionnaire-choice-indicator"
        className="flex size-4 shrink-0 translate-y-1 items-center justify-center rounded-sm border border-input group-data-checked/questionnaire-choice:border-primary group-data-checked/questionnaire-choice:bg-primary group-data-[type=radio]/questionnaire-choice:rounded-full"
      >
        <span
          data-slot="questionnaire-choice-indicator-dot"
          className="hidden size-2 rounded-full bg-primary-foreground group-data-checked/questionnaire-choice:block group-data-[type=checkbox]/questionnaire-choice:hidden"
        />
        <CheckIcon
          data-slot="questionnaire-choice-indicator-check"
          className="hidden size-3 text-primary-foreground group-data-checked/questionnaire-choice:block group-data-[type=radio]/questionnaire-choice:hidden"
        />
      </span>
      <QuestionnairePrimitive.ChoiceLabel
        data-slot="questionnaire-choice-label"
        className="flex min-w-0 flex-1 flex-col gap-1"
      >
        {children}
      </QuestionnairePrimitive.ChoiceLabel>
      <QuestionnairePrimitive.ChoiceShortcut
        data-slot="questionnaire-choice-shortcut"
        className="ms-auto hidden size-5 shrink-0 translate-y-0.5 items-center justify-center rounded-sm border border-input text-xs group-data-[shortcut]/questionnaire-choice:inline-flex"
      />
    </QuestionnairePrimitive.Choice>
  );
}

function QuestionnaireChoiceDescription({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="questionnaire-choice-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

function QuestionnaireInput({
  className,
  ...props
}: PartProps<typeof QuestionnairePrimitive.Input>) {
  return (
    <div data-slot="questionnaire-input-wrapper" className="w-full min-w-0">
      <QuestionnairePrimitive.Input
        data-slot="questionnaire-input"
        className={cn(
          "h-9 w-full min-w-0 rounded-md border border-input px-3 disabled:opacity-50 aria-invalid:border-destructive",
          className,
        )}
        {...props}
      />
    </div>
  );
}

function QuestionnaireError({
  className,
  ...props
}: PartProps<typeof QuestionnairePrimitive.Error>) {
  return (
    <QuestionnairePrimitive.Error
      data-slot="questionnaire-error"
      className={cn("mt-2 text-destructive", className)}
      {...props}
    />
  );
}

function QuestionnaireActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-actions"
      className={cn(
        "grid w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2",
        className,
      )}
      {...props}
    />
  );
}

function QuestionnairePrevious({
  className,
  children = "Previous",
  size = "default",
  variant = "outline",
  ...props
}: PartProps<typeof QuestionnairePrimitive.Previous> & ButtonVariants) {
  return (
    <QuestionnairePrimitive.Previous
      data-slot="questionnaire-previous"
      {...trigger({
        variant,
        size,
        className: cn("col-start-1 row-start-1 justify-self-start", className),
        ...props,
      })}
    >
      {children}
    </QuestionnairePrimitive.Previous>
  );
}

function QuestionnaireSkip({
  className,
  children = "Skip",
  size = "default",
  variant = "outline",
  ...props
}: PartProps<typeof QuestionnairePrimitive.Skip> & ButtonVariants) {
  return (
    <QuestionnairePrimitive.Skip
      data-slot="questionnaire-skip"
      {...trigger({ variant, size, className: cn("col-start-2 row-start-1", className), ...props })}
    >
      {children}
    </QuestionnairePrimitive.Skip>
  );
}

function QuestionnaireNext({
  className,
  children = "Next",
  size = "default",
  variant = "default",
  ...props
}: PartProps<typeof QuestionnairePrimitive.Next> & ButtonVariants) {
  return (
    <QuestionnairePrimitive.Next
      data-slot="questionnaire-next"
      {...trigger({ variant, size, className: cn("col-start-3 row-start-1", className), ...props })}
    >
      {children}
    </QuestionnairePrimitive.Next>
  );
}

function QuestionnaireSubmit({
  className,
  children = "Submit",
  size = "default",
  variant = "default",
  ...props
}: PartProps<typeof QuestionnairePrimitive.Submit> & ButtonVariants) {
  return (
    <QuestionnairePrimitive.Submit
      data-slot="questionnaire-submit"
      {...trigger({ variant, size, className: cn("col-start-3 row-start-1", className), ...props })}
    >
      {children}
    </QuestionnairePrimitive.Submit>
  );
}

export {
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
};
