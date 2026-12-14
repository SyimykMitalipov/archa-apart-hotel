"use client";

import type { CalendarDate } from "@internationalized/date";
import { CalendarDays } from "lucide-react";
import { DatePicker, DateField, Calendar, Label } from "@heroui/react";

export function BookingDatePicker({ label, minValue, value, onChange }: {
  label: string;
  minValue: CalendarDate;
  value: CalendarDate | null;
  onChange: (value: CalendarDate | null) => void;
}) {
  return (
    <DatePicker<CalendarDate> className="booking-field" minValue={minValue}
      value={value} onChange={onChange} isRequired granularity="day">
      <Label>{label}</Label>
      <DateField.Group fullWidth>
        <DateField.Input>{segment => <DateField.Segment segment={segment} />}</DateField.Input>
        <DateField.Suffix>
          <DatePicker.Trigger aria-label={label}><CalendarDays size={18} /></DatePicker.Trigger>
        </DateField.Suffix>
      </DateField.Group>
      <DatePicker.Popover>
        <Calendar aria-label={label}>
          <Calendar.Header>
            <Calendar.NavButton slot="previous" />
            <Calendar.Heading />
            <Calendar.NavButton slot="next" />
          </Calendar.Header>
          <Calendar.Grid>
            <Calendar.GridHeader>{day => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}</Calendar.GridHeader>
            <Calendar.GridBody>{date => <Calendar.Cell date={date} />}</Calendar.GridBody>
          </Calendar.Grid>
        </Calendar>
      </DatePicker.Popover>
    </DatePicker>
  );
}
