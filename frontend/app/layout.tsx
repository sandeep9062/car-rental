import "./globals.css";

import { Footer, NavBar } from "@components";
import { AuthProvider } from "@context/AuthContext";
import { Toaster } from "sonner";

export const metadata = {
  title: "LetzWheelz",
  description: "Your go-to platform for renting quality cars effortlessly",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body className='relative'>
        <AuthProvider>
          <NavBar />
          {children}
          <Footer />
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
