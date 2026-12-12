"use client";

import { IconSearch } from "@tabler/icons-react";
import * as React from "react";

import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { Checkbox } from "../ui/checkbox";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "../ui/combobox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "../ui/field";
import { Input } from "../ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "../ui/input-group";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "../ui/input-otp";
import { Label } from "../ui/label";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "../ui/native-select";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Slider } from "../ui/slider";
import { Switch } from "../ui/switch";
import { Textarea } from "../ui/textarea";
import { Toggle } from "../ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { Part } from "./part";

const fruits = ["Apple", "Banana", "Cherry"];

export function Forms() {
  const anchor = useComboboxAnchor();
  const [on, setOn] = React.useState(false);
  const [plan, setPlan] = React.useState("pro");
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 10, 24));
  return (
    <>
      <Part name="field">
        <FieldSet>
          <FieldLegend>Account</FieldLegend>
          <FieldGroup>
            <Field data-invalid>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input id="email" type="email" aria-invalid />
              <FieldDescription>We never share it.</FieldDescription>
              <FieldError errors={[{ message: "Required" }, { message: "Too short" }, undefined]} />
            </Field>
            <FieldSeparator>or</FieldSeparator>
            <Field orientation="horizontal">
              <Checkbox id="news" defaultChecked />
              <FieldContent>
                <FieldLabel htmlFor="news">News</FieldLabel>
                <FieldTitle>Once a month</FieldTitle>
              </FieldContent>
            </Field>
            <Field orientation="responsive">
              <FieldLabel htmlFor="bio">Bio</FieldLabel>
              <Textarea id="bio" />
            </Field>
          </FieldGroup>
        </FieldSet>
      </Part>
      <Part name="checkbox">
        <Label>
          <Checkbox checked={on} onCheckedChange={setOn} /> Controlled
        </Label>
        <Label>
          <Checkbox indeterminate /> Some
        </Label>
        <Label>
          <Checkbox disabled /> Off
        </Label>
      </Part>
      <Part name="switch">
        <Label>
          <Switch checked={on} onCheckedChange={setOn} /> Controlled
        </Label>
        <Label>
          <Switch size="sm" defaultChecked /> Small
        </Label>
      </Part>
      <Part name="radio-group">
        <RadioGroup value={plan} onValueChange={setPlan} aria-label="Plan">
          <Label>
            <RadioGroupItem value="free" /> Free
          </Label>
          <Label>
            <RadioGroupItem value="pro" /> Pro
          </Label>
        </RadioGroup>
        <RadioGroup defaultValue="b" aria-label="Letter">
          <Label>
            <RadioGroupItem value="a" /> A
          </Label>
          <Label>
            <RadioGroupItem value="b" /> B
          </Label>
          <Label>
            <RadioGroupItem value="c" disabled /> C
          </Label>
        </RadioGroup>
        <RadioGroup defaultValue="yes" readOnly aria-label="Fixed">
          <Label>
            <RadioGroupItem value="yes" /> Yes
          </Label>
          <Label>
            <RadioGroupItem value="no" /> No
          </Label>
        </RadioGroup>
      </Part>
      <Part name="input-group">
        <InputGroup>
          <InputGroupInput aria-label="Search" />
          <InputGroupAddon>
            <IconSearch />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <InputGroupText>3 results</InputGroupText>
            <InputGroupButton>Go</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupTextarea aria-label="Message" />
          <InputGroupAddon align="block-end">Markdown</InputGroupAddon>
        </InputGroup>
      </Part>
      <Part name="input-otp">
        <InputOTP maxLength={4} aria-label="Code">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      </Part>
      <Part name="native-select">
        <NativeSelect aria-label="Size" defaultValue="m">
          <NativeSelectOption value="s">Small</NativeSelectOption>
          <NativeSelectOptGroup label="Big">
            <NativeSelectOption value="m">Medium</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      </Part>
      <Part name="select">
        <Select items={[{ label: "Pick one", value: null }, ...fruits.map(toItem)]}>
          <SelectTrigger aria-label="Fruit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Fruit</SelectLabel>
              {fruits.map((fruit) => (
                <SelectItem key={fruit} value={fruit}>
                  {fruit}
                </SelectItem>
              ))}
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectItem value="none" disabled>
                None
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Part>
      <Part name="combobox">
        <Combobox items={fruits}>
          <ComboboxInput aria-label="One fruit" showClear />
          <ComboboxContent>
            <ComboboxEmpty>Nothing found</ComboboxEmpty>
            <ComboboxList>
              {(fruit: string) => (
                <ComboboxItem key={fruit} value={fruit}>
                  {fruit}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <Combobox items={fruits} multiple defaultValue={["Apple"]}>
          <ComboboxChips ref={anchor}>
            <ComboboxValue>
              {(chosen: string[]) => (
                <>
                  {chosen.map((fruit) => (
                    <ComboboxChip key={fruit}>{fruit}</ComboboxChip>
                  ))}
                  <ComboboxChipsInput aria-label="Many fruits" />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
            <ComboboxList>
              {(fruit: string) => (
                <ComboboxItem key={fruit} value={fruit}>
                  {fruit}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Part>
      <Part name="slider">
        <Slider defaultValue={50} aria-label="Volume" />
        <Slider defaultValue={[20, 80]} aria-label="Range" />
        <Slider defaultValue={30} orientation="vertical" aria-label="Height" />
      </Part>
      <Part name="toggle">
        <Toggle variant="outline">Bold</Toggle>
      </Part>
      <Part name="toggle-group">
        <ToggleGroup defaultValue={["left"]} variant="outline" spacing={0} aria-label="Align">
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
          <ToggleGroupItem value="right">Right</ToggleGroupItem>
        </ToggleGroup>
      </Part>
      <Part name="calendar">
        <Calendar mode="single" selected={day} onSelect={setDay} defaultMonth={day} />
        <Calendar
          mode="range"
          labels={{ labelNav: () => "Months" }}
          captionLayout="dropdown"
          showWeekNumber
          defaultMonth={new Date(2026, 10)}
          selected={{ from: new Date(2026, 10, 10), to: new Date(2026, 10, 13) }}
        />
      </Part>
      <Button type="submit" form="none">
        Submit
      </Button>
    </>
  );
}

function toItem(value: string) {
  return { label: value, value };
}
