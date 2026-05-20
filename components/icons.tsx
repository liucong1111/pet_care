import type { Service } from "@/components/data";

export function PawMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7.8 9.1c1 0 1.9-1.2 1.9-2.7S8.8 3.7 7.8 3.7 5.9 4.9 5.9 6.4s.9 2.7 1.9 2.7Zm8.4 0c1 0 1.9-1.2 1.9-2.7s-.9-2.7-1.9-2.7-1.9 1.2-1.9 2.7.9 2.7 1.9 2.7ZM4.8 13c.9.3 2-.5 2.5-1.8s.1-2.6-.8-2.9-2 .5-2.5 1.8-.1 2.6.8 2.9Zm14.4 0c.9-.3 1.3-1.6.8-2.9s-1.6-2.1-2.5-1.8-1.3 1.6-.8 2.9 1.6 2.1 2.5 1.8Zm-7.2-2.4c-3.2 0-5.8 4-5.8 6.4 0 1.7 1.5 2.5 3.2 1.9 1.7-.6 3.5-.6 5.2 0 1.7.6 3.2-.2 3.2-1.9 0-2.4-2.6-6.4-5.8-6.4Z"
      />
    </svg>
  );
}

const paths: Record<Service["icon"], string[]> = {
  bath: [
    "M12 29c-2-7 1-15 8-17 8-3 17 2 18 11 1 10-7 16-16 15-5 0-9-3-10-9Z",
    "M18 25c5 2 10 2 15 0M16 17c-3-5-8-5-10 0m26-3c3-5 8-5 10 0"
  ],
  trim: ["M10 15h28M10 24h22M10 33h28", "M38 15l4-4m-4 13 4-4m-4 13 4-4"],
  spa: [
    "M13 35c9 4 20 4 22-7 2-8-4-15-11-15S11 20 13 35Z",
    "M17 30c5 3 11 3 16 0M24 13V7m-7 8-4-4m18 4 4-4"
  ],
  skin: ["M24 8c8 4 12 9 12 17 0 7-5 13-12 13S12 32 12 25c0-8 4-13 12-17Z", "M20 25c1 3 3 5 7 6"]
};

export function ServiceIcon({ icon }: { icon: Service["icon"] }) {
  return (
    <svg className="mb-8 h-11 w-11 stroke-moss stroke-[1.7] fill-none" viewBox="0 0 48 48" aria-hidden="true">
      {paths[icon].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}
