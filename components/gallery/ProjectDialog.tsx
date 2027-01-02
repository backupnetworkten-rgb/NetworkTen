"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  IconButton,
  Typography,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import FullscreenRoundedIcon from "@mui/icons-material/FullscreenRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import type { GalleryProject } from "@/types/gallery";

type Props = {
  project: GalleryProject | null;
  onClose: () => void;
};

export default function ProjectDialog({ project, onClose }: Props) {
  const [active, setActive] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const media = project?.media || [];
  const current = media[active];

  useEffect(() => {
    setActive(0);
    setFullscreen(false);
  }, [project?.id]);

  const next = () => {
    if (media.length) setActive(i => (i + 1) % media.length);
  };

  const previous = () => {
    if (media.length) {
      setActive(i => (i - 1 + media.length) % media.length);
    }
  };

  const close = () => {
    setFullscreen(false);
    onClose();
  };

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") previous();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project, media.length]);

  return (
    <>
      <Dialog
        open={Boolean(project)}
        onClose={close}
        maxWidth="lg"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              m: { xs: 1, md: 2 },
              width: "100%",
              maxHeight: "94dvh",
              borderRadius: { xs: "14px", md: "20px" },
              overflow: "hidden",
              bgcolor: "#fff",
            },
          },
        }}
      >
        {project && (
          <Box sx={{ overflowY: "auto" }}>
            {/* POPUP TOP BAR */}
            <Box
              sx={{
                px: { xs: 2, md: 3 },
                py: 1.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1px solid #E9EDF2",
              }}
            >
              <Button
                onClick={close}
                startIcon={<ArrowBackRoundedIcon />}
                sx={{
                  color: "#52627B",
                  fontSize: 11,
                  fontWeight: 800,
                  textTransform: "none",
                }}
              >
                All Projects
              </Button>

              <Typography
                sx={{
                  fontSize: 10,
                  color: "#8A98A9",
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  display: { xs: "none", sm: "block" },
                }}
              >
                NETWORKTEN / PROJECT SHOWCASE
              </Typography>

              <IconButton
                onClick={close}
                aria-label="Close project"
                sx={{
                  bgcolor: "#F1F4F7",
                  width: 34,
                  height: 34,
                }}
              >
                <CloseRoundedIcon fontSize="small" />
              </IconButton>
            </Box>

            {/* MAIN CONTENT */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "minmax(0,1.6fr) minmax(0,1fr)",
                },
              }}
            >
              {/* MEDIA VIEWER */}
              <Box
                sx={{
                  p: { xs: 1.5, md: 2.5 },
                  bgcolor: "#F5F7FA",
                  minWidth: 0,
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    aspectRatio: "16/10",
                    borderRadius: "12px",
                    overflow: "hidden",
                    bgcolor: "#08152D",
                  }}
                >
                  {current?.type === "image" ? (
                    <Box
                      component="img"
                      src={current.src}
                      alt={current.alt || project.title}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  ) : current?.type === "video" ? (
                    <Box
                      component="video"
                      key={current.src}
                      src={current.src}
                      poster={current.poster}
                      controls
                      playsInline
                      preload="metadata"
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  ) : (
                    <Typography
                      sx={{
                        color: "#fff",
                        p: 4,
                        textAlign: "center",
                      }}
                    >
                      No media available
                    </Typography>
                  )}

                  {current?.type === "image" && (
                    <IconButton
                      onClick={() => setFullscreen(true)}
                      aria-label="View image fullscreen"
                      sx={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        color: "#fff",
                        bgcolor: "rgba(0,0,0,.55)",
                        "&:hover": { bgcolor: "#8BC53F" },
                      }}
                    >
                      <FullscreenRoundedIcon />
                    </IconButton>
                  )}

                  {media.length > 1 && (
                    <>
                      <IconButton
                        onClick={previous}
                        aria-label="Previous media"
                        sx={{
                          position: "absolute",
                          top: "50%",
                          left: 10,
                          color: "#fff",
                          bgcolor: "rgba(0,0,0,.5)",
                          "&:hover": { bgcolor: "#8BC53F" },
                        }}
                      >
                        <ChevronLeftRoundedIcon />
                      </IconButton>
                      <IconButton
                        onClick={next}
                        aria-label="Next media"
                        sx={{
                          position: "absolute",
                          top: "50%",
                          right: 10,
                          color: "#fff",
                          bgcolor: "rgba(0,0,0,.5)",
                          "&:hover": { bgcolor: "#8BC53F" },
                        }}
                      >
                        <ChevronRightRoundedIcon />
                      </IconButton>
                    </>
                  )}
                </Box>

                {/* THUMBNAILS */}
                <Box
                  sx={{
                    display: "flex",
                    gap: 1.2,
                    overflowX: "auto",
                    pt: 1.5,
                    pb: 0.5,
                  }}
                >
                  {media.map((item, index) => (
                    <Box
                      component="button"
                      type="button"
                      key={`${item.src}-${index}`}
                      onClick={() => setActive(index)}
                      aria-label={`View media ${index + 1}`}
                      aria-pressed={active === index}
                      sx={{
                        position: "relative",
                        flexShrink: 0,
                        width: 95,
                        height: 64,
                        p: 0,
                        borderRadius: "8px",
                        overflow: "hidden",
                        cursor: "pointer",
                        bgcolor: "#15243E",
                        border: active === index
                          ? "3px solid #8BC53F"
                          : "3px solid transparent",
                      }}
                    >
                      <Box
                        component="img"
                        src={
                          item.type === "video"
                            ? item.poster || project.cover
                            : item.src
                        }
                        alt={`Project media ${index + 1}`}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          opacity: active === index ? 1 : 0.65,
                        }}
                      />
                      {item.type === "video" && (
                        <PlayArrowRoundedIcon
                          sx={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%,-50%)",
                            color: "#fff",
                            bgcolor: "rgba(0,0,0,.5)",
                            borderRadius: "50%",
                            fontSize: 24,
                          }}
                        />
                      )}
                    </Box>
                  ))}
                </Box>
                <Typography
                  sx={{
                    fontSize: 10,
                    color: "#8B98A9",
                    mt: 0.5,
                  }}
                >
                  {media.length ? active + 1 : 0} of {media.length} media
                </Typography>
              </Box>

              {/* PROJECT INFORMATION */}
              <Box
                sx={{
                  p: { xs: 2.5, md: 3.5 },
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Typography
                  sx={{
                    color: "#80B73A",
                    fontSize: 10,
                    fontWeight: 900,
                    letterSpacing: 2,
                    mb: 1.5,
                  }}
                >
                  PROJECT DETAILS
                </Typography>

                <Typography
                  component="h2"
                  sx={{
                    fontSize: { xs: 23, md: 29 },
                    fontWeight: 900,
                    color: "#102048",
                    letterSpacing: "-.8px",
                    lineHeight: 1.2,
                  }}
                >
                  {project.title}
                </Typography>

                {project.location && (
                  <Box
                    sx={{
                      display: "flex",
                      gap: 0.5,
                      alignItems: "center",
                      mt: 1.5,
                      color: "#7E8CA0",
                    }}
                  >
                    <LocationOnOutlinedIcon sx={{ fontSize: 16 }} />
                    <Typography sx={{ fontSize: 12 }}>
                      {project.location}
                    </Typography>
                  </Box>
                )}

                <Box
                  sx={{
                    height: 2,
                    width: 38,
                    bgcolor: "#8BC53F",
                    my: 2.5,
                  }}
                />

                <Typography
                  sx={{
                    color: "#65758B",
                    fontSize: 13,
                    lineHeight: 1.9,
                  }}
                >
                  {project.description}
                </Typography>

                {Boolean(project.services?.length) && (
                  <Box sx={{ mt: 3 }}>
                    <Typography
                      sx={{
                        fontSize: 10,
                        fontWeight: 900,
                        letterSpacing: 1.5,
                        color: "#102048",
                        mb: 1.3,
                      }}
                    >
                      SCOPE OF WORK
                    </Typography>

                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                      {project.services?.map(service => (
                        <Box
                          key={service}
                          sx={{
                            bgcolor: "#F1F6EB",
                            color: "#537F27",
                            px: 1.4,
                            py: 0.7,
                            borderRadius: "6px",
                            fontSize: 11,
                            fontWeight: 700,
                          }}
                        >
                          {service}
                        </Box>
                      ))}
                    </Box>
                  </Box>
                )}

                <Box sx={{ flex: 1, minHeight: 20 }} />

                <Button
                  href="/contact"
                  endIcon={<ArrowOutwardRoundedIcon />}
                  sx={{
                    mt: 3,
                    bgcolor: "#102048",
                    color: "#fff",
                    textTransform: "none",
                    borderRadius: "9px",
                    fontWeight: 800,
                    py: 1.35,
                    "&:hover": { bgcolor: "#213E6C" },
                  }}
                >
                  Enquire About Similar Solutions
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Dialog>

      {/* FULLSCREEN VIEW */}
      <Dialog
        open={fullscreen && current?.type === "image"}
        onClose={() => setFullscreen(false)}
        fullScreen
        slotProps={{
          paper: { sx: { bgcolor: "#050B17" } },
        }}
      >
        <Box
          sx={{
            height: "100dvh",
            position: "relative",
            display: "grid",
            placeItems: "center",
          }}
        >
          <IconButton
            onClick={() => setFullscreen(false)}
            aria-label="Close fullscreen"
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              zIndex: 2,
              color: "#fff",
            }}
          >
            <CloseRoundedIcon />
          </IconButton>

          {current?.type === "image" && (
            <Box
              component="img"
              src={current.src}
              alt={current.alt || "Project image"}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                p: { xs: 1, md: 4 },
              }}
            />
          )}
        </Box>
      </Dialog>
    </>
  );
}