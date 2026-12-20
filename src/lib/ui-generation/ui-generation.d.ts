export type UIGenerationElement = HTMLElement | SVGElement;

export interface UIGenerationRun {
    finished: Promise<UIGenerationElement>;
    cancel: () => void;
    element: UIGenerationElement;
}

export interface UIGenerationOptions {
    mode?: 'skeleton' | 'skeleton-texts';
    variant?: 'ui' | 'generation';
    duration?: number;
    fadeAt?: number;
    fadeIn?: number;
    dotSize?: number;
    fieldStrength?: number;
    rain?: number;
    maxParts?: number;
    keys?: number;
}

export function generate(element: UIGenerationElement, options?: UIGenerationOptions): UIGenerationRun;
