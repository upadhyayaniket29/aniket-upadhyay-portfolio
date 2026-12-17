"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { useModal } from "../components/ModalProvider";
import { ModalWindow } from "../components/modals/ModalWindow";
import LibraryOverlay from "../components/books/LibraryOverlay";
import HomeProfile from "../components/HomeProfile";

const GlassScrollbar = dynamic(() => import("../components/ui/GlassScrollbar"), { ssr: false });
const TopBarHeaderV2 = dynamic(() => import("../components/ui/TopBarHeaderV2"), { ssr: false });

// Modals
import ProjectsModalContent from "../components/modals/ProjectsModalContent";
import ExperienceModalContent from "../components/modals/ExperienceModalContent";
import ResumeModalContent from "../components/modals/ResumeModalContent";
import UsesModalContent from "../components/modals/UsesModalContent";
import NowModalContent from "../components/modals/NowModalContent";
import ContactModalContent from "../components/modals/ContactModalContent";
import InteractiveTerminal from "../components/terminal/InteractiveTerminal";
import SettingsModalContent from "../components/modals/SettingsModalContent";
import CertificatesModalContent from "../components/modals/CertificatesModalContent";

export default function Home() {
  const { activeModal, setActiveModal } = useModal();

  useEffect(() => {
    if (window.location.hash === "#resume") setActiveModal("resume");
    if (window.location.hash === "#certificates") setActiveModal("certificates");
    if (window.location.hash === "#library") setActiveModal("books");
    if (window.location.hash === "#experience") setActiveModal("experience");
    if (window.location.hash === "#projects") setActiveModal("projects");
    if (window.location.hash === "#now") setActiveModal("now");
  }, [setActiveModal]);

  return (
    <div className="relative bg-[#090909] text-white overflow-x-hidden font-sans">
      <TopBarHeaderV2 />
      <GlassScrollbar />
      <HomeProfile />

      {/* Library Overlay */}
      <AnimatePresence>
        {activeModal === "books" && <LibraryOverlay />}
      </AnimatePresence>

      <ModalWindow id="projects" title="Projects" size="xl"><ProjectsModalContent /></ModalWindow>
      <ModalWindow id="experience" title="Career Experience" size="xl"><ExperienceModalContent /></ModalWindow>
      <ModalWindow id="resume" title="Professional Resume PDF" size="lg"><ResumeModalContent /></ModalWindow>
      <ModalWindow id="certificates" title="Professional Certifications" size="lg"><CertificatesModalContent /></ModalWindow>
      <ModalWindow id="now" title="Now · Aniket FM" size="lg"><NowModalContent /></ModalWindow>
      <ModalWindow id="uses" title="Operating Setup & Equipment" size="lg"><UsesModalContent /></ModalWindow>
      <ModalWindow id="contact" title="Direct Messaging Terminal" size="md"><ContactModalContent /></ModalWindow>
      <ModalWindow id="terminal" title="System Interactive Terminal" size="lg"><InteractiveTerminal /></ModalWindow>
      <ModalWindow id="settings" title="Color Mode & Preferences" size="sm"><SettingsModalContent /></ModalWindow>
    </div>
  );
}
