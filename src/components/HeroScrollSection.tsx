"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function HeroScrollSection() {
  return (
    <section className="flex flex-col overflow-hidden bg-white py-20">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl md:text-6xl font-black text-navy uppercase tracking-tighter">
              Quality Craftsmanship <br />
              <span className="text-orange">That Lasts for Generations</span>
            </h1>
          </>
        }
      >
        <img
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1400"
          alt="Modern Bathroom Plumbing"
          className="mx-auto rounded-2xl object-cover h-full w-full object-center"
          draggable={false}
        />
      </ContainerScroll>
    </section>
  );
}
