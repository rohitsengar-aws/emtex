import type { ReactNode } from "react";

type Props = {
  src?: string;
  alt?: string;
  children?: ReactNode;
  className?: string;
  rounded?: string;
  loading?: "eager" | "lazy";
  blend?: boolean;
};

export function UniformProductImage({
  src,
  alt = "",
  children,
  className = "",
  rounded = "rounded-lg",
  loading = "lazy",
  blend = true,
}: Props) {
  return (
    <div
      className={`relative w-full overflow-hidden ${blend ? "bg-card" : ""} ${rounded} ${className}`}
      style={{ aspectRatio: "4 / 3" }}
    >
      {children ? (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      ) : src ? (
        <>
          {blend && (
            <img
              src={src}
              alt=""
              aria-hidden="true"
              loading={loading}
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-10 blur-2xl"
            />
          )}
          <img
            src={src}
            alt={alt}
            loading={loading}
            className={`absolute inset-0 h-full w-full object-contain ${blend ? "p-2 product-image-blend" : ""}`}
          />
        </>
      ) : null}
    </div>
  );
}



