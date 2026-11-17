import Image from "next/image";
import Link from "next/link";
import RegisterForm from "./RegisterForm";

export default function RegisterPage() {
  return (
    <div className="h-dvh w-full p-0 md:px-12 md:py-8 lg:px-24">
      <div className="flex h-full flex-col gap-0 border bg-card p-0 shadow-sm md:flex-row md:gap-6 md:rounded-2xl md:border-border md:p-5">
        <section className="relative hidden h-full w-full overflow-hidden rounded-xl md:block md:basis-3/5">
          <div className="absolute left-1/2 top-1/3 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3">
            <Image src="/logo.svg" width={88} height={88} alt="Comic reader logo" className="drop-shadow-lg" />
          </div>
          <Image
            src="/loginBackground.png"
            fill
            alt="Illustrated comic artwork"
            priority
            sizes="(max-width: 768px) 0vw, 60vw"
            className="object-cover"
          />
        </section>

        <section className="flex flex-1 flex-col items-center justify-center px-6 py-12 md:basis-2/5 md:px-8">
          <div className="w-full max-w-sm">
            <h1 className="mb-3 cursor-default text-center text-2xl font-bold">Create your account</h1>
            <p className="mb-8 text-center text-sm text-muted-foreground">
              Join the community and keep reading your favorite comics.
            </p>
            <RegisterForm />
            <div className="mt-8 flex flex-col gap-2">
              <p className="text-sm text-muted-foreground">Already have an account?</p>
              <Link
                href="/login"
                className="flex w-full items-center justify-center rounded-lg border border-primary px-3 py-2.5 text-md font-semibold transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
