"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

type Screen = "welcome" | "register" | "login" | "settings"

export default function PopXApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome")
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: "no",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCreateAccount = () => {
    // Simulate account creation and go to settings
    setCurrentScreen("settings")
  }

  const handleLogin = () => {
    // Simulate login and go to settings
    setCurrentScreen("settings")
  }

  if (currentScreen === "welcome") {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-8">
          {/* Logo */}
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">1</span>
            </div>
          </div>

          {/* Content */}
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-gray-900">Welcome to PopX</h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => setCurrentScreen("register")}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-medium"
            >
              Create Account
            </Button>
            <Button
              onClick={() => setCurrentScreen("login")}
              variant="outline"
              className="w-full bg-purple-100 text-purple-600 border-purple-200 hover:bg-purple-200 py-3 rounded-lg font-medium"
            >
              Already Registered? Login
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (currentScreen === "register") {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="w-full max-w-sm mx-auto space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-gray-900">Create your</h1>
            <h1 className="text-2xl font-bold text-gray-900">PopX account</h1>
          </div>

          <div className="space-y-4">
            {/* Full Name */}
            <div className="space-y-2">
              <Label className="text-purple-600 text-sm font-medium">Full Name*</Label>
              <Input
                placeholder="Marry Doe"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                className="border-gray-200 focus:border-purple-600 focus:ring-purple-600"
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label className="text-purple-600 text-sm font-medium">Phone number*</Label>
              <Input
                placeholder="Marry Doe"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                className="border-gray-200 focus:border-purple-600 focus:ring-purple-600"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-2">
              <Label className="text-purple-600 text-sm font-medium">Email address*</Label>
              <Input
                placeholder="Marry Doe"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="border-gray-200 focus:border-purple-600 focus:ring-purple-600"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label className="text-purple-600 text-sm font-medium">Password*</Label>
              <Input
                type="password"
                placeholder="Marry Doe"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className="border-gray-200 focus:border-purple-600 focus:ring-purple-600"
              />
            </div>

            {/* Company Name */}
            <div className="space-y-2">
              <Label className="text-purple-600 text-sm font-medium">Company name</Label>
              <Input
                placeholder="Marry Doe"
                value={formData.companyName}
                onChange={(e) => handleInputChange("companyName", e.target.value)}
                className="border-gray-200 focus:border-purple-600 focus:ring-purple-600"
              />
            </div>

            {/* Agency Question */}
            <div className="space-y-3">
              <Label className="text-gray-700 text-sm font-medium">Are you an Agency?*</Label>
              <RadioGroup
                value={formData.isAgency}
                onValueChange={(value) => handleInputChange("isAgency", value)}
                className="flex gap-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="yes" className="border-purple-600 text-purple-600" />
                  <Label htmlFor="yes" className="text-gray-700">
                    Yes
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="no" className="border-gray-300 text-gray-300" />
                  <Label htmlFor="no" className="text-gray-700">
                    No
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <div className="pt-8">
            <Button
              onClick={handleCreateAccount}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-medium"
            >
              Create Account
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (currentScreen === "login") {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="w-full max-w-sm mx-auto space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-gray-900">Signin to your</h1>
            <h1 className="text-2xl font-bold text-gray-900">PopX account</h1>
            <p className="text-gray-500 text-sm mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>

          <div className="space-y-4">
            {/* Email Address */}
            <div className="space-y-2">
              <Label className="text-purple-600 text-sm font-medium">Email Address</Label>
              <Input
                placeholder="Enter email address"
                type="email"
                className="border-gray-200 focus:border-purple-600 focus:ring-purple-600"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label className="text-purple-600 text-sm font-medium">Password</Label>
              <Input
                placeholder="Enter password"
                type="password"
                className="border-gray-200 focus:border-purple-600 focus:ring-purple-600"
              />
            </div>
          </div>

          <div className="pt-4">
            <Button
              onClick={handleLogin}
              className="w-full bg-gray-400 hover:bg-gray-500 text-white py-3 rounded-lg font-medium"
            >
              Login
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (currentScreen === "settings") {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="w-full max-w-sm mx-auto space-y-6">
          <h1 className="text-xl font-semibold text-gray-900">Account Settings</h1>

          <div className="bg-white rounded-lg p-4 space-y-4">
            {/* Profile Section */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img src="/professional-woman-smiling.png" alt="Profile" className="w-15 h-15 rounded-full object-cover" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Marry Doe</h2>
                <p className="text-gray-600 text-sm">Marry@Gmail.Com</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">
              Lorem Ipsum Dolor Sit Amet. Consectetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore
              Et Dolore Magna Aliquyam Erat, Sed Diam
            </p>
          </div>

          {/* Back to Welcome Button */}
          <div className="pt-8">
            <Button
              onClick={() => setCurrentScreen("welcome")}
              variant="outline"
              className="w-full border-purple-600 text-purple-600 hover:bg-purple-50"
            >
              Back to Welcome
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return null
}
