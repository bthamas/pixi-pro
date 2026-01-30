import "./globals.css";

export const metadata = {
    title: "PixiFlow Pro",
    description: "Modern webes képszerkesztő",
};

export default function RootLayout({ children }) {
    return (
        <html lang="hu">
            <body>{children}</body>
        </html>
    );
}
