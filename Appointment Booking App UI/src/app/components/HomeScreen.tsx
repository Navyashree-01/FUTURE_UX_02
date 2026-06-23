import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Calendar, 
  User, 
  Clock, 
  Sparkles, 
  Scissors, 
  Palette, 
  Heart,
  Star
} from "lucide-react";
import { Booking } from "../App";

interface HomeScreenProps {
  onBookNow: () => void;
  onViewBookings: () => void;
  upcomingBookings: Booking[];
}

export default function HomeScreen({ onBookNow, onViewBookings, upcomingBookings }: HomeScreenProps) {
  const services = [
    { name: "Haircut", icon: Scissors, color: "bg-pink-100 text-pink-600" },
    { name: "Coloring", icon: Palette, color: "bg-purple-100 text-purple-600" },
    { name: "Spa", icon: Heart, color: "bg-blue-100 text-blue-600" },
    { name: "More", icon: Sparkles, color: "bg-yellow-100 text-yellow-600" }
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-pink-500 to-purple-500 text-white px-6 pt-12 pb-8 rounded-b-[2rem]">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-pink-100 text-sm mb-1">Welcome back,</p>
            <h1 className="text-2xl font-bold">Sarah Johnson</h1>
          </div>
          <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <User className="w-5 h-5" />
          </button>
        </div>

        <Button 
          onClick={onBookNow}
          className="w-full h-14 bg-white text-pink-600 hover:bg-gray-50 rounded-full text-lg font-semibold shadow-lg"
        >
          <Calendar className="w-5 h-5 mr-2" />
          Book Appointment
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Quick Services */}
        <div className="mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Popular Services</h2>
          <div className="grid grid-cols-4 gap-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.name}
                  onClick={onBookNow}
                  className="flex flex-col items-center gap-2"
                >
                  <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs text-gray-700">{service.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900">Upcoming</h2>
            <button 
              onClick={onViewBookings}
              className="text-pink-500 text-sm font-medium"
            >
              View All
            </button>
          </div>

          {upcomingBookings.length > 0 ? (
            <div className="space-y-3">
              {upcomingBookings.map((booking, index) => (
                <Card key={index} className="border-0 shadow-md">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{booking.service}</h3>
                        <p className="text-sm text-gray-600 mt-1">with {booking.staff}</p>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        Confirmed
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {booking.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {booking.time}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-0 shadow-sm bg-gray-50">
              <CardContent className="p-6 text-center">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No upcoming appointments</p>
                <Button 
                  onClick={onBookNow}
                  variant="link" 
                  className="text-pink-500 mt-2"
                >
                  Book your first appointment
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Special Offer */}
        <Card className="border-0 bg-gradient-to-r from-yellow-400 to-orange-400 text-white shadow-lg">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5" fill="white" />
                  <span className="text-sm font-semibold">Special Offer</span>
                </div>
                <h3 className="font-bold text-lg mb-1">20% Off First Spa Treatment</h3>
                <p className="text-sm text-white/90">Valid until end of month</p>
              </div>
              <Sparkles className="w-8 h-8" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
