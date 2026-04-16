import { Footer } from "@/components/Footer";
import { LeadModal } from "@/components/LeadModal";
import { Nav } from "@/components/Nav";
import { Outlet } from "@tanstack/react-router";
import { useState } from "react";

export function Layout() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Nav onBookMeeting={() => setModalOpen(true)} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

// Export a hook so any page can open the lead modal
export { useState as useLayoutState };
