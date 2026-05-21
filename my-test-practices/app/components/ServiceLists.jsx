"use client";
import ServiceItem from "./ServiceItems";
import { useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";

export default function ServiceList() {
  const services = [
    "Web Development",
    "Mobile App Development",
    "Consulting Services",
    "Digital Marketing",
  ];
  useEffect(() => {
    console.log("Running ServiceList as a Client Component");
  }, []);

  const { isDark, toggleTheme } = useTheme();
  console.log(isDark, toggleTheme);

  return (
    <>
      <h3>All Services List</h3>
      <ul className="services-list">
        {services.map((service) => (
          <ServiceItem key={service} serviceName={service} />
        ))}
      </ul>
    </>
  );
}