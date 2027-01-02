"use client";

import { Box, Typography } from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import PhotoLibraryOutlinedIcon from "@mui/icons-material/PhotoLibraryOutlined";
import type { GalleryProject } from "@/types/gallery";

type Props = {
  project: GalleryProject;
  onOpen: (project: GalleryProject) => void;
  index?: number;
};

const names: Record<string, string> = {
  "audio-video": "Audio & Video",
  networking: "Networking & Wi-Fi",
  surveillance: "Surveillance",
  "digital-signage": "Digital Signage",
  "civil-work": "Civil & Infrastructure",
  automation: "Smart Automation",
};

export default function GalleryCard({
  project,
  onOpen,
  index = 0,
}: Props) {
  const videos = project.media.filter((m) => m.type === "video").length;
  const images = project.media.filter((m) => m.type === "image").length;

  return (
    <Box
      component="button"
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`View ${project.title}`}
      sx={{
        display: "block",
        width: "100%",
        textAlign: "left",
        font: "inherit",
        p: 0,
        border: "1px solid #E5EAF0",
        borderRadius: "15px",
        bgcolor: "#fff",
        overflow: "hidden",
        cursor: "pointer",
        boxShadow: "0 4px 18px rgba(11,29,55,.035)",
        transition: "transform .35s ease, box-shadow .35s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 18px 42px rgba(11,29,55,.15)",
        },
        "&:hover .project-image": {
          transform: "scale(1.08)",
        },
        "&:hover .project-overlay": {
          opacity: 1,
        },
        "&:hover .project-action": {
          transform: "translateY(0)",
          opacity: 1,
        },
        "&:focus-visible": {
          outline: "3px solid #9AD447",
          outlineOffset: 3,
        },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "& .project-image, & .project-overlay, & .project-action": {
            transition: "none",
          },
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          aspectRatio: "1.28",
          bgcolor: "#E8EDF3",
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          className="project-image"
          src={project.cover}
          alt={project.title}
          loading="lazy"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform .65s cubic-bezier(.2,.7,.2,1)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg,rgba(4,14,32,.28),transparent 42%,rgba(4,14,32,.35))",
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            top: 12,
            left: 12,
            bgcolor: "rgba(255,255,255,.96)",
            color: "#142440",
            px: 1.3,
            py: 0.65,
            borderRadius: "6px",
            fontSize: 10,
            fontWeight: 800,
            backdropFilter: "blur(10px)",
          }}
        >
          {names[project.category] || project.category}
        </Box>

        <Box
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
            color: "#fff",
            bgcolor: "rgba(9,25,49,.65)",
            border: "1px solid rgba(255,255,255,.2)",
            width: 33,
            height: 33,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
          }}
        >
          <ArrowOutwardRoundedIcon sx={{ fontSize: 18 }} />
        </Box>

        {/* CINEMATIC HOVER OVERLAY */}
        <Box
          className="project-overlay"
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(7,23,48,.68)",
            backdropFilter: "blur(3px)",
            opacity: 0,
            transition: "opacity .35s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: 1.5,
            "@media (hover: none)": {
              display: "none",
            },
          }}
        >
          <Box
            className="project-action"
            sx={{
              width: 58,
              height: 58,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,.5)",
              color: "#fff",
              display: "grid",
              placeItems: "center",
              transform: "translateY(12px)",
              opacity: 0,
              transition: "all .35s",
            }}
          >
            <ArrowOutwardRoundedIcon sx={{ fontSize: 27 }} />
          </Box>
          <Typography
            sx={{
              color: "#fff",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 2,
            }}
          >
            EXPLORE PROJECT
          </Typography>
        </Box>

        <Box
          sx={{
            position: "absolute",
            bottom: 12,
            left: 12,
            display: "flex",
            gap: 1.2,
            color: "#fff",
            pointerEvents: "none",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <PhotoLibraryOutlinedIcon sx={{ fontSize: 15 }} />
            <Typography sx={{ fontSize: 11 }}>{images}</Typography>
          </Box>
          {videos > 0 && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <PlayCircleOutlineRoundedIcon sx={{ fontSize: 16 }} />
              <Typography sx={{ fontSize: 11 }}>{videos}</Typography>
            </Box>
          )}
        </Box>
      </Box>

      <Box
        sx={{
          px: 2,
          py: 1.7,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              color: "#8290A2",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 1,
              mb: 0.5,
            }}
          >
            PROJECT {String(index + 1).padStart(2, "0")}
          </Typography>
          <Typography
            sx={{
              color: "#142440",
              fontSize: 14,
              fontWeight: 850,
              lineHeight: 1.4,
            }}
          >
            {project.title}
          </Typography>
          <Typography
            sx={{
              color: "#8995A5",
              fontSize: 11,
              mt: 0.5,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {project.location || "View project details"}
          </Typography>
        </Box>

        <ArrowOutwardRoundedIcon
          sx={{ color: "#83B940", fontSize: 20, flexShrink: 0 }}
        />
      </Box>
    </Box>
  );
}