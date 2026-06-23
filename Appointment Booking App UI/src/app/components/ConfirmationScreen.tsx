import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  DollarSign, 
  User,
  MapPin,
  Phone,
  CheckCircle2
} from "lucide-react";
import { Booking } from "../App";

interface ConfirmationScreenProps {
  booking: Booking;
  onConfirm: () => void;
  onBack: () => void;
}

export default function ConfirmationScreen({ booking, onConfirm, onBack }: ConfirmationScreenProps) {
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
          <h1 className="text-2xl font-bold">Confirm Booking</h1>
        </div>
        <p className="text-pink-100">Review your appointment details</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-24">
        {/* Appointment Details */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-gray-900">{booking.service}</h2>
                <p className="text-sm text-gray-600">{booking.duration} minutes</p>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Specialist</p>
                  <p className="font-semibold text-gray-900">{booking.staff}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Date</p>
                  <p className="font-semibold text-gray-900">{booking.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Time</p>
                  <p className="font-semibold text-gray-900">{booking.time}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Price</p>
                  <p className="font-semibold text-gray-900">${booking.price}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location Info */}
        <Card className="border-0 shadow-md mb-6">
          <CardContent className="p-5">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-pink-500" />
              Location
            </h3>
            <p className="text-sm text-gray-700 mb-2">Luxe Salon & Spa</p>
            <p className="text-sm text-gray-600">123 Fashion Avenue, Suite 100</p>
            <p className="text-sm text-gray-600">Downtown, CA 90210</p>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card className="border-0 shadow-md mb-6">
          <CardContent className="p-5">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Phone className="w-5 h-5 text-pink-500" />
              Contact
            </h3>
            <p className="text-sm text-gray-700">Phone: (555) 123-4567</p>
            <p className="text-sm text-gray-600 mt-1">Email: info@luxesalon.com</p>
          </CardContent>
        </Card>

        {/* Cancellation Policy */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
          <h4 className="font-semibold text-gray-900 text-sm mb-2">Cancellation Policy</h4>
          <p className="text-xs text-gray-600">
            Free cancellation up to 24 hours before appointment. Late cancellations may incur a fee.
          </p>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-6 max-w-md mx-auto">
        <Button 
          onClick={onConfirm}
          className="w-full h-14 text-lg rounded-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
        >
          Confirm Appointment
        </Button>
      </div>
    </div>
  );
}
