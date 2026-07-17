import type { ReactNode } from "react";

export const metadata = {
    title: "Claude MCP Demo",
    description: "Minimal demo app for testing Autonoma's Claude MCP connector.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
