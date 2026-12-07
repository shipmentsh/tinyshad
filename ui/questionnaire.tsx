import type * as React from "react";

import { trigger, type ButtonVariants } from "./lib/button-variants";
import { cn } from "./lib/cn";
import type { PartProps } from "./lib/shared";
import {
  ChoicePart,
  ChoicesPart,
  DescriptionPart,
  ErrorPart,
  InputPart,
  ItemPart,
  NextPart,
  PreviousPart,
  ProgressPart,
  QuestionnaireRoot,
  SkipPart,
  SubmitPart,
  TitlePart,
} from "./questionnaire-client";

function Questionnaire({ className, ...props }: PartProps<typeof QuestionnaireRoot>) {
  return (
    <QuestionnaireRoot
      data-slot="questionnaire"
      className={cn("flex w-full min-w-0 flex-col gap-4", className)}
      {...props}
    />
  );
}

function QuestionnaireProgress({ className, ...props }: PartProps<typeof ProgressPart>) {
  return (
    <ProgressPart
      data-slot="questionnaire-progress"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

function QuestionnaireItem({ className, ...props }: PartProps<typeof ItemPart>) {
  return (
    <ItemPart
      data-slot="questionnaire-item"
      className={cn("flex min-w-0 flex-col gap-4 outline-none", className)}
      {...props}
    />
  );
}

function QuestionnaireTitle({ className, ...props }: PartProps<typeof TitlePart>) {
  return (
    <TitlePart
      data-slot="questionnaire-title"
      className={cn("font-heading font-bold", className)}
      {...props}
    />
  );
}

function QuestionnaireDescription({ className, ...props }: PartProps<typeof DescriptionPart>) {
  return (
    <DescriptionPart
      data-slot="questionnaire-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

function QuestionnaireChoices({ className, ...props }: PartProps<typeof ChoicesPart>) {
  return (
    <ChoicesPart
      data-slot="questionnaire-choices"
      className={cn("grid min-w-0 gap-2", className)}
      {...props}
    />
  );
}

function QuestionnaireChoice({ className, ...props }: PartProps<typeof ChoicePart>) {
  return (
    <ChoicePart
      data-slot="questionnaire-choice"
      className={cn(
        "group/questionnaire-choice relative flex items-start gap-2 rounded-md border border-input p-3 select-none has-[>input:focus-visible]:outline-2 has-[>input:focus-visible]:outline-ring data-disabled:opacity-50 data-invalid:border-destructive",
        className,
      )}
      {...props}
    />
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

function QuestionnaireInput({ className, ...props }: PartProps<typeof InputPart>) {
  return (
    <div data-slot="questionnaire-input-wrapper" className="w-full min-w-0">
      <InputPart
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

function QuestionnaireError({ className, ...props }: PartProps<typeof ErrorPart>) {
  return (
    <ErrorPart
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
}: PartProps<typeof PreviousPart> & ButtonVariants) {
  return (
    <PreviousPart
      data-slot="questionnaire-previous"
      {...trigger({
        variant,
        size,
        className: cn("col-start-1 row-start-1 justify-self-start", className),
        ...props,
      })}
    >
      {children}
    </PreviousPart>
  );
}

function QuestionnaireSkip({
  className,
  children = "Skip",
  size = "default",
  variant = "outline",
  ...props
}: PartProps<typeof SkipPart> & ButtonVariants) {
  return (
    <SkipPart
      data-slot="questionnaire-skip"
      {...trigger({ variant, size, className: cn("col-start-2 row-start-1", className), ...props })}
    >
      {children}
    </SkipPart>
  );
}

function QuestionnaireNext({
  className,
  children = "Next",
  size = "default",
  variant = "default",
  ...props
}: PartProps<typeof NextPart> & ButtonVariants) {
  return (
    <NextPart
      data-slot="questionnaire-next"
      {...trigger({ variant, size, className: cn("col-start-3 row-start-1", className), ...props })}
    >
      {children}
    </NextPart>
  );
}

function QuestionnaireSubmit({
  className,
  children = "Submit",
  size = "default",
  variant = "default",
  ...props
}: PartProps<typeof SubmitPart> & ButtonVariants) {
  return (
    <SubmitPart
      data-slot="questionnaire-submit"
      {...trigger({ variant, size, className: cn("col-start-3 row-start-1", className), ...props })}
    >
      {children}
    </SubmitPart>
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
