import { Form, Head } from '@inertiajs/react';

import Button from '@/components/Button';
import Logo from '@/components/Logo';
import TextField from '@/components/TextField';

export default function Login() {
    return (
        <>
            <Head title="Log in" />

            <div className="grid min-h-screen bg-ground text-ink md:grid-cols-2">
                <div className="flex flex-col justify-between gap-12 bg-primary px-6 py-8 text-white md:p-10">
                    <Logo />
                    <h1 className="text-3xl font-extrabold text-balance md:text-4xl">
                        Learn it once. Know it at the counter.
                    </h1>
                </div>

                <main className="grid place-items-center px-6 py-10">
                    <Form
                        action="/login"
                        method="post"
                        resetOnError={['password']}
                        className="grid w-full max-w-md gap-4"
                    >
                        {({ errors, processing }) => (
                            <>
                                <h2 className="text-2xl font-extrabold">Log in</h2>
                                <TextField
                                    label="Email"
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    required
                                    autoFocus
                                    error={errors.email}
                                />
                                <TextField
                                    label="Password"
                                    type="password"
                                    name="password"
                                    autoComplete="current-password"
                                    required
                                    error={errors.password}
                                />
                                <Button type="submit" disabled={processing}>
                                    Log in
                                </Button>
                            </>
                        )}
                    </Form>
                </main>
            </div>
        </>
    );
}
