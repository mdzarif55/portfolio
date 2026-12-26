"use client";

import { useState } from "react";
import {
  ExternalLink,
  Github,
  CheckCircle2,
  Maximize2,
  Sparkles,
  Layers,
  Eye,
} from "lucide-react";
import { Project } from "@/data/portfolio-data";

interface ProjectCardProps {
  project: Project;
  onPreviewLive?: (url: string, title: string) => void;
}

export function ProjectCard({ project, onPreviewLive }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const cleanHost = project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const previewSrc = `/previews/${project.id}.webp`;

  return (
    <div className="group relative flex flex-col justify-between rounded-3xl liquid-glass liquid-glass-hover overflow-hidden">
      {/* Top Banner Accent */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${project.colorScheme.from} ${project.colorScheme.to} opacity-90`} />

      {/* Live Browser Window Preview Thumbnail */}
      <div className="relative mx-3.5 mt-3.5 rounded-2xl overflow-hidden border border-neutral-200/80 dark:border-white/10 bg-neutral-950 shadow-inner">
        {/* Mini Browser Top Bar */}
        <div className="flex items-center justify-between px-3 py-1.5 bg-neutral-100/90 dark:bg-neutral-900/95 border-b border-neutral-200/80 dark:border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500/85" />
            <span className="w-2 h-2 rounded-full bg-amber-500/85" />
            <span className="w-2 h-2 rounded-full bg-emerald-500/85" />
          </div>
          <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 truncate max-w-[165px]">
            {cleanHost}
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            LIVE
          </span>
        </div>

        {/* Static High-Res WebP Preview Image */}
        <div className="relative h-40 w-full overflow-hidden bg-neutral-900">
          <img
            src={previewSrc}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />

          {/* Interactive Click-to-Inspect Overlay */}
          {onPreviewLive && (
            <button
              type="button"
              onClick={() => onPreviewLive(project.liveUrl, project.title)}
              className="absolute inset-0 flex items-center justify-center bg-slate-950/0 group-hover:bg-slate-950/45 transition-all duration-300 focus:outline-none"
              aria-label={`Open live interactive preview for ${project.title}`}
            >
              <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/90 dark:bg-slate-900/90 text-neutral-900 dark:text-white shadow-xl border border-white/40 backdrop-blur-md">
                <Maximize2 className="w-3.5 h-3.5 text-blue-500" />
                <span>Live Interactive View</span>
              </span>
            </button>
          )}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5">
        <div>
          {/* Header Row: Category & Badges */}
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
              <Layers className="w-3 h-3 text-blue-500" />
              <span>{project.category}</span>
            </span>

            {project.featured && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <Sparkles className="w-2.5 h-2.5" />
                <span>Featured</span>
              </span>
            )}
          </div>

          {/* Project Title & Subtitle */}
          <div className="space-y-0.5 mb-2">
            <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
              {project.title}
            </h3>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 line-clamp-1">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <p
            className={`text-neutral-600 dark:text-neutral-300 text-xs sm:text-[13px] leading-relaxed mb-2.5 ${
              isExpanded ? "" : "line-clamp-2"
            }`}
          >
            {isExpanded ? project.fullDescription : project.description}
          </p>

          {/* Toggle Details / Highlights */}
          {(project.fullDescription !== project.description ||
            (project.features && project.features.length > 0)) && (
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline mb-3 block"
            >
              {isExpanded ? "Show less" : "View highlights & details →"}
            </button>
          )}

          {/* Key Feature Bullets (expanded on demand to keep card standard height) */}
          {isExpanded && project.features && project.features.length > 0 && (
            <div className="space-y-1.5 mb-3 p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200/80 dark:border-neutral-800/80">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block mb-1">
                Core Highlights
              </span>
              {project.features.slice(0, 3).map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-[11px] text-neutral-700 dark:text-neutral-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {(isExpanded ? project.tags : project.tags.slice(0, 4)).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-neutral-100 dark:bg-neutral-800/70 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700/60"
              >
                {tag}
              </span>
            ))}
            {!isExpanded && project.tags.length > 4 && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
                +{project.tags.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Action CTAs */}
        <div className="pt-3 border-t border-neutral-200/80 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors active:scale-95"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {onPreviewLive && (
              <button
                type="button"
                onClick={() => onPreviewLive(project.liveUrl, project.title)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors"
                title="Preview inside website"
              >
                <Eye className="w-3.5 h-3.5 text-blue-500" />
                <span>Live View</span>
              </button>
            )}
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Code</span>
          </a>
        </div>
      </div>
    </div>
  );
}
