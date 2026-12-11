"use client";

import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";

import { CheckIcon } from "./icons";
import type { PartProps } from "./lib/shared";

export const hydrate = "use";

function QuestionnaireRoot(props: PartProps<typeof QuestionnairePrimitive.Root>) {
  return <QuestionnairePrimitive.Root {...props} />;
}

function ProgressPart(props: PartProps<typeof QuestionnairePrimitive.Progress>) {
  return <QuestionnairePrimitive.Progress {...props} />;
}

function ItemPart(props: PartProps<typeof QuestionnairePrimitive.Item>) {
  return <QuestionnairePrimitive.Item {...props} />;
}

function TitlePart(props: PartProps<typeof QuestionnairePrimitive.Title>) {
  return <QuestionnairePrimitive.Title {...props} />;
}

function DescriptionPart(props: PartProps<typeof QuestionnairePrimitive.Description>) {
  return <QuestionnairePrimitive.Description {...props} />;
}

function ChoicesPart(props: PartProps<typeof QuestionnairePrimitive.Choices>) {
  return <QuestionnairePrimitive.Choices {...props} />;
}

function ChoicePart({ children, ...props }: PartProps<typeof QuestionnairePrimitive.Choice>) {
  return (
    <QuestionnairePrimitive.Choice {...props}>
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

function InputPart(props: PartProps<typeof QuestionnairePrimitive.Input>) {
  return <QuestionnairePrimitive.Input {...props} />;
}

function ErrorPart(props: PartProps<typeof QuestionnairePrimitive.Error>) {
  return <QuestionnairePrimitive.Error {...props} />;
}

function PreviousPart(props: PartProps<typeof QuestionnairePrimitive.Previous>) {
  return <QuestionnairePrimitive.Previous {...props} />;
}

function SkipPart(props: PartProps<typeof QuestionnairePrimitive.Skip>) {
  return <QuestionnairePrimitive.Skip {...props} />;
}

function NextPart(props: PartProps<typeof QuestionnairePrimitive.Next>) {
  return <QuestionnairePrimitive.Next {...props} />;
}

function SubmitPart(props: PartProps<typeof QuestionnairePrimitive.Submit>) {
  return <QuestionnairePrimitive.Submit {...props} />;
}

export {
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
};
