"use client";

import { useState } from "react";
import Link from "next/link";
import { Camera, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { checkIns } from "@/lib/mock-data";

const photoCheckIns = checkIns.filter(
  (ci) => ci.photoUrl !== null && ci.photoUrl !== undefined
);

export default function ProgressWallPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Header */}
        <div className="mb-10">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-electric transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <Camera className="h-7 w-7 text-electric" />
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Progress Wall
            </h1>
          </div>
          <p className="text-muted max-w-2xl text-lg">
            Real progress from real people. Hover to reveal — click to visit
            their profile.
          </p>
        </div>

        {/* Photo Grid */}
        {photoCheckIns.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Camera className="h-12 w-12 text-muted mb-4" />
            <p className="text-muted text-lg">
              No progress photos yet. Be the first to share!
            </p>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.06 } },
            }}
          >
            {photoCheckIns.map((ci) => (
              <motion.div
                key={ci.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Link
                  href={`/profile/${ci.user.username}`}
                  className="group relative block aspect-square overflow-hidden rounded-xl border border-border bg-surface"
                >
                  <img
                    src={ci.photoUrl!}
                    alt={`Progress photo by ${ci.user.displayName}`}
                    className="blur-reveal h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* User name overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="flex items-center gap-2">
                      <img
                        src={ci.user.avatarUrl}
                        alt={ci.user.displayName}
                        className="h-6 w-6 rounded-full border border-border"
                      />
                      <span className="text-sm font-medium text-white truncate">
                        {ci.user.displayName}
                      </span>
                    </div>
                    {ci.note && (
                      <p className="mt-1 text-xs text-white/70 line-clamp-2">
                        {ci.note}
                      </p>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Footer count */}
        {photoCheckIns.length > 0 && (
          <p className="mt-8 text-center text-sm text-muted">
            {photoCheckIns.length} progress photo
            {photoCheckIns.length !== 1 ? "s" : ""} shared
          </p>
        )}
      </div>
    </div>
  );
}
