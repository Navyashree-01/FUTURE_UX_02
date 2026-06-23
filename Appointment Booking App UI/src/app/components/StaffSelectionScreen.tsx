import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowLeft, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface StaffSelectionScreenProps {
  onSelectStaff: (staff: string) => void;
  onBack: () => void;
  selectedService: string;
}

const staff = [
  {
    name: "Emily Rodriguez",
    role: "Master Stylist",
    rating: 4.9,
    reviews: 127,
    specialties: ["Hair Coloring", "Highlights", "Women's Haircut"],
    initials: "ER",
    available: true
  },
  {
    name: "Michael Chen",
    role: "Senior Stylist",
    rating: 4.8,
    reviews: 98,
    specialties: ["Men's Haircut", "Women's Haircut", "Styling"],
    initials: "MC",
    available: true
  },
  {
    name: "Sofia Martinez",
    role: "Beauty Specialist",
    rating: 5.0,
    reviews: 143,
    specialties: ["Facial Treatment", "Spa Package", "Wellness"],
    initials: "SM",
    available: true
  },
  {
    name: "David Thompson",
    role: "Stylist",
    rating: 4.7,
    reviews: 76,
    specialties: ["Men's Haircut", "Styling"],
    initials: "DT",
    available: false
  },
  {
    name: "Olivia Park",
    role: "Nail Specialist",
    rating: 4.9,
    reviews: 112,
    specialties: ["Manicure", "Pedicure", "Nail Art"],
    initials: "OP",
    available: true
  }
];

export default function StaffSelectionScreen({ onSelectStaff, onBack, selectedService }: StaffSelectionScreenProps) {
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
          <h1 className="text-2xl font-bold">Select Specialist</h1>
        </div>
        <p className="text-pink-100">For {selectedService}</p>
      </div>

      {/* Staff List */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="space-y-4">
          {staff.map((member) => (
            <Card 
              key={member.name}
              className={`border-0 shadow-md transition-all ${
                member.available 
                  ? "hover:shadow-lg cursor-pointer" 
                  : "opacity-60"
              }`}
              onClick={() => member.available && onSelectStaff(member.name)}
            >
              <CardContent className="p-4">
                <div className="flex gap-4">
                  {/* Avatar */}
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-500 text-white font-semibold">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h3 className="font-semibold text-gray-900">{member.name}</h3>
                        <p className="text-sm text-gray-600">{member.role}</p>
                      </div>
                      {!member.available && (
                        <Badge variant="secondary" className="bg-gray-200 text-gray-600">
                          Busy
                        </Badge>
                      )}
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mt-2 mb-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="font-semibold text-sm">{member.rating}</span>
                      <span className="text-gray-500 text-sm">({member.reviews} reviews)</span>
                    </div>

                    {/* Specialties */}
                    <div className="flex flex-wrap gap-1">
                      {member.specialties.slice(0, 2).map((specialty) => (
                        <Badge 
                          key={specialty}
                          variant="secondary"
                          className="bg-pink-50 text-pink-700 text-xs"
                        >
                          {specialty}
                        </Badge>
                      ))}
                      {member.specialties.length > 2 && (
                        <Badge 
                          variant="secondary"
                          className="bg-pink-50 text-pink-700 text-xs"
                        >
                          +{member.specialties.length - 2}
                        </Badge>
                      )}
                    </div>

                    {/* Select Button */}
                    {member.available && (
                      <Button 
                        size="sm" 
                        className="rounded-full mt-3 w-full"
                      >
                        Select
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
