import React, { useState } from "react";
import { Eye, EyeOff, User, Shield, Award } from "lucide-react";

const LoginPage = ({ setCurrentPage, userRole, setUserRole }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      if (userRole === "student") {
        setCurrentPage("dashboard");
      } else if (userRole === "admin") {
        setCurrentPage("admin-dashboard");
      } else {
        setCurrentPage("superadmin-dashboard");
      }
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="w-1/2 p-12 flex flex-col justify-center items-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-300 opacity-30 rounded-full blur-3xl -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 opacity-30 rounded-full blur-3xl translate-x-48 translate-y-48"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-300 opacity-20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

        <div className="relative z-10 max-w-lg">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur-2xl opacity-50"></div>
              <div className="relative w-96 h-96 bg-white rounded-3xl shadow-2xl border-8 border-white flex items-center justify-center p-12">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <path d="M 20 20 L 90 20 Q 90 90 20 90 Z" fill="#F59E0B" />
                  <path
                    d="M 110 20 L 180 20 L 180 90 Q 110 90 110 20 Z"
                    fill="#EF4444"
                  />
                  <path
                    d="M 20 110 Q 90 110 90 180 L 20 180 Z"
                    fill="#3B82F6"
                  />
                  <path
                    d="M 110 110 Q 110 180 180 180 L 180 110 Z"
                    fill="#10B981"
                  />
                  <circle cx="100" cy="100" r="45" fill="white" />
                  <path
                    d="M 100 55 Q 145 55 145 100 Q 145 145 100 145 Q 55 145 55 100 Q 55 55 100 55 M 100 70 Q 70 70 70 100 Q 70 130 100 130 Q 130 130 130 100 Q 130 70 100 70"
                    fill="white"
                  />
                  <rect x="95" y="55" width="10" height="90" fill="white" />
                  <rect x="55" y="95" width="90" height="10" fill="white" />
                </svg>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
              Self-directed learning course
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Empower your education journey. Set your own pace, determine your
              learning objectives, and take control of your future. Our platform
              supports diverse learning styles and encourages lifelong learning
              habits.
            </p>
          </div>
        </div>
      </div>

      <div className="w-1/2 flex items-center justify-center p-8 bg-white shadow-2xl">
        <div className="max-w-md w-full">
          <div className="mb-8 text-center">
            <div className="inline-block mb-6 bg-gradient-to-r from-purple-100 to-blue-100 p-4 rounded-2xl">
              <h1 className="text-4xl font-bold">
                <span className="text-teal-600">C</span>
                <span className="text-orange-500">R</span>
                <span className="text-purple-600">U</span>
                <span className="text-blue-600">D</span>
              </h1>
              <p className="text-xs text-gray-600 tracking-widest mt-1">
                ACADEMY
              </p>
            </div>
          </div>

          <div className="text-right mb-6">
            <a
              href="#"
              className="text-gray-600 hover:text-purple-600 text-sm font-medium transition-colors"
            >
              Back to Home
            </a>
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome Back!
          </h2>
          <p className="text-gray-600 mb-8">
            Please sign in to continue your learning journey
          </p>

          <div className="flex gap-3 mb-8">
            <button
              onClick={() => setUserRole("student")}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all transform hover:scale-105 ${
                userRole === "student"
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-200"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <User className="inline-block mr-1" size={18} />
              Student
            </button>
            <button
              onClick={() => setUserRole("admin")}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all transform hover:scale-105 ${
                userRole === "admin"
                  ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-200"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Shield className="inline-block mr-1" size={18} />
              Admin
            </button>
            <button
              onClick={() => setUserRole("superadmin")}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all transform hover:scale-105 ${
                userRole === "superadmin"
                  ? "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-200"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Award className="inline-block mr-1" size={18} />
              Super Admin
            </button>
          </div>

          <div>
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2 text-sm">
                Email Address / Phone Number
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email or phone number"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2 text-sm">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  onKeyPress={(e) => e.key === "Enter" && handleLogin()}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="mr-2 w-4 h-4 text-orange-500 rounded focus:ring-orange-500"
                />
                <span className="text-gray-600 text-sm">Remember me</span>
              </label>
              <a
                href="#"
                className="text-purple-600 text-sm font-semibold hover:underline"
              >
                Forgot Password?
              </a>
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-orange-400 to-orange-500 text-white py-3 rounded-xl font-semibold hover:from-orange-500 hover:to-orange-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              {userRole === "student"
                ? "Sign In as Student"
                : userRole === "admin"
                ? "Sign In as Admin"
                : "Sign In as Super Admin"}
            </button>
          </div>

          <p className="text-center mt-8 text-gray-600">
            New to CRUD Academy?{" "}
            <a
              href="#"
              className="text-orange-500 font-semibold hover:underline"
            >
              Create an Account
            </a>
          </p>

          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-xs text-gray-500">
              By signing in, you agree to our Terms of Service and Privacy
              Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
