import { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, Waves, Shield, CheckCircle } from "lucide-react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { PageType } from "../App";

interface LoginFormProps {
  onNavigate: (page: PageType) => void;
}

export function LoginForm({ onNavigate }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
  });
  const [passwordValidation, setPasswordValidation] = useState({
    isValid: false,
    message: ""
  });

  const validateLoginPassword = (password: string) => {
    const hasMinLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    
    const isValid = hasMinLength && hasUppercase && hasLowercase && hasNumber && hasSpecialChar;
    
    let message = "";
    if (password && !isValid) {
      message = "Password must meet security requirements";
    }
    
    setPasswordValidation({ isValid: isValid || !password, message });
    return isValid || !password;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Validate password for login
    if (field === "password") {
      validateLoginPassword(value);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", formData);
    
    // Simulate successful login and navigate based on role
    if (formData.role === "admin") {
      onNavigate("admin-dashboard");
    } else if (formData.role === "ngo") {
      onNavigate("ngo-dashboard");
    } else if (formData.role === "buyer") {
      onNavigate("buyer-dashboard");
    } else if (formData.role === "verifier") {
      onNavigate("verifier-dashboard");
    } else {
      console.log("Login successful for", formData.role);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md"
    >
      <Card className="p-10 shadow-2xl border-0 bg-white/98 backdrop-blur-sm hover:shadow-3xl transition-smooth max-w-md w-full card-rounded">
        {/* Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center mb-4"
          >
            <button
              onClick={() => onNavigate("landing")}
              className="flex items-center group hover-scale transition-smooth"
            >
              <div className="flex items-center justify-center w-10 h-10 bg-brand-gradient rounded-lg mr-3 group-hover:shadow-lg transition-shadow">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-gray-800 group-hover:text-blue-600 transition-colors font-header">Blue Carbon MRV Portal</h1>
              </div>
            </button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center space-x-6 text-sm text-gray-500 mb-6"
          >
            <div className="flex items-center space-x-1">
              <Shield className="w-4 h-4" />
              <span>Secure</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>Transparent</span>
            </div>
            <div className="flex items-center space-x-1">
              <CheckCircle className="w-4 h-4" />
              <span>Verified</span>
            </div>
          </motion.div>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Label htmlFor="email" className="text-gray-700">Email / Username</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-blue-400 focus:ring-blue-400/20 transition-smooth hover:bg-gray-100 shadow-inner"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-gray-700">Password</Label>
              <button
                type="button"
                className="text-sm text-blue-600 hover:text-blue-800 hover:underline transition-colors"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative mt-2">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className="h-10 bg-gray-50 border-gray-200 focus:border-blue-400 focus:ring-blue-400/20 transition-smooth hover:bg-gray-100 shadow-inner pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {passwordValidation.message && (
              <p className="mt-1 text-xs text-red-600">{passwordValidation.message}</p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Label htmlFor="role" className="text-gray-700">Role</Label>
            <Select onValueChange={(value) => handleInputChange("role", value)}>
              <SelectTrigger className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-blue-400 focus:ring-blue-400/20 transition-smooth hover:bg-gray-100 shadow-inner">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin" className="focus:bg-gradient-to-r focus:from-blue-50 focus:to-green-50">
                  Admin
                </SelectItem>
                <SelectItem value="ngo" className="focus:bg-gradient-to-r focus:from-blue-50 focus:to-green-50">
                  NGO
                </SelectItem>
                <SelectItem value="buyer" className="focus:bg-gradient-to-r focus:from-blue-50 focus:to-green-50">
                  Buyer
                </SelectItem>
                <SelectItem value="verifier" className="focus:bg-gradient-to-r focus:from-blue-50 focus:to-green-50">
                  Verifier
                </SelectItem>
              </SelectContent>
            </Select>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            <Button
              type="submit"
              className="w-full h-11 bg-brand-gradient hover:bg-brand-gradient-hover text-white rounded-xl shadow-lg hover:shadow-2xl transition-smooth transform hover:scale-[1.02] hover:glow"
            >
              Login
            </Button>
            
            <div className="space-y-3">
              <div className="text-center">
                <span className="text-gray-600">Don't have an account? </span>
                <button
                  type="button"
                  onClick={() => onNavigate("register")}
                  className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                >
                  Register Now
                </button>
              </div>
              
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => onNavigate("landing")}
                  className="text-gray-500 hover:text-gray-700 hover:underline transition-colors text-sm"
                >
                  ← Back to Home
                </button>
              </div>
            </div>
          </motion.div>
        </form>
      </Card>
    </motion.div>
  );
}