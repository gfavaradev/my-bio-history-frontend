"use client";
import React from "react";
import DoctorProvider from "./components/shared/DoctorProvider";
import DoctorHeader from "./components/ui/DoctorHeader";
import SidebarDoctor from "./components/ui/SidebarDoctor";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <DoctorProvider>
      <div className="flex min-h-screen w-full bg-background">
        <SidebarDoctor />
        <div className="flex min-w-0 flex-1 flex-col">
          <DoctorHeader />
          {children}
        </div>
      </div>
    </DoctorProvider>
  );
}
