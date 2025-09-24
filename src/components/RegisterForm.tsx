import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, Waves, Upload, Building2, FileText, Shield, CheckCircle } from "lucide-react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { PageType } from "../App";

interface RegisterFormProps {
  onNavigate: (page: PageType) => void;
}

type UserRole = "admin" | "ngo" | "buyer" | "";

export function RegisterForm({ onNavigate }: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordValidation, setPasswordValidation] = useState({
    minLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecialChar: false,
  });
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "" as UserRole,
    // Admin specific
    adminCode: "",
    department: "",
    employeeId: "",
    // NGO specific
    organizationName: "",
    registrationId: "",
    location: "",
    certificate: null as File | null,
    // Buyer specific
    companyName: "",
    category: "",
  });

  const validatePassword = (password: string) => {
    const validation = {
      minLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /\d/.test(password),
      hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
    };
    setPasswordValidation(validation);
    return validation;
  };

  const handleInputChange = (field: string, value: string | File | null) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Validate password in real-time
    if (field === "password" && typeof value === "string") {
      validatePassword(value);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Register attempt:", formData);
    // Registration logic would go here
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    handleInputChange("certificate", file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-lg"
    >
      <Card className="p-10 shadow-2xl border-0 bg-white/98 backdrop-blur-sm hover:shadow-3xl transition-all duration-300">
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
              className="flex items-center group hover:scale-105 transition-transform duration-200"
            >
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg mr-3 group-hover:shadow-lg transition-shadow">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl text-gray-800 group-hover:text-green-600 transition-colors">Create Account</h1>
              </div>
            </button>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-600 mb-6"
          >
            Join the Blue Carbon MRV Portal and help protect our oceans
          </motion.p>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-5">
          {/* Common Fields */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Label htmlFor="fullName" className="text-gray-700">Full Name</Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => handleInputChange("fullName", e.target.value)}
              className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Label htmlFor="email" className="text-gray-700">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Label htmlFor="password" className="text-gray-700">Password</Label>
            <div className="relative mt-2">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className="h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            
            {/* Password Requirements */}
            {formData.password && (
              <div className="mt-3 p-3 bg-gray-50 rounded-lg space-y-2">
                <p className="text-sm text-gray-600 mb-2">Password Requirements:</p>
                <div className="grid grid-cols-1 gap-1 text-xs">
                  <div className={`flex items-center space-x-2 ${passwordValidation.minLength ? 'text-green-600' : 'text-gray-500'}`}>
                    <CheckCircle className={`w-3 h-3 ${passwordValidation.minLength ? 'text-green-600' : 'text-gray-400'}`} />
                    <span>At least 8 characters</span>
                  </div>
                  <div className={`flex items-center space-x-2 ${passwordValidation.hasUppercase ? 'text-green-600' : 'text-gray-500'}`}>
                    <CheckCircle className={`w-3 h-3 ${passwordValidation.hasUppercase ? 'text-green-600' : 'text-gray-400'}`} />
                    <span>One uppercase letter</span>
                  </div>
                  <div className={`flex items-center space-x-2 ${passwordValidation.hasLowercase ? 'text-green-600' : 'text-gray-500'}`}>
                    <CheckCircle className={`w-3 h-3 ${passwordValidation.hasLowercase ? 'text-green-600' : 'text-gray-400'}`} />
                    <span>One lowercase letter</span>
                  </div>
                  <div className={`flex items-center space-x-2 ${passwordValidation.hasNumber ? 'text-green-600' : 'text-gray-500'}`}>
                    <CheckCircle className={`w-3 h-3 ${passwordValidation.hasNumber ? 'text-green-600' : 'text-gray-400'}`} />
                    <span>One number</span>
                  </div>
                  <div className={`flex items-center space-x-2 ${passwordValidation.hasSpecialChar ? 'text-green-600' : 'text-gray-500'}`}>
                    <CheckCircle className={`w-3 h-3 ${passwordValidation.hasSpecialChar ? 'text-green-600' : 'text-gray-400'}`} />
                    <span>One special character</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Label htmlFor="confirmPassword" className="text-gray-700">Confirm Password</Label>
            <div className="relative mt-2">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                className="h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner pr-12"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Label htmlFor="role" className="text-gray-700">Role</Label>
            <Select onValueChange={(value: UserRole) => handleInputChange("role", value)}>
              <SelectTrigger className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin" className="focus:bg-gradient-to-r focus:from-green-50 focus:to-blue-50">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>Admin</span>
                  </div>
                </SelectItem>
                <SelectItem value="ngo" className="focus:bg-gradient-to-r focus:from-green-50 focus:to-blue-50">
                  <div className="flex items-center space-x-2">
                    <Building2 className="w-4 h-4" />
                    <span>NGO</span>
                  </div>
                </SelectItem>
                <SelectItem value="buyer" className="focus:bg-gradient-to-r focus:from-green-50 focus:to-blue-50">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4" />
                    <span>Buyer</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </motion.div>

          {/* Role-specific Fields */}
          <AnimatePresence>
            {formData.role === "admin" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <div>
                  <Label htmlFor="adminCode" className="text-gray-700">Admin Access Code</Label>
                  <Input
                    id="adminCode"
                    type="text"
                    placeholder="Enter admin access code"
                    value={formData.adminCode}
                    onChange={(e) => handleInputChange("adminCode", e.target.value)}
                    className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner"
                  />
                  <p className="text-xs text-gray-500 mt-1">Contact IT department for access code</p>
                </div>

                <div>
                  <Label htmlFor="employeeId" className="text-gray-700">Employee ID</Label>
                  <Input
                    id="employeeId"
                    type="text"
                    placeholder="Enter employee ID"
                    value={formData.employeeId}
                    onChange={(e) => handleInputChange("employeeId", e.target.value)}
                    className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner"
                  />
                </div>

                <div>
                  <Label htmlFor="department" className="text-gray-700">Department</Label>
                  <Select onValueChange={(value) => handleInputChange("department", value)}>
                    <SelectTrigger className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="operations">Operations</SelectItem>
                      <SelectItem value="research">Research & Development</SelectItem>
                      <SelectItem value="compliance">Compliance & Verification</SelectItem>
                      <SelectItem value="partnerships">Partnerships</SelectItem>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </motion.div>
            )}

            {formData.role === "ngo" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <div>
                  <Label htmlFor="organizationName" className="text-gray-700">Organization Name</Label>
                  <Input
                    id="organizationName"
                    type="text"
                    placeholder="Enter organization name"
                    value={formData.organizationName}
                    onChange={(e) => handleInputChange("organizationName", e.target.value)}
                    className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner"
                  />
                </div>

                <div>
                  <Label htmlFor="registrationId" className="text-gray-700">Registration ID</Label>
                  <Input
                    id="registrationId"
                    type="text"
                    placeholder="Enter registration ID"
                    value={formData.registrationId}
                    onChange={(e) => handleInputChange("registrationId", e.target.value)}
                    className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner"
                  />
                </div>

                <div>
                  <Label htmlFor="location" className="text-gray-700">Location</Label>
                  <Select onValueChange={(value) => handleInputChange("location", value)}>
                    <SelectTrigger className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="north-america">North America</SelectItem>
                      <SelectItem value="south-america">South America</SelectItem>
                      <SelectItem value="europe">Europe</SelectItem>
                      <SelectItem value="asia">Asia</SelectItem>
                      <SelectItem value="africa">Africa</SelectItem>
                      <SelectItem value="oceania">Oceania</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="certificate" className="text-gray-700">Certificate Upload</Label>
                  <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 mb-2">
                      {formData.certificate ? formData.certificate.name : "Drag and drop or click to upload"}
                    </p>
                    <input
                      type="file"
                      id="certificate"
                      accept=".pdf,.doc,.docx,.jpg,.png"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <label
                      htmlFor="certificate"
                      className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors"
                    >
                      Choose File
                    </label>
                  </div>
                </div>
              </motion.div>
            )}

            {formData.role === "buyer" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <div>
                  <Label htmlFor="companyName" className="text-gray-700">Company Name</Label>
                  <Input
                    id="companyName"
                    type="text"
                    placeholder="Enter company name"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange("companyName", e.target.value)}
                    className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner"
                  />
                </div>

                <div>
                  <Label htmlFor="category" className="text-gray-700">Category</Label>
                  <Select onValueChange={(value) => handleInputChange("category", value)}>
                    <SelectTrigger className="mt-2 h-10 bg-gray-50 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 hover:bg-gray-100 shadow-inner">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="offsets">Carbon Offsets</SelectItem>
                      <SelectItem value="credits">Carbon Credits</SelectItem>
                      <SelectItem value="trading">Carbon Trading</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="space-y-4 pt-4"
          >
            <Button
              type="submit"
              className="w-full h-11 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]"
            >
              Create Account
            </Button>
            
            <div className="space-y-3">
              <div className="text-center">
                <span className="text-gray-600">Already have an account? </span>
                <button
                  type="button"
                  onClick={() => onNavigate("login")}
                  className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                >
                  Login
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