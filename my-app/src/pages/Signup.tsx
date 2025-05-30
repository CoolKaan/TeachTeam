import { useState } from "react";
import { NavBar } from "@/components/NavBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const USERS_KEY = "dummy_users";

type User = {
  email: string;
  password: string;
  role: "Lecturer" | "Tutor";
};

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"Lecturer" | "Tutor">("Lecturer");
  const [message, setMessage] = useState("");

  const validateEmail = (email: string) => {
    //Make sure the email ends with @gmail.com
    //doesn't quite catch everything, but should work for most cases

    return /\S+@\S+\.\S+/.test(email);
  };

  const validatePassword = (password: string) => {
    //Make sure the password has 8 chrs, 1 uppercase, 1 lowercase, and 1 digit

    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/.test(password);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    //Validate email and password
    //Display a warning or a message if something's wrong
    if (!validateEmail(email)) {
      //console.log("Invalid email format");
      setMessage("Invalid email format.");
      return;
    }

    if (!validatePassword(password)) {
      //console.log("Password requirements not met");
      setMessage("Password must be at least 8 characters and contain a mix of letters and numbers.");
      return;
    }

    //Save user data
    const newUser: User = { email, password, role };
    const existingUsers = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    existingUsers.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(existingUsers));
    //console.log("New user saved");

    setMessage("Account created successfully!");
    setTimeout(() => {
      window.location.href = "/Signin"; //Redirect to signin
    }, 1500);
  };

  return (
   <div className="flex flex-col min-h-screen">

    <Header/>
    <NavBar/>

    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-100">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl">

        <h1 className="text-3xl font-bold mb-6 text-center text-indigo-700">Sign Up</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Email</label>

            <input
              type="email"
              className="w-full px-4 py-2 border rounded-md"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>
          <div>
            <label className="block mb-1 font-medium">Password</label>

            <input
              type="password"
              className="w-full px-4 py-2 border rounded-md"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

          </div>
          <div>
            <label className="block mb-1 font-medium">Role</label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value as "Lecturer" | "Tutor")}
              className="w-full px-4 py-2 border rounded-md"
            >

              <option value="Lecturer">Lecturer</option>
              <option value="Tutor">Tutor</option>
              
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md"
          >
            Create Account
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <a href="/Signin" className="text-indigo-600 hover:underline">
            Sign In
          </a>
        </p>
        {message && (
          <p className="mt-4 text-center text-sm font-medium text-red-500">{message}</p>
        )}
      </div>
    </div>

    <Footer/>
    
    </div>
  );
}
