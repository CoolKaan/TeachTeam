import { useState } from "react";
import { NavBar } from "@/components/NavBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

import { createUser } from "../services/api";

//const USERS_KEY = "dummy_users";

type User = {
  name: string;
  email: string;
  password: string;
  role: "lecture" | "tutor";
};

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"lecture" | "tutor">("lecture");
  const [message, setMessage] = useState("");

  const validateName = (name: string) => {
    // Require at least 2 characters and only letters/spaces
    return /^[A-Za-z\s]{2,}$/.test(name);
  };

  const validateEmail = (email: string) => {
    //Make sure the email ends with @gmail.com
    //doesn't quite catch everything, but should work for most cases

    return /\S+@\S+\.\S+/.test(email);
  };

  const validatePassword = (password: string) => {
    //Make sure the password has 8 chrs, 1 uppercase, 1 lowercase, and 1 digit

    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/.test(password);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateName(name)) {
      //console.log("Name must be at least 2 letters");
      setMessage("Name must be at least 2 letters.");
      return;
    }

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
    //const newUser: User = { email, password, role };
    //const existingUsers = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    //existingUsers.push(newUser);
    //localStorage.setItem(USERS_KEY, JSON.stringify(existingUsers));
    //console.log("New user saved");

    const newUser: Omit<User, "id"> = { name, email, password, role };

    try {
      //Send to backend instead of localStorage
      await createUser(newUser);

      setMessage("Account created successfully!");

      setTimeout(() => {
        window.location.href = "/Signin";
      }, 1500);
    } catch (err) {
      console.error("Signup failed:", err);
      setMessage("Failed to create account. Try again later.");
    }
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
            <label className="block mb-1 font-medium">Name</label>

            <input
              type="text"
              className="w-full px-4 py-2 border rounded-md"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
              onChange={(e) => setRole(e.target.value as "lecture" | "tutor")}
              className="w-full px-4 py-2 border rounded-md"
            >

              <option value="lecture">Lecturer</option>
              <option value="tutor">Tutor</option>
              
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
