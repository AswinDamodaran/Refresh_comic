"use client"
import React, { useState } from 'react'
import InputBox from '../InputBox';
import { useForm } from 'react-hook-form';
import { type LoginFormData, loginSchema } from '@/lib/validations/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '@/context/AuthContext';
import login from '@/api/login';
import { useRouter } from 'next/navigation';
import Link from 'next/link';



export default function LoginForm() {

    const router = useRouter()

    const [serverError, setServerError] = useState<string | null>(null)
    const { refreshUser } = useAuth()

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
        mode: "onTouched",
    })

    const onSubmit = async (data: LoginFormData) => {
        setServerError(null)
        try {
            const response = await login(data)
            await refreshUser()
            if (response.user.is_admin) {
                router.replace("/admin")
            } else {
                router.replace("/")
            }
        } catch (error: unknown) {
            setServerError(
                error instanceof Error
                    ? error.message
                    : "Failed to sign in. Please verify your credentials."
            );
        }

    }
    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
            {serverError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-lg">
                    {serverError}
                </div>
            )}
            <div className='flex flex-col gap-5'>
                <InputBox
                    id="email"
                    label="Email address"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    {...register("email")}
                    error={errors.email?.message}
                />

                <InputBox
                    id="password"
                    label="Password"
                    type="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    {...register("password")}
                    error={errors.password?.message}
                />
                
                    {/* <Link href={""} className='text-end text-xs hover:text-primary/90 px-1 py-0'>Forgot password?</Link> */}
                
            </div>
            <button type='submit' disabled={isSubmitting} className='bg-primary/90 hover:bg-primary flex items-center justify-center w-full rounded-lg px-3 py-2.5 font-semibold text-md transition-all duration-300' >
                {isSubmitting ? "Signing in ..." : "Sign in"}
            </button>
        </form>
    )
}
