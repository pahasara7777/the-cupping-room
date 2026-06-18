"use client";

import { useState } from "react";

const TIME_SLOTS = [
  "7:30 AM",
  "8:00 AM",
  "8:30 AM",
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
];

interface PickupTimePickerProps {
  value: string;
  onChange: (time: string) => void;
}

export function PickupTimePicker({ value, onChange }: PickupTimePickerProps) {
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });

  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="pickup-date"
          className="mb-2 block font-mono text-xs uppercase tracking-wider text-warm-grey"
        >
          Pickup date
        </label>
        <input
          id="pickup-date"
          type="date"
          value={date}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border border-ink/20 bg-paper px-3 py-2 font-mono text-sm text-ink focus:border-verdigris focus:outline-none focus:ring-1 focus:ring-verdigris"
        />
      </div>
      <div>
        <label
          htmlFor="pickup-time"
          className="mb-2 block font-mono text-xs uppercase tracking-wider text-warm-grey"
        >
          Pickup time
        </label>
        <select
          id="pickup-time"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-ink/20 bg-paper px-3 py-2 font-mono text-sm text-ink focus:border-verdigris focus:outline-none focus:ring-1 focus:ring-verdigris"
        >
          <option value="">Select a time</option>
          {TIME_SLOTS.map((slot) => (
            <option key={slot} value={`${date}T${slot}`}>
              {slot}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
