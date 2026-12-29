import Image from "next/image";

export default function Loading() {
  return (
    <div
      className="flex min-h-[60dvh] flex-col items-center justify-center bg-white px-6 py-24"
      role="status"
      aria-live="polite"
    >
      <Image
        src="/brand/loader-light.svg"
        alt="Loading Meghbunon"
        width={84}
        height={84}
        priority
      />
      <p className="mt-4 text-eyebrow text-gold-700">Loading Meghbunon</p>
    </div>
  );
}
