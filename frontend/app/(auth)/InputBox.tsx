
import type { InputHTMLAttributes } from "react";

type InputBoxProps = InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
};

export default function InputBox({
    id,
    label,
    type = "text",
    error,
    className = "",
    ...props
}: InputBoxProps) {
    return (
        <div className="w-full space-y-1.5">
            <label
                htmlFor={id}
                className="block text-sm font-medium text-foreground"
            >
                {label}
            </label>

            <input
                id={id}
                type={type}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
                className={`
          w-full rounded-lg border bg-card px-3 py-2.5
          text-sm text-card-foreground outline-none
          transition-colors
          placeholder:text-muted-foreground
          ${error
                        ? "border-destructive focus-visible:ring-2 focus-visible:ring-destructive/20"
                        : "border-input focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20"
                    }
          disabled:cursor-not-allowed disabled:opacity-50
          ${className}
        `}
                {...props}
            />

            {error && (
                <p
                    id={`${id}-error`}
                    role="alert"
                    className="text-sm text-destructive"
                >
                    {error}
                </p>
            )}
        </div>
    );
}
