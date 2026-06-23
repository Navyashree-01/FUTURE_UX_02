import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Sparkles } from "lucide-react";

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <div className="flex flex-col items-center pt-16 pb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-3xl flex items-center justify-center mb-4 shadow-lg">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Luxe Salon</h1>
        <p className="text-gray-600 mt-2">Your beauty destination</p>
      </div>

      {/* Form */}
      <div className="flex-1 bg-white rounded-t-[2rem] p-8">
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 pb-3 text-lg font-semibold border-b-2 transition-colors ${
              isLogin 
                ? "text-pink-500 border-pink-500" 
                : "text-gray-400 border-transparent"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 pb-3 text-lg font-semibold border-b-2 transition-colors ${
              !isLogin 
                ? "text-pink-500 border-pink-500" 
                : "text-gray-400 border-transparent"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <Label htmlFor="name" className="text-base">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 h-12 rounded-xl"
              />
            </div>
          )}
          
          <div>
            <Label htmlFor="email" className="text-base">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 h-12 rounded-xl"
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-base">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 h-12 rounded-xl"
            />
          </div>

          {isLogin && (
            <div className="text-right">
              <button type="button" className="text-pink-500 text-sm">
                Forgot Password?
              </button>
            </div>
          )}

          <Button 
            type="submit"
            className="w-full h-14 text-lg rounded-full mt-8"
          >
            {isLogin ? "Login" : "Sign Up"}
          </Button>

          <div className="text-center text-sm text-gray-500 mt-6">
            Or continue with
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button 
              type="button"
              variant="outline" 
              className="h-12 rounded-xl"
            >
              Google
            </Button>
            <Button 
              type="button"
              variant="outline" 
              className="h-12 rounded-xl"
            >
              Facebook
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
