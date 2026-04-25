import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import NavBar from "../components/layout/navbar/NavBar";
import StoreProvider from "@/providers/StoreProvider";
import Login from "@/components/dialogs/Login";
import Signup from "@/components/dialogs/Signup";
import "./globals.css";
import MobileSideBar from "@/components/drawers/MobileSideBar";
import Footer from "@/components/layout/footer/Footer";
import ForgetPassword from "@/components/dialogs/ForgetPassword";
import SystemMessage from "@/components/dialogs/SystemMessage";
import SetPasswordSuspended from "@/components/dialogs/SetPassword";
import OrderStatusSuspended from "@/components/dialogs/OrderStatus";
import CSRF from "@/components/layout/CSRF";

const poppins = Poppins({
  subsets: ["latin-ext"], // you can add more subsets if needed
  weight: ["300", "400"],
  variable: "--font-poppins", // optional, to use as CSS variable
});

const playfair = Playfair_Display({
  subsets: ["latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Bellevoix",
  description: `At Bellevoix, we transform walls into stunning expressions of art with our luxurious, handmade drawings. 
  Fueled by passion, each piece gives your space the beautiful voice it deserves. 
  Discover the elegance of personalized wall art that speaks volumes and elevates your home’s style.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${playfair.variable} font-poppins flex flex-col items-center`}>
        <StoreProvider>
          <NavBar />
          <main className="w-full flex flex-col items-center z-1 min-h-[calc(100dvh-250px-80.5px)] sm:min-h-[calc(100dvh-300px-80.5px)]">
            {children}
          </main>
          <Footer />
          <MobileSideBar />
          <Login />
          <Signup />
          <ForgetPassword />
          <SetPasswordSuspended />
          <SystemMessage />
          <OrderStatusSuspended />
          <CSRF />
        </StoreProvider>
      </body>
    </html>
  );
}
