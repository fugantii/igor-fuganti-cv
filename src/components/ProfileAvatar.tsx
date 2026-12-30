"use client";

import Image from "next/image";
import { useState } from "react";
import { CONTACT_INFO } from "@/data/profile";

interface ProfileAvatarProps {
  hasProfilePhoto: boolean;
}

export function ProfileAvatar({ hasProfilePhoto }: ProfileAvatarProps) {
  const [imageError, setImageError] = useState(false);
  const showImage = hasProfilePhoto && !imageError;

  return (
    <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-2 border-slate-200 bg-[#0F2A4A] shadow-sm sm:h-40 sm:w-40 print:h-28 print:w-28">
      {showImage ? (
        <Image
          src={CONTACT_INFO.photoPath}
          alt={CONTACT_INFO.name}
          fill
          priority
          sizes="(max-width: 640px) 128px, 160px"
          className="object-cover object-center"
          onError={() => setImageError(true)}
        />
      ) : (
        <div
          className="flex h-full w-full select-none flex-col items-center justify-center bg-[#0F2A4A] text-white"
          aria-label="Igor Fuganti monogram"
        >
          <span className="text-3xl font-bold tracking-wider sm:text-4xl">
            IF
          </span>
          <span className="mt-1 h-0.5 w-8 rounded-full bg-slate-300/60" />
        </div>
      )}
    </div>
  );
}
