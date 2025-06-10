import { useState } from "react";
import { NavBar } from "@/components/NavBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { loginUser } from "../services/api";

//const USERS_KEY = "dummy_users";

export default function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    //Validate email
    if (!validateEmail(email)) {
      //console.log("Invalid email format");
      setMessage("Invalid email format.");
      return;
    }

    try {
      // Backend login
      const user = await loginUser(email, password);
      setMessage("Login successful!");

      // Store user ID in localStorage
      localStorage.setItem('userId', user.id?.toString() || '');

      setTimeout(() => {
        if (user.role === "lecture") {
          window.location.href = "/LectureHome";
        } else if (user.role === "tutor") {
          window.location.href = "/TutorHome";
        }
      }, 1000);

    } catch (err: any) {
      if (err.response && err.response.status === 401) {
        setMessage("Incorrect email or password.");
      } else {
        console.error("Unexpected login error:", err);
        setMessage("Failed to login. Please try again later.");
      }
}

    //Retrieve users from localstorage
    //const storedUsers = localStorage.getItem(USERS_KEY);
    //if (!storedUsers) {
      //console.log("No users in localStorage?");
      //setMessage("No users found.");
      //return;
    //}

    //const users = JSON.parse(storedUsers);
    //const user = users.find(
      //(u: { email: string; password: string }) => u.email === email && u.password === password
    //);

    //Display a warning or a message if something's wrong
    //if (!user) {
      //console.log("Incorrect email or password");
      //setMessage("Incorrect email or password.");
      //return;
    //}

    //console.log("Login successful");
    //setMessage("Login successful!");

    //setTimeout(() => {
      //Take the user to either lecturer page or the tutor page depending on their account type
      //if (user.role === "Lecturer") {
        //window.location.href = "/LectureHome"; //Redirect to lecturer page
      //} else if (user.role === "Tutor") {
        //window.location.href = "/TutorHome"; //Redirect to tutor page
      //}
    //}, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen">

    <Header/>
    <NavBar/>

    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-100">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-indigo-700">Sign In</h1>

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

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md"
          >
            Log In
          </button>

        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <a href="/Signup" className="text-indigo-600 hover:underline">
            Sign up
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