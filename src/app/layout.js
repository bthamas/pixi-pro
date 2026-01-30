import "./globals.css";

export const metadata = {
    title: "PixiFlow Pro",
    description: "Modern webes képszerkesztő",
    manifest: "/manifest.json",
    themeColor: "#ec4899",
    viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
    appleWebApp: {
        capable: true,
        statusBarStyle: "black-translucent",
        title: "PixiFlow Pro",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="hu">
            <body>{children}</body>
        </html>
    );
}
