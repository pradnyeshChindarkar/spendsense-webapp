import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../component/Input";
import toast from "react-hot-toast";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import { LoaderCircle } from "lucide-react";
import AppContext from "../context/AppContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const {setUser} = useContext(AppContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!email.trim() || !password.trim()) {
      setLoading(false);
      toast.error("Please fill in all fields");
      return;
    }

    const loginData = {
      email: email,
      password: password,
    };


    try {
      const response = await axiosConfig.post(API_ENDPOINTS.LOGIN, {
        email,
        password,
      });
      const { token, user } = response.data;
      if (response.status === 200) {
        toast.success("Login Success!");
        sessionStorage.setItem("token", token);
        setUser(user);
        navigate("/");
      }
    } catch (err) {
      console.error(err.response);

      let errorMessage;

      if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else {
        errorMessage = err.message || "Something went wrong";
      }
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Sign In</h1>
          <p className="text-slate-500 mt-2">Sign in to get started</p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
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

          {error && !loading && (
            <span className="text-red-500">
              <div
                class="bg-red-50 border border-red-200 text-red-800 rounded-lg p-3 mb-4"
                role="alert"
              >
                <p class="text-sm ">{error}</p>
              </div>
            </span>
          )}
          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full text-white font-semibold py-3 rounded-lg 
                transition duration-200 shadow-md enabled:shadow-blue-200 disabled:cursor-not-allowed disabled:bg-gray-400 enabled:cursor-pointer enabled:bg-blue-600 enabled:hover:bg-blue-700"
          >
            {loading ? (
              <>
                <LoaderCircle className="inline mr-2 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
