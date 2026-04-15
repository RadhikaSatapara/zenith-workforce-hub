import React, { useState } from "react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import CheckBox from "../ui/CheckBox";
import {
  IconEye,
  IconEyeOff,
  IconLock,
  IconMail,
  IconUser,
  IconTriangle,
} from "@tabler/icons-react";
import Label from "../ui/Label";
import { socialIcons } from "../data/sidebarLinks";
import MediaControlCard from "../ui/Card";
import { Link } from "react-router-dom";

const Register = ({ goToLogin }) => {
  const [showPass, setShowPass] = useState(false);
  const [agree, setAgree] = useState(false);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#ebebeb] p-6">
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-stretch gap-10">
        {/* LEFT SIDE */}
        <div className="w-full md:w-[40%] flex flex-col justify-center py-6 px-2">
          {/* LOGO */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <IconTriangle size={18} className="text-white" />
            </div>
            <span className="text-md font-semibold text-gray-800 tracking-wide">
              EMS Portal
            </span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            Create Account
          </h1>

          <p className="text-sm text-gray-500 mb-5">
            Join EMS and manage everything in one place
          </p>

          {/* NAME */}
          <div className="mb-4">
            <Label>Full Name</Label>
            <div className="flex items-center border border-gray-300 bg-white rounded-xl px-3 py-2.5 focus-within:ring-2 focus-within:ring-black transition">
              <IconUser size={18} className="text-gray-400 mr-2" />
              <Input
                type="text"
                placeholder="John Doe"
                variant="standard"
                InputProps={{ disableUnderline: true }}
              />
            </div>
          </div>

          {/* EMAIL */}
          <div className="mb-4">
            <Label>Email Address</Label>
            <div className="flex items-center border border-gray-300 bg-white rounded-xl px-3 py-2.5 focus-within:ring-2 focus-within:ring-black transition">
              <IconMail size={18} className="text-gray-400 mr-2" />
              <Input
                type="email"
                placeholder="johndoe@gmail.com"
                variant="standard"
                InputProps={{ disableUnderline: true }}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <Label>Password</Label>
            <div className="flex items-center border border-gray-300 bg-white rounded-xl px-3 py-2.5 focus-within:ring-2 focus-within:ring-black transition">
              <IconLock size={20} className="text-gray-400 mr-2" />
              <Input
                type={showPass ? "text" : "password"}
                placeholder="Create password"
                variant="standard"
                InputProps={{ disableUnderline: true }}
              />
              <Button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="ml-2 eye-btn"
              >
                {showPass ? <IconEyeOff size={20} /> : <IconEye size={20} />}
              </Button>
            </div>
          </div>

          {/* TERMS */}
          <div className="flex items-center mb-3 text-xs text-gray-500">
            <Label
              className="flex items-center gap-2 cursor-pointer select-none"
              onClick={() => setAgree(!agree)}
            >
              <CheckBox checked={agree} /> I agree to Terms & Conditions
            </Label>
          </div>

          {/* BUTTON */}
          <div className="mt-4">
            <Button fullWidth>Create Account</Button>
          </div>

          {/* LINKS */}
          <div className="mt-3 text-xs text-gray-500 flex flex-col gap-1">
            <span>
              Already have an account?
              <Link
                to="/"
                className="text-black font-semibold hover:underline ml-1 cursor-pointer"
              >
                Sign in
              </Link>
            </span>
          </div>

          {/* SOCIAL */}
          <div className="flex gap-3 mt-6">
            {socialIcons.map(({ Icon, label }) => (
              <Button
                key={label}
                className="!min-w-0 w-11 h-11 rounded-full border border-gray-300 bg-white flex items-center justify-center hover:shadow-md active:scale-95 transition-all"
              >
                <Icon size={20} className="text-white-700" />
              </Button>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE SAME */}
        <div
          className="w-full md:w-[60%] relative bg-[#0c0c0c] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          style={{ minHeight: "720px" }}
        >
          <div className="relative flex items-center justify-center flex-1">
            {/* Glow */}
            <div
              className="absolute top-0 right-0 w-72 h-72"
              style={{
                background:
                  "radial-gradient(circle, rgba(70,90,60,0.3) 0%, transparent 70%)",
                transform: "translate(30%,-30%)",
              }}
            />

            {/* LOGO */}
            <div className="relative z-10 flex items-center justify-center">
              <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-gray-800 to-black flex items-center justify-center shadow-2xl">
                <span className="text-6xl font-bold text-white">EMS</span>
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="relative z-10 px-8 pb-20">
            <span className="text-[15px] font-semibold text-gray-500 uppercase">
              EMS Portal
            </span>

            <h2 className="text-[1.75rem] font-bold text-white mt-2 mb-2">
              Start Your Journey 🚀
            </h2>

            <p className="text-gray-400 text-sm max-w-sm">
              Create your account and explore powerful tools to manage
              employees, payroll, and operations efficiently.
            </p>

            <p className="text-gray-500 text-sm mt-2 mb-5">
              Join
              <span className="text-white font-medium"> 500+ teams </span>
              already using EMS
            </p>

            <MediaControlCard
              title="Build your team faster"
              description="Simplify hiring, onboarding, and workforce management in one place."
              users={[11, 12, 13, 14, 15].map(
                (i) => `https://i.pravatar.cc/40?img=${i}`,
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
