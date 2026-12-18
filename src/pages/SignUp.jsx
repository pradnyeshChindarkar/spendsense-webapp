import { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import Input from "../component/Input";
import { Link, useNavigate } from "react-router-dom";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPOINTS } from "../util/apiEndpoints";

export default function Signup() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!fullname.trim() || !email.trim() || !password.trim()) {
      setLoading(false);
      toast.error("Please fill in all fields");
      return;
    }

    const formData = {
      fullName: fullname,
      email: email,
      password: password,
    };


    try {
      const response = await axiosConfig.post(API_ENDPOINTS.REGISTER, formData);
      if (response.status === 201) {
        toast.success("Profile created successfully!");
        navigate("/login");
      }
    } catch (err) {
      setError(err.message);
      console.error(error);
      toast.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Create Account</h1>
          <p className="text-slate-500 mt-2">Sign up to get started</p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Fullname"
            name="fullName"
            placeholder="Enter your fullname"
            type={"text"}
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
          />
          <Input
            label="Email address"
            name="email"
            placeholder="Enter your email"
            type={"email"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            name="password"
            placeholder="Enter your password"
            type={"password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md shadow-blue-200"
          >
            {loading ? (
              <>
                <LoaderCircle />
                Signing up...
              </>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
