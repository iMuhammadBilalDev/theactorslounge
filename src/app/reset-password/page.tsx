'use client'

import { useEffect, useState } from 'react';
import Sidebar from '../../ui/sidebar';
import { Input } from '@nextui-org/input';
import { Button } from '@nextui-org/button';
import { useResetPassword } from './useResetPassword'
import { FaChevronRight, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner'
import { CiCircleCheck } from 'react-icons/ci'
import { FaCircleXmark } from 'react-icons/fa6'
import { useRouter } from 'next/navigation'
import Link from 'next/link';

const Page = () => {
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [passwordError, setPasswordError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [passwordConfirmError, setPasswordConfirmError] = useState('');
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { setRefreshAuth, authLoading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        setRefreshAuth((e: any) => !e)
    }, [])

    // Validate password field
    const validatePassword = (value: string) => {
        if (!value) return 'Password is required';
        if (value.length < 8) return 'Password must be at least 8 characters long';
        return '';
    };

    // Validate confirm password field
    const validatePasswordConfirm = (value: string) => {
        if (!value) return 'Confirm Password is required';
        if (value !== password) return 'Passwords do not match';
        return '';
    };

    // Handle input changes and validate dynamically
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        if (name === "password") {
            setPassword(value);
            setPasswordError(validatePassword(value));

            // Ensure confirm password is revalidated when password changes
            if (passwordConfirm && value !== passwordConfirm) {
                setPasswordConfirmError("Passwords do not match");
            } else {
                setPasswordConfirmError("");
            }
        } else if (name === "passwordConfirm") {
            setPasswordConfirm(value);
            setPasswordConfirmError(value !== password ? "Passwords do not match" : "");
        }
    };


    // Check if the form is valid
    const isFormValid = !passwordError && !passwordConfirmError && password && passwordConfirm;

    const resetForm = () => {
        setPassword('');
        setPasswordConfirm('');
        setPasswordError('');
        setPasswordConfirmError('');
    }

    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Final validation check
        const finalPasswordError = validatePassword(password);
        const finalPasswordConfirmError = validatePasswordConfirm(passwordConfirm);

        if (finalPasswordError || finalPasswordConfirmError) {
            setPasswordError(finalPasswordError);
            setPasswordConfirmError(finalPasswordConfirmError);
            return;
        }

        setIsLoading(true);

        try {
            const data = await useResetPassword(password)
            // Reset form after successful submission
            resetForm()

            if (data?.user === null) {
                toast('Error resetting password!', {
                    icon: <FaCircleXmark size={24} color="red" />,
                })
            } else {
                toast('Password reset successfully!', {
                    icon: <CiCircleCheck size={24} color="green" />,
                })

                router.push('/dashboard')
            }

        } catch (error) {
            console.error('Error resetting password:', error);

            toast('Error resetting password!', {
                icon: <FaCircleXmark size={24} color="red" />,
            })
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen w-full flex-col gap-x-2 md:max-h-screen md:overflow-y-auto md:flex-row">
            <aside>
                <Sidebar title="Reset Password" subTitle="Securely reset your old password with a new one" />
            </aside>
            <section className="flex h-screen flex-col overflow-y-auto flex-1 items-center justify-center p-6 !px-4 lg:py-14">
                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5 items-center justify-center lg:w-2/5">
                    <Input
                        label="Password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Type your new password"
                        isRequired
                        labelPlacement="outside"
                        name="password"
                        value={password}
                        onChange={handleChange}
                        isInvalid={!!passwordError}
                        errorMessage={passwordError}
                        endContent={
                            <button
                                type="button"
                                onClick={e => setShowPassword(prev => !prev)}
                                className="focus:outline-none"
                            >
                                {showPassword ? (
                                    <FaEyeSlash className="text-default-400" />
                                ) : (
                                    <FaEye className="text-default-400" />
                                )}
                            </button>
                        }
                    />
                    <Input
                        label="Confirm Password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Type your confirm password"
                        isRequired
                        labelPlacement="outside"
                        name="passwordConfirm"
                        value={passwordConfirm}
                        onChange={handleChange}
                        isInvalid={!!passwordConfirmError}
                        errorMessage={passwordConfirmError}
                        endContent={
                            <button
                                type="button"
                                onClick={e => setShowConfirmPassword(prev => !prev)}
                                className="focus:outline-none"
                            >
                                {showConfirmPassword ? (
                                    <FaEyeSlash className="text-default-400" />
                                ) : (
                                    <FaEye className="text-default-400" />
                                )}
                            </button>
                        }
                    />
                    <div className="mx-auto flex w-full items-center justify-center lg:mx-0">
                        <Button
                            color="primary"
                            radius="sm"
                            variant="solid"
                            type="submit"
                            isLoading={isLoading}
                            isDisabled={isLoading || !isFormValid || authLoading}
                        >
                            Reset Password
                            <FaChevronRight size={12} />
                        </Button>
                    </div>
                </form>
                <div className="mt-16 md:hidden">
                    <p className="mb-0 text-xs text-foreground/50">
                        We work with reputable industry-leading partners to process payments
                        and secure your personal information. We do not share any of your
                        details with third-party sellers.{' '}
                        <Link href="/privacy" target="_blank" className="text-xs">
                            Learn more
                        </Link>
                        .
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Page;
