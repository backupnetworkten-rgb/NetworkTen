
"use client";

import { useState } from "react";

import {
  Box,
  Container,
  Typography,
  Chip,
  Button,
} from "@mui/material";

import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import VideocamRoundedIcon from "@mui/icons-material/VideocamRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";

type ProjectVideo = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  src: string;
  poster: string;
  description: string;
};

const videos: ProjectVideo[] = [
  {
    id: "conference",
    title: "Conference Room Project",
    subtitle: "Smart Conference & AV Integration",
    category: "CONFERENCE SOLUTIONS",

    // Use your existing MP4 filename.
    src: "/videos/conference-project.mp4",

    poster: "/videos/conference-project.jpg",

    description:
      "Explore our modern conference room project featuring professional meeting spaces and integrated audio-visual technology.",
  },
  {
    id: "iit-roorkee",
    title: "IIT Roorkee — Project Showcase",
    subtitle: "Professional AV Installation",
    category: "INSTITUTIONAL PROJECT",

    // Original uploaded filename.
    src: "/videos/iit-roorkee.mp4",

    poster: "/videos/iit-roorkee.jpg",

    description:
      "Discover our IIT Roorkee project showcasing professional video conferencing and collaborative meeting room solutions.",
  },
];

export default function ConferenceShowcase() {
  const [activeId, setActiveId] = useState<string>(
    videos[0].id
  );

  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const [videoError, setVideoError] = useState<string | null>(
    null
  );

  const activeVideo =
    videos.find((video) => video.id === activeId) ||
    videos[0];

  // Switch videos without manually calling play or pause.
  const handleVideoChange = (id: string) => {
    if (id === activeId) return;

    setIsPlaying(false);
    setVideoError(null);
    setActiveId(id);
  };

  // Handle actual video loading errors.
  const handleVideoError = (
    event: React.SyntheticEvent<HTMLVideoElement>
  ) => {
    const media = event.currentTarget;
    const errorCode = media.error?.code;

    if (errorCode === 1) return;

    const messages: Record<number, string> = {
      2: "The video could not be downloaded. Check the file path or network.",
      3: "The browser could not decode this video.",
      4: "The video file was not found or its format is unsupported.",
    };

    setIsPlaying(false);

    setVideoError(
      messages[errorCode || 0] ||
        "Unable to load the selected video."
    );
  };

  return (
    <Box
      component="section"
      id="project-video"
      sx={{
        position: "relative",
        width: "100%",
        m: 0,
        px: 0,
        py: { xs: 3, sm: 4, md: 5 },
        bgcolor: "#06142c",
        overflow: "hidden",
      }}
    >
      {/* BACKGROUND GLOW */}
      <Box
        sx={{
          position: "absolute",
          top: -160,
          right: -120,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(94,230,173,.08),transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 1,
          px: { xs: 2, sm: 3, md: 5 },
        }}
      >
        {/* SECTION HEADER */}
        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            justifyContent: "space-between",
            alignItems: {
              xs: "flex-start",
              md: "flex-end",
            },
            gap: { xs: 1.5, md: 3 },
            mb: { xs: 2, md: 3 },
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 1,
              }}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: "#5ee6ad",
                  boxShadow: "0 0 12px #5ee6ad",
                }}
              />

              <Typography
                sx={{
                  color: "#5ee6ad",
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.16em",
                }}
              >
                OUR WORK IN ACTION
              </Typography>
            </Box>

            <Typography
              component="h2"
              sx={{
                color: "#fff",
                fontSize: {
                  xs: "1.8rem",
                  sm: "2.4rem",
                  md: "3rem",
                },
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.035em",
                m: 0,
              }}
            >
              Spaces Designed to
              <Box
                component="span"
                sx={{
                  display: "block",
                  color: "#5ee6ad",
                }}
              >
                Inspire Collaboration.
              </Box>
            </Typography>
          </Box>

          <Typography
            sx={{
              color: "rgba(255,255,255,.6)",
              maxWidth: 350,
              fontSize: { xs: 12, md: 13 },
              lineHeight: 1.7,
            }}
          >
            Experience our real project installations,
            where modern technology meets professional
            audio-visual integration.
          </Typography>
        </Box>

        {/* LANDSCAPE VIDEO PLAYER */}
        <Box
          sx={{
            width: "100%",
            maxWidth: 1100,
            mx: "auto",
            p: "1px",
            borderRadius: { xs: "12px", md: "20px" },
            background:
              "linear-gradient(135deg,rgba(94,230,173,.5),rgba(255,255,255,.08),rgba(94,230,173,.2))",
            boxShadow: "0 20px 50px rgba(0,0,0,.3)",
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: "100%",
              aspectRatio: "16 / 9",
              overflow: "hidden",
              borderRadius: { xs: "11px", md: "19px" },
              bgcolor: "#000",
            }}
          >
            <Box
              key={activeVideo.id}
              component="video"
              src={activeVideo.src}
              poster={activeVideo.poster}
              controls
              playsInline
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onLoadedData={() => setVideoError(null)}
              onError={handleVideoError}
              sx={{
                position: "absolute",
                inset: 0,
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                bgcolor: "#000",
              }}
            />

            {/* VIDEO CATEGORY BADGE */}
            {!isPlaying && !videoError && (
              <Box
                sx={{
                  position: "absolute",
                  top: { xs: 10, md: 16 },
                  left: { xs: 10, md: 16 },
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                  px: 1.5,
                  py: 0.7,
                  borderRadius: "50px",
                  bgcolor: "rgba(0,0,0,.65)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,.15)",
                  pointerEvents: "none",
                }}
              >
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    bgcolor: "#5ee6ad",
                  }}
                />

                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: { xs: 9, md: 10 },
                    fontWeight: 800,
                    letterSpacing: ".08em",
                  }}
                >
                  {activeVideo.category}
                </Typography>
              </Box>
            )}

            {/* VIDEO ERROR MESSAGE */}
            {videoError && (
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 3,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center",
                  bgcolor: "#06142c",
                  px: 3,
                  gap: 1.5,
                }}
              >
                <VideocamRoundedIcon
                  sx={{
                    fontSize: { xs: 35, md: 48 },
                    color: "#5ee6ad",
                  }}
                />

                <Typography
                  sx={{
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: { xs: 15, md: 20 },
                  }}
                >
                  Video Could Not Be Loaded
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,.6)",
                    fontSize: 12,
                    maxWidth: 400,
                    lineHeight: 1.7,
                  }}
                >
                  {videoError}
                </Typography>

                <Button
                  component="a"
                  href={activeVideo.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  startIcon={<OpenInNewRoundedIcon />}
                  sx={{
                    mt: 1,
                    color: "#5ee6ad",
                    borderColor: "rgba(94,230,173,.5)",
                    textTransform: "none",
                    borderRadius: "8px",
                    fontWeight: 700,
                    "&:hover": {
                      borderColor: "#5ee6ad",
                      bgcolor: "rgba(94,230,173,.08)",
                    },
                  }}
                >
                  Open Video Directly
                </Button>
              </Box>
            )}
          </Box>
        </Box>

        {/* ACTIVE VIDEO DETAILS */}
        <Box
          sx={{
            maxWidth: 1100,
            mx: "auto",
            display: "flex",
            flexDirection: {
              xs: "column",
              sm: "row",
            },
            alignItems: {
              xs: "flex-start",
              sm: "center",
            },
            justifyContent: "space-between",
            gap: 2,
            mt: 2,
            mb: 2.5,
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "#fff",
                fontSize: { xs: 17, md: 21 },
                fontWeight: 800,
              }}
            >
              {activeVideo.title}
            </Typography>

            <Typography
              sx={{
                color: "rgba(255,255,255,.55)",
                fontSize: 12,
                lineHeight: 1.7,
                mt: 0.5,
                maxWidth: 750,
              }}
            >
              {activeVideo.description}
            </Typography>
          </Box>

          <Chip
            icon={
              <CheckCircleRoundedIcon
                sx={{
                  color: "#5ee6ad !important",
                  fontSize: 16,
                }}
              />
            }
            label="PROJECT SHOWCASE"
            sx={{
              flexShrink: 0,
              height: 32,
              color: "#5ee6ad",
              fontSize: 10,
              fontWeight: 800,
              bgcolor: "rgba(94,230,173,.08)",
              border: "1px solid rgba(94,230,173,.25)",
            }}
          />
        </Box>

        {/* PROJECT CARDS HEADER */}
        <Box
          sx={{
            maxWidth: 1100,
            mx: "auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1.5,
          }}
        >
          <Typography
            sx={{
              color: "#fff",
              fontSize: { xs: 15, md: 18 },
              fontWeight: 800,
            }}
          >
            Explore Our Installations
          </Typography>

          <Typography
            sx={{
              color: "#5ee6ad",
              fontSize: 11,
              fontWeight: 800,
            }}
          >
            02 PROJECTS
          </Typography>
        </Box>

        {/* LANDSCAPE PROJECT CARDS */}
        <Box
          sx={{
            maxWidth: 1100,
            mx: "auto",
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
            },
            gap: { xs: 1.5, md: 2.5 },
          }}
        >
          {videos.map((video, index) => {
            const selected = activeId === video.id;

            return (
              <Box
                key={video.id}
                component="button"
                type="button"
                onClick={() => handleVideoChange(video.id)}
                aria-label={`Select ${video.title}`}
                aria-pressed={selected}
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: { xs: 1.3, md: 2 },
                  p: { xs: 1, md: 1.5 },
                  borderRadius: "14px",
                  border: selected
                    ? "1px solid rgba(94,230,173,.6)"
                    : "1px solid rgba(255,255,255,.1)",
                  background: selected
                    ? "rgba(94,230,173,.09)"
                    : "rgba(255,255,255,.035)",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all .25s ease",
                  "&:hover": {
                    borderColor: "#5ee6ad",
                    bgcolor: "rgba(94,230,173,.08)",
                    transform: {
                      xs: "none",
                      md: "translateY(-3px)",
                    },
                  },
                }}
              >
                {/* LANDSCAPE THUMBNAIL */}
                <Box
                  sx={{
                    position: "relative",
                    flexShrink: 0,
                    width: {
                      xs: 115,
                      sm: 145,
                      md: 180,
                    },
                    aspectRatio: "16 / 9",
                    overflow: "hidden",
                    borderRadius: "10px",
                    bgcolor: "#0c2740",
                  }}
                >
                  <Box
                    component="img"
                    src={video.poster}
                    alt={video.title}
                    sx={{
                      width: "100%",
                      height: "100%",
                      display: "block",
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />

                  {/* PLAY ICON */}
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      bgcolor: "rgba(0,0,0,.25)",
                    }}
                  >
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        bgcolor: selected
                          ? "#5ee6ad"
                          : "rgba(255,255,255,.95)",
                        color: "#06142c",
                        boxShadow:
                          "0 5px 15px rgba(0,0,0,.2)",
                      }}
                    >
                      <PlayArrowRoundedIcon
                        sx={{ fontSize: 24 }}
                      />
                    </Box>
                  </Box>
                </Box>

                {/* CARD TEXT */}
                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 10,
                      fontWeight: 800,
                      color: "#5ee6ad",
                      letterSpacing: ".08em",
                      mb: 0.5,
                    }}
                  >
                    PROJECT 0{index + 1}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#fff",
                      fontSize: { xs: 12, md: 15 },
                      fontWeight: 800,
                      lineHeight: 1.4,
                    }}
                  >
                    {video.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "rgba(255,255,255,.5)",
                      fontSize: { xs: 10, md: 11 },
                      mt: 0.4,
                    }}
                  >
                    {video.subtitle}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.4,
                      mt: 1,
                      color: "#5ee6ad",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      {selected
                        ? isPlaying
                          ? "Now Playing"
                          : "Selected Project"
                        : "Watch Video"}
                    </Typography>

                    <ArrowForwardRoundedIcon
                      sx={{ fontSize: 15 }}
                    />
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* FOOTER */}
        <Box
          sx={{
            maxWidth: 1100,
            mx: "auto",
            mt: 2.5,
            pt: 2,
            borderTop:
              "1px solid rgba(255,255,255,.08)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1.5,
          }}
        >
          <Typography
            sx={{
              color: "rgba(255,255,255,.5)",
              fontSize: 11,
            }}
          >
            © NetworkTen — Technology & Innovation
          </Typography>

          <Box
            component="a"
            href="https://www.networkten.in"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              color: "#5ee6ad",
              fontSize: 12,
              fontWeight: 700,
              textDecoration: "none",
              "&:hover": {
                color: "#fff",
              },
            }}
          >
            www.networkten.in
            <ArrowForwardRoundedIcon
              sx={{ fontSize: 16 }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
