import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowLeft, Clock, DollarSign } from "lucide-react";

interface ServiceSelectionScreenProps {
  onSelectService: (service: string, price: number, duration: number) => void;
  onBack: () => void;
}

const services = [
  {
    category: "Hair Services",
    items: [
      { 
        name: "Women's Haircut", 
        price: 45, 
        duration: 45, 
        description: "Wash, cut, and blow-dry",
        popular: true 
      },
      { 
        name: "Men's Haircut", 
        price: 30, 
        duration: 30, 
        description: "Classic cut and styling" 
      },
      { 
        name: "Hair Coloring", 
        price: 85, 
        duration: 120, 
        description: "Full color treatment with gloss" 
      },
      { 
        name: "Highlights", 
        price: 120, 
        duration: 150, 
        description: "Partial or full highlights" 
      }
    ]
  },
  {
    category: "Beauty & Wellness",
    items: [
      { 
        name: "Facial Treatment", 
        price: 75, 
        duration: 60, 
        description: "Deep cleansing and hydration",
        popular: true 
      },
      { 
        name: "Manicure", 
        price: 35, 
        duration: 45, 
        description: "Classic manicure with polish" 
      },
      { 
        name: "Pedicure", 
        price: 45, 
        duration: 60, 
        description: "Relaxing foot spa treatment" 
      },
      { 
        name: "Spa Package", 
        price: 150, 
        duration: 120, 
        description: "Massage, facial, and aromatherapy" 
      }
    ]
  }
];

export default function ServiceSelectionScreen({ onSelectService, onBack }: ServiceSelectionScreenProps) {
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
          <h1 className="text-2xl font-bold">Select Service</h1>
        </div>
        <p className="text-pink-100">Choose from our premium services</p>
      </div>

      {/* Services List */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {services.map((category) => (
          <div key={category.category} className="mb-6">
            <h2 className="font-semibold text-gray-900 mb-3">{category.category}</h2>
            <div className="space-y-3">
              {category.items.map((service) => (
                <Card 
                  key={service.name}
                  className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => onSelectService(service.name, service.price, service.duration)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-gray-900">{service.name}</h3>
                          {service.popular && (
                            <Badge className="bg-pink-500 text-white text-xs">Popular</Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{service.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {service.duration} min
                        </div>
                        <div className="flex items-center gap-1 font-semibold text-pink-600">
                          <DollarSign className="w-4 h-4" />
                          {service.price}
                        </div>
                      </div>
                      <Button size="sm" className="rounded-full">
                        Select
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
