import clsx from "clsx";
import type { ReactNode } from "react";
import { Box, Stack } from "../primitives/Layout";

/** v2 only: "Choose an outfit photo" source list with a privacy note (Figma 2371:15385). */
export interface OutfitPhotoSourceSheetProps {
  id: string;
  open: boolean;
  sampleImage: string;
  /** Spacing that must collapse with the panel (e.g. "pt-16"), so a closed panel adds no gap. */
  spacingClassName?: string;
  onTakePhoto: () => void;
  onChooseFromLibrary: () => void;
  onTrySample: () => void;
}

const ICON_CLASS = "w-20 h-20 shrink-0 text-ink-sheet";

function CameraIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={ICON_CLASS}
    >
      <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}

function LibraryIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={ICON_CLASS}
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.5" />
      <path d="m21 16-5-5-9 9" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-12 h-12 shrink-0 text-ink-sheet-muted"
    >
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-16 h-16 shrink-0 text-ink-sheet-muted"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

function SourceRow({
  leading,
  label,
  onClick,
}: {
  leading: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full min-h-44 px-10 rounded-tile border border-border-glass-soft bg-surface-glass flex flex-row items-center gap-10 text-left press-scale motion-reduce:transition-none"
    >
      <span className="w-28 h-28 shrink-0 flex items-center justify-center overflow-hidden rounded-slot">
        {leading}
      </span>
      <span className="flex-1 min-w-0 text-caption text-ink-sheet tracking-xs truncate">
        {label}
      </span>
      <ChevronIcon />
    </button>
  );
}

export function OutfitPhotoSourceSheet({
  id,
  open,
  sampleImage,
  spacingClassName,
  onTakePhoto,
  onChooseFromLibrary,
  onTrySample,
}: OutfitPhotoSourceSheetProps) {
  return (
    <Box
      id={id}
      className={clsx(
        "disclosure-grid w-full motion-reduce:transition-none",
        open ? "disclosure-open" : "disclosure-closed",
      )}
    >
      <Box className="overflow-hidden min-h-0" inert={!open || undefined}>
        <Box className={spacingClassName}>
          <Stack className="w-full gap-10 p-12 rounded-tile border border-border-glass bg-surface-tile">
            <p className="m-0 text-caption font-medium text-ink-sheet tracking-xs">
              Choose an outfit photo
            </p>
            <Stack className="gap-8">
              <SourceRow
                leading={<CameraIcon />}
                label="Take a photo"
                onClick={onTakePhoto}
              />
              <SourceRow
                leading={<LibraryIcon />}
                label="Choose from Photo Library"
                onClick={onChooseFromLibrary}
              />
              <SourceRow
                leading={
                  <img
                    src={sampleImage}
                    alt=""
                    width={28}
                    height={28}
                    className="w-28 h-28 object-cover object-top"
                  />
                }
                label="Try sample street style"
                onClick={onTrySample}
              />
            </Stack>
            <Box className="flex flex-row items-start gap-6">
              <LockIcon />
              <span className="text-micro text-ink-sheet-muted tracking-xs">
                Photos are only used to match styles and aren’t saved to your profile.
              </span>
            </Box>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
