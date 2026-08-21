import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Portfolio V2 | Immersive Experience",
    description: "An immersive 3D portfolio experience",
};

export default function NewUIv2Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-[#020408] min-h-screen">
            {children}
        </div>
    );
}
