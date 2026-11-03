import Image from "next/image";
import React from "react";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="w-full h-dvh p-0 md:px-12 md:py-8 lg:px-24">
      <div className="bg-card h-full rounded-none md:rounded-2xl flex flex-col md:flex-row p-0 md:p-5 gap-0 md:gap-6 shadow-sm border md:border-border">
        {/* Left Section */}
        <section className="relative hidden md:block md:basis-3/5 w-full h-full overflow-hidden rounded-xl">

          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-3">
            <Image
              src="/logo.svg"
              width={88}
              height={88}
              alt="Logo"
              className="drop-shadow-lg"
            />
          </div>

          <Image
            src="/loginBackground.png"
            fill
            alt="Login banner"
            priority
            sizes="(max-width: 768px) 0vw, 60vw"
            className="object-cover"
          />
        </section>

        {/* Right Section */}
        <section className="flex flex-1 md:basis-2/5 flex-col justify-center items-center px-6 py-12 md:px-8">
          <div className="md:hidden mb-8 flex flex-col items-center">
            <Image
              src="/logo.svg"
              width={64}
              height={64}
              alt="Logo"
              className="mb-2"
            />
          </div>
          <div className="w-full max-w-sm">
            <h1 className="text-center mb-10 font-bold text-2xl cursor-default">Sign in</h1>
            <LoginForm />
            <div className="mt-10 flex flex-col gap-2">
              <p> Don't have an account? </p>
              <button className=' border border-primary hover:bg-primary flex items-center justify-center w-full rounded-lg px-3 py-2.5 font-semibold text-md transition-all duration-300'>Register here</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}