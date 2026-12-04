"use client";

import React, { useState } from "react";
import type { Project } from "@/lib/types";
import { AtelierProjectDetail } from "./AtelierProjectDetail";
import { AtlasProjectDetail } from "./AtlasProjectDetail";
import { BentoProjectDetail } from "./BentoProjectDetail";
import { BroadsheetProjectDetail } from "./BroadsheetProjectDetail";
import { CanvasProjectDetail } from "./CanvasProjectDetail";
import { ChronicleProjectDetail } from "./ChronicleProjectDetail";
import { CommandProjectDetail } from "./CommandProjectDetail";
import { DeckProjectDetail } from "./DeckProjectDetail";
import { EditorialProjectDetail } from "./EditorialProjectDetail";
import { KineticProjectDetail } from "./KineticProjectDetail";
import { MonolithProjectDetail } from "./MonolithProjectDetail";
import type { PortfolioLayoutMode } from "./Navbar";
import { Navbar } from "./Navbar";
import { ShowcaseProjectDetail } from "./ShowcaseProjectDetail";
import { StudioProjectDetail } from "./StudioProjectDetail";
import { TechForbsProjectDetail } from "./TechForbsProjectDetail";
import { TimelineProjectDetail } from "./TimelineProjectDetail";
import { VanguardProjectDetail } from "./VanguardProjectDetail";

interface Props {
  project: Project;
  related: Project[];
  initialLayout: PortfolioLayoutMode;
  darkChildren: React.ReactNode;
}

export function ProjectDetailShell({
  project,
  related,
  initialLayout,
  darkChildren,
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
      <EditorialProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "techforbs") {
    return (
      <TechForbsProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "studio") {
    return (
      <StudioProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "showcase") {
    return (
      <ShowcaseProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "kinetic") {
    return (
      <KineticProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "bento") {
    return (
      <BentoProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "deck") {
    return (
      <DeckProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "timeline") {
    return (
      <TimelineProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "atlas") {
    return (
      <AtlasProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "broadsheet") {
    return (
      <BroadsheetProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "canvas") {
    return (
      <CanvasProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "command") {
    return (
      <CommandProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "atelier") {
    return (
      <AtelierProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "monolith") {
    return (
      <MonolithProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "vanguard") {
    return (
      <VanguardProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  if (layoutMode === "chronicle") {
    return (
      <ChronicleProjectDetail
        project={project}
        related={related}
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#101010] text-[#fafafa]">
      <Navbar
        active="portfolio"
        layoutMode={layoutMode}
        onLayoutChange={handleLayoutChange}
      />
      {darkChildren}
    </div>
  );
}
