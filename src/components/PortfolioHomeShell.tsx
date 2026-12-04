"use client";

import React, { useState } from "react";
import type { Category, Project } from "@/lib/types";
import { AtelierPortfolioHome } from "./AtelierPortfolioHome";
import { AtlasPortfolioHome } from "./AtlasPortfolioHome";
import { BentoPortfolioHome } from "./BentoPortfolioHome";
import { BroadsheetPortfolioHome } from "./BroadsheetPortfolioHome";
import { CanvasPortfolioHome } from "./CanvasPortfolioHome";
import { ChroniclePortfolioHome } from "./ChroniclePortfolioHome";
import { CommandPortfolioHome } from "./CommandPortfolioHome";
import { DeckPortfolioHome } from "./DeckPortfolioHome";
import { EditorialPortfolioHome } from "./EditorialPortfolioHome";
import { Footer } from "./Footer";
import { KineticPortfolioHome } from "./KineticPortfolioHome";
import { MonolithPortfolioHome } from "./MonolithPortfolioHome";
import { Navbar, type PortfolioLayoutMode } from "./Navbar";
import { PortfolioCatalog } from "./PortfolioCatalog";
import { ShowcasePortfolioHome } from "./ShowcasePortfolioHome";
import { StudioPortfolioHome } from "./StudioPortfolioHome";
import { TechForbsPortfolioHome } from "./TechForbsPortfolioHome";
import { TimelinePortfolioHome } from "./TimelinePortfolioHome";
import { VanguardPortfolioHome } from "./VanguardPortfolioHome";

interface Props {
  initialProjects: Project[];
  categories: Category[];
  initialCategory?: string;
  initialLayout: PortfolioLayoutMode;
}

export function PortfolioHomeShell({
  initialProjects,
  categories,
  initialCategory = "all",
  initialLayout,
}: Props) {
  const [layoutMode, setLayoutMode] =
    useState<PortfolioLayoutMode>(initialLayout);

  function handleLayoutChange(nextMode: PortfolioLayoutMode) {
    setLayoutMode(nextMode);
    document.cookie = `tf_layout=${nextMode}; path=/; max-age=31536000; SameSite=Lax`;
    try {
      localStorage.setItem("tf_layout", nextMode);
    } catch {
      // Ignore storage error
    }
  }

  if (layoutMode === "editorial") {
    return (
      <EditorialPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "techforbs") {
    return (
      <TechForbsPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "studio") {
    return (
      <StudioPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "showcase") {
    return (
      <ShowcasePortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "kinetic") {
    return (
      <KineticPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "bento") {
    return (
      <BentoPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "deck") {
    return (
      <DeckPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "timeline") {
    return (
      <TimelinePortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "atlas") {
    return (
      <AtlasPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "broadsheet") {
    return (
      <BroadsheetPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "canvas") {
    return (
      <CanvasPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "command") {
    return (
      <CommandPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "atelier") {
    return (
      <AtelierPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "monolith") {
    return (
      <MonolithPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "vanguard") {
    return (
      <VanguardPortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "chronicle") {
    return (
      <ChroniclePortfolioHome
        initialProjects={initialProjects}
        categories={categories}
        initialCategory={initialCategory}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#101010] text-white">
      <Navbar
        active="portfolio"
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
      <main className="flex-1">
        <PortfolioCatalog
          initialProjects={initialProjects}
          categories={categories}
          initialCategory={initialCategory}
        />
      </main>
      <Footer />
    </div>
  );
}
