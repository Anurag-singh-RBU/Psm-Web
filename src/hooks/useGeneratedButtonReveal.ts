import { useLayoutEffect, useRef } from 'react';
import { generate } from '@/lib/ui-generation/ui-generation';

export function useGeneratedButtonReveal(enabled: boolean) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const hasRevealed = useRef(false);

    useLayoutEffect(() => {
        const button = buttonRef.current;
        if (!enabled || !button || hasRevealed.current) return;

        let cancelled = false;
        const animation = generate(button, {
            mode: 'skeleton',
            duration: 1600,
            maxParts: 12,
            keys: 1,
        });
        button.classList.remove('t-gen-pending');

        animation.finished.then(() => {
            if (!cancelled) hasRevealed.current = true;
        });

        return () => {
            cancelled = true;
            animation.cancel();
        };
    }, [enabled]);

    return buttonRef;
}
