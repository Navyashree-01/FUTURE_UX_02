import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { ArrowLeft, Calendar as CalendarIcon } from "lucide-react";
import { format, addDays, isSameDay } from "date-fns";

interface DateTimeSelectionScreenProps {
  onSelectDateTime: (date: string, time: string) => void;
  onBack: () => void;
  selectedStaff: string;
}

const timeSlots = [
  { time: "09:00 AM", available: true },
  { time: "09:30 AM", available: true },
  { time: "10:00 AM", available: false },
  { time: "10:30 AM", available: true },
  { time: "11:00 AM", available: true },
  { time: "11:30 AM", available: true },
  { time: "12:00 PM", available: false },
  { time: "12:30 PM", available: true },
  { time: "01:00 PM", available: true },
  { time: "01:30 PM", available: true },
  { time: "02:00 PM", available: true },
  { time: "02:30 PM", available: false },
  { time: "03:00 PM", available: true },
  { time: "03:30 PM", available: true },
  { time: "04:00 PM", available: true },
  { time: "04:30 PM", available: true },
  { time: "05:00 PM", available: true },
  { time: "05:30 PM", available: false }
];

export default function DateTimeSelectionScreen({ 
  onSelectDateTime, 
  onBack, 
  selectedStaff 
}: DateTimeSelectionScreenProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>("");

  const dates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));

  const handleContinue = () => {
    if (selectedTime) {
      onSelectDateTime(format(selectedDate, "MMM dd, yyyy"), selectedTime);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-pink-500 to-purple-500 text-white px-6 pt-12 pb-6 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold">Select Date & Time</h1>
        </div>
        <p className="text-pink-100">With {selectedStaff}</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-24">
        {/* Date Selection */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <CalendarIcon className="w-5 h-5 text-gray-700" />
            <h2 className="font-semibold text-gray-900">Select Date</h2>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
            {dates.map((date) => {
              const isSelected = isSameDay(date, selectedDate);
              const isToday = isSameDay(date, new Date());
              
              return (
                <button
                  key={date.toISOString()}
                  onClick={() => setSelectedDate(date)}
                  className={`flex-shrink-0 w-16 py-3 rounded-2xl text-center transition-all ${
                    isSelected
                      ? "bg-gradient-to-br from-pink-500 to-purple-500 text-white shadow-lg scale-105"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <div className="text-xs mb-1">
                    {format(date, "EEE")}
                  </div>
                  <div className="text-lg font-bold">
                    {format(date, "dd")}
                  </div>
                  {isToday && !isSelected && (
                    <div className="text-xs text-pink-500 font-medium mt-1">
                      Today
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Selection */}
        <div>
          <h2 className="font-semibold text-gray-900 mb-4">Available Time Slots</h2>
          
          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map((slot) => (
              <button
                key={slot.time}
                onClick={() => slot.available && setSelectedTime(slot.time)}
                disabled={!slot.available}
                className={`py-3 px-2 rounded-xl text-sm font-medium transition-all ${
                  selectedTime === slot.time
                    ? "bg-gradient-to-br from-pink-500 to-purple-500 text-white shadow-md"
                    : slot.available
                    ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    : "bg-gray-50 text-gray-400 cursor-not-allowed line-through"
                }`}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-6 max-w-md mx-auto">
        <Button 
          onClick={handleContinue}
          disabled={!selectedTime}
          className="w-full h-14 text-lg rounded-full"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
