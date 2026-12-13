import { Outlet } from "react-router-dom";
import NavbarMaplestone from "@/components/navbars/NavbarMaplestone";
import FooterMaplestone from "@/components/footer/FooterMaplestone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-[#030C10] text-[#EAE5DB]">
      <NavbarMaplestone />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <FooterMaplestone />
    </div>
  );
}
