import { Form } from '@ui/Form/Form';
import { FormInput } from '@ui/Form/FormInput';
import { Icon } from '@ui/Icon';
import { Separator } from '@ui/Seperator';
import { ROUTE_PATHS } from '@/router/route.constants';
import { Button } from '@ui/Button';
import { useForm } from 'react-hook-form';
import { TextLink } from '@ui/TextLink';
import type { LoginFormValues } from './LoginForm.types';

export const LoginForm = () => {
    const reactform = useForm<LoginFormValues>({
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onTouched',
        reValidateMode: 'onChange',
    });

    const onSubmit = (values: LoginFormValues) => {
        // Connect the authentication service here.
        console.info('Login submitted for:', values.email);
    };

    const isSubmitting = reactform.formState.isSubmitting;

    return (
        <section aria-label="Sign in" className="auth-form-motion w-full max-w-110">
            <header className="mb-5 relative">
                <div className="mb-4">
                    <Icon name="shards" className="h-16 w-24 absolute sm:-top-10 sm:left-25 -top-11 left-20" aria-hidden="true" />
                </div>

                <h1 className="font-mono font-bold text-[28px] leading-7 text-foreground sm:text-[32px] sm:leading-10 uppercase">
                    Sign in
                </h1>

                <p className="mt-2 leading-7 text-muted-foreground font-medium">
                    New to XPire ?{' '}
                    <TextLink to={ROUTE_PATHS.SIGNUP} className="t-focus-ring" aria-label="Navigate to signup page">
                        Join now
                    </TextLink>
                </p>
            </header>

            <div className="space-y-3">
                <Button variant="outline" startAdornment={<Icon name="google" />} className="t-focus-ring w-full tracking-wide" aria-label="Continue with Google">
                    <span>Continue with Goo<span className="font-mono">g</span>le</span>
                </Button>

                <p className="text-muted-foreground/90 text-sm">
                    By continuin<span className="font-mono">g</span> , you a<span className="font-mono">g</span>ree to XPire's{' '}
                    <TextLink to="#" className="t-focus-ring" aria-label="View privacy policy">
                        Privacy Policy
                    </TextLink>
                    {' '}and{' '}
                    <TextLink to="#" className="t-focus-ring" aria-label="View cookie use policy">
                        Cookie Use
                    </TextLink>
                    .
                </p>
            </div>

            <Separator label="OR" className='text-base text-muted-foreground my-4 sm:my-7' aria-hidden="true" />

            <Form {...reactform}>
                <form noValidate onSubmit={reactform.handleSubmit(onSubmit)} className="flex flex-col">
                    <FormInput
                        reactform={reactform}
                        name="email"
                        type="email"
                        label="Email"
                        placeholder=" "
                        className="t-focus-ring focus-visible:ring-0"
                        autoComplete="email"
                        spellCheck={false}
                        required
                        animateError
                        disabled={reactform.formState.isSubmitting}
                        aria-label='Enter your email'
                    />

                    <FormInput
                        reactform={reactform}
                        name="password"
                        type="password"
                        label="Password"
                        placeholder=" "
                        className="t-focus-ring focus-visible:ring-0"
                        autoComplete="current-password"
                        required
                        animateError
                        disabled={reactform.formState.isSubmitting}
                        aria-label='Enter your password'
                    />

                    <div className="-mt-4 flex justify-end">
                        <TextLink to={ROUTE_PATHS.FORGOT_PASSWORD} className="t-focus-ring text-sm ml-0.5" aria-label="Navigate to forgot password page">
                            For<span className="font-mono text-sm">g</span>ot password ?
                        </TextLink>
                    </div>

                    <div className="cta-group relative">
                        <Button
                            type="submit"
                            className="t-focus-ring mt-8 w-full font-mono font-semibold"
                            isLoading={isSubmitting}
                            disabled={isSubmitting || !reactform.formState.isValid}>
                            {isSubmitting ? null : "Continue"}
                        </Button>
                    </div>
                </form>
            </Form>
        </section >
    );
};
