"use client";

import React, { useEffect } from "react";

export const MouseTrail: React.FC = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const colors = ["#8b5cf6", "#06b6d4", "#ec4899"];

    const handleMouseMove = (e: MouseEvent) => {
      // Limit trail generation to reduce CPU burden
      if (Math.random() > 0.45) return;

      const particle = document.createElement("div");
      particle.className = "particle-trail";
      
      const chosenColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.color = chosenColor;
      particle.style.backgroundColor = chosenColor;
      particle.style.left = `${e.clientX}px`;
      particle.style.top = `${e.clientY}px`;
      
      // Randomize slight drift
      const size = Math.random() * 6 + 4;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      document.body.appendChild(particle);

      // Self-destruct after transition completes
      setTimeout(() => {
        particle.remove();
      }, 600);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return null;
};
