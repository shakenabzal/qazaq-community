import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StaffHero from "@/components/staff/StaffHero";
import StaffGrid from "@/components/staff/StaffGrid";

export const metadata: Metadata = {
  title: "Community Staff | California Qazaq Community",
  description:
    "Meet the dedicated team behind the California Qazaq Community Center.",
};

export default function CommunityStaffPage() {
  return (
    <main>
      <Navbar />
      <StaffHero />
      <StaffGrid />
      <Footer />
    </main>
  );
}
