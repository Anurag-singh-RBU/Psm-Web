import { Outlet } from 'react-router-dom';
import { SoftSpotlightBackground } from '@ui/Background';
import { AppLogo } from '@/components/ui/AppLogo';
import '@/styles/auth-form-motion.css';

export const AuthLayout = () => {
    return (
        <SoftSpotlightBackground className="flex min-h-dvh flex-col">
            <header className="hidden px-8 pt-7 sm:block">
                <AppLogo />
            </header>

            <main className="flex-center flex-1 px-5 py-20 mb-8 sm:mb-25 sm:p-0">
                <Outlet />
            </main>
        </SoftSpotlightBackground>
    );
};
