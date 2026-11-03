
import { useEffect, useRef, type RefObject } from "react";

export default function useClickOutside<T extends HTMLElement>(
    ref: RefObject<T | null>,
    onOutsideClick: () => void,
    enabled = true
) {
    const callbackRef = useRef(onOutsideClick);

    useEffect(() => {
        callbackRef.current = onOutsideClick;
    }, [onOutsideClick]);

    useEffect(() => {
        if (!enabled) return;

        const handlePointerDown = (event: PointerEvent) => {
            const element = ref.current;

            if (
                element &&
                event.target instanceof Node &&
                !element.contains(event.target)
            ) {
                callbackRef.current();
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                callbackRef.current();
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [ref, enabled]);
}
