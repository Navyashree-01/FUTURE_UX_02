import { useState } from "react";
import OnboardingScreen from "./components/OnboardingScreen";
import LoginScreen from "./components/LoginScreen";
import HomeScreen from "./components/HomeScreen";
import ServiceSelectionScreen from "./components/ServiceSelectionScreen";
import StaffSelectionScreen from "./components/StaffSelectionScreen";
import DateTimeSelectionScreen from "./components/DateTimeSelectionScreen";
import ConfirmationScreen from "./components/ConfirmationScreen";
import MyBookingsScreen from "./components/MyBookingsScreen";

type Screen = 
  | "onboarding" 
  | "login" 
  | "home" 
  | "services" 
  | "staff" 
  | "datetime" 
  | "confirmation"
  | "bookings";

export interface Booking {
  service: string;
  staff: string;
  date: string;
  time: string;
  price: number;
  duration: number;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("onboarding");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<Partial<Booking>>({});
  const [bookings, setBookings] = useState<Booking[]>([]);

  const handleOnboardingComplete = () => {
    setCurrentScreen("login");
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen("home");
  };

  const handleServiceSelect = (service: string, price: number, duration: number) => {
    setCurrentBooking({ ...currentBooking, service, price, duration });
    setCurrentScreen("staff");
  };

  const handleStaffSelect = (staff: string) => {
    setCurrentBooking({ ...currentBooking, staff });
    setCurrentScreen("datetime");
  };

  const handleDateTimeSelect = (date: string, time: string) => {
    setCurrentBooking({ ...currentBooking, date, time });
    setCurrentScreen("confirmation");
  };

  const handleConfirmBooking = () => {
    if (currentBooking.service && currentBooking.staff && currentBooking.date && currentBooking.time) {
      setBookings([...bookings, currentBooking as Booking]);
      setCurrentBooking({});
      setCurrentScreen("home");
    }
  };

  const handleBackToHome = () => {
    setCurrentScreen("home");
  };

  const handleViewBookings = () => {
    setCurrentScreen("bookings");
  };

  const handleNewBooking = () => {
    setCurrentBooking({});
    setCurrentScreen("services");
  };

  const handleCancelBooking = (index: number) => {
    setBookings(bookings.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden" style={{ height: "812px" }}>
        {currentScreen === "onboarding" && (
          <OnboardingScreen onComplete={handleOnboardingComplete} />
        )}
        {currentScreen === "login" && (
          <LoginScreen onLogin={handleLogin} />
        )}
        {currentScreen === "home" && (
          <HomeScreen 
            onBookNow={handleNewBooking}
            onViewBookings={handleViewBookings}
            upcomingBookings={bookings.slice(0, 2)}
          />
        )}
        {currentScreen === "services" && (
          <ServiceSelectionScreen 
            onSelectService={handleServiceSelect}
            onBack={handleBackToHome}
          />
        )}
        {currentScreen === "staff" && (
          <StaffSelectionScreen 
            onSelectStaff={handleStaffSelect}
            onBack={() => setCurrentScreen("services")}
            selectedService={currentBooking.service || ""}
          />
        )}
        {currentScreen === "datetime" && (
          <DateTimeSelectionScreen 
            onSelectDateTime={handleDateTimeSelect}
            onBack={() => setCurrentScreen("staff")}
            selectedStaff={currentBooking.staff || ""}
          />
        )}
        {currentScreen === "confirmation" && (
          <ConfirmationScreen 
            booking={currentBooking as Booking}
            onConfirm={handleConfirmBooking}
            onBack={() => setCurrentScreen("datetime")}
          />
        )}
        {currentScreen === "bookings" && (
          <MyBookingsScreen 
            bookings={bookings}
            onBack={handleBackToHome}
            onCancelBooking={handleCancelBooking}
          />
        )}
      </div>
    </div>
  );
}
