"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Box,
  Button,
  Container,
  Typography,
  TextField,
  InputAdornment,
} from "@mui/material";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import CollectionsRoundedIcon from "@mui/icons-material/CollectionsRounded";

import GalleryCard from "./GalleryCard";
import ProjectDialog from "./ProjectDialog";

// NEW PRODUCT SECTION
import ProductsSection from "./products/ProductsSection";

import {
  galleryCategories,
  galleryProjects,
} from "@/data/galleryData";

import type {
  GalleryCategory,
  GalleryProject,
} from "@/types/gallery";

type Filter = GalleryCategory | "all";

export default function GalleryPage() {
  const router = useRouter();

  const [category, setCategory] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(12);
  const [selected, setSelected] =
    useState<GalleryProject | null>(null);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return galleryProjects.filter((project) => {
      const categoryMatch =
        category === "all" ||
        project.category === category;

      const searchMatch = [
        project.title,
        project.description,
        project.category,
        project.location || "",
        ...(project.services || []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(search);

      return categoryMatch && searchMatch;
    });
  }, [category, query]);

  const totalMedia = galleryProjects.reduce(
    (sum, project) => sum + project.media.length,
    0
  );

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <Box
      sx={{
        bgcolor: "#F8FAFC",
        minHeight: "100vh",
      }}
    >
      {/* COMPACT PREMIUM HEADER */}
      <Box
        sx={{
          bgcolor: "#0D1C36",
          color: "#fff",
          backgroundImage:
            "radial-gradient(ellipse at 90% 0%,rgba(139,197,63,.12),transparent 45%),linear-gradient(115deg,#0D1C36,#172E50)",
          pt: { xs: 2.5, md: 3.5 },
          pb: { xs: 4, md: 5 },
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: { xs: 3, md: 3.5 },
            }}
          >
            <Button
              onClick={handleBack}
              startIcon={<ArrowBackRoundedIcon />}
              sx={{
                border: "1px solid rgba(255,255,255,.2)",
                borderRadius: "7px",
                color: "#E0E8F2",
                px: 1.8,
                py: 0.7,
                textTransform: "none",
                fontWeight: 700,
                fontSize: 11,
                "&:hover": {
                  bgcolor: "rgba(255,255,255,.08)",
                },
              }}
            >
              Back
            </Button>

            <Typography
              sx={{
                fontSize: 10,
                letterSpacing: 2,
                fontWeight: 800,
                color: "#A4D56A",
              }}
            >
              NETWORKTEN / PORTFOLIO
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                md: "row",
              },
              alignItems: {
                xs: "flex-start",
                md: "end",
              },
              justifyContent: "space-between",
              gap: 3,
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 10,
                  fontWeight: 900,
                  letterSpacing: 2.3,
                  color: "#A2D86B",
                  mb: 1,
                }}
              >
                OUR EXPERTISE IN ACTION
              </Typography>

              <Typography
                component="h1"
                sx={{
                  fontSize: {
                    xs: 33,
                    sm: 42,
                    md: 51,
                  },
                  fontWeight: 900,
                  letterSpacing: "-1.8px",
                  lineHeight: 1.1,
                }}
              >
                Project{" "}
                <Box
                  component="span"
                  sx={{
                    color: "#9BD45B",
                  }}
                >
                  Gallery.
                </Box>
              </Typography>

              <Typography
                sx={{
                  mt: 1.4,
                  color: "#B9C8DA",
                  fontSize: 13,
                  lineHeight: 1.8,
                  maxWidth: 590,
                }}
              >
                Discover our installations, integrated
                technologies and engineered spaces through
                carefully curated project photographs and
                videos.
              </Typography>
            </Box>

            {/* SMALL HEADER STATS */}
            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                flexShrink: 0,
              }}
            >
              {[
                {
                  value: galleryProjects.length,
                  label: "Projects",
                },
                {
                  value: galleryCategories.length - 1,
                  label: "Categories",
                },
                {
                  value: totalMedia,
                  label: "Media",
                },
              ].map((item) => (
                <Box
                  key={item.label}
                  sx={{
                    minWidth: {
                      xs: 80,
                      sm: 100,
                    },
                    px: 2,
                    py: 1.4,
                    borderRadius: "10px",
                    border:
                      "1px solid rgba(255,255,255,.13)",
                    bgcolor:
                      "rgba(255,255,255,.035)",
                    textAlign: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 25,
                      fontWeight: 900,
                      color: "#fff",
                      lineHeight: 1.2,
                    }}
                  >
                    {item.value}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 10,
                      color: "#B7C5D7",
                      mt: 0.4,
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* =========================================
          NEW SECTION: OUR PRODUCTS AVAILABLE
          ========================================= */}

      <ProductsSection />

      {/* =========================================
          EXISTING MAIN GALLERY - UNCHANGED
          ========================================= */}

      <Container
        maxWidth="xl"
        sx={{
          pt: { xs: 3, md: 4 },
          pb: { xs: 6, md: 8 },
        }}
      >
        {/* HEADING */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            mb: 2.5,
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "#79AD3A",
                fontSize: 10,
                fontWeight: 900,
                letterSpacing: 2,
                mb: 0.6,
              }}
            >
              EXPLORE OUR WORK
            </Typography>

            <Typography
              component="h2"
              sx={{
                color: "#122442",
                fontSize: {
                  xs: 23,
                  md: 29,
                },
                fontWeight: 900,
                letterSpacing: "-.7px",
              }}
            >
              Selected Projects
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.8,
              color: "#7D8B9E",
            }}
          >
            <GridViewRoundedIcon
              sx={{
                fontSize: 17,
              }}
            />

            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 800,
              }}
            >
              {filtered.length} RESULTS
            </Typography>
          </Box>
        </Box>

        {/* FILTER BAR */}
        <Box
          sx={{
            bgcolor: "#fff",
            border: "1px solid #E6EBF1",
            borderRadius: "13px",
            p: 1.5,
            mb: 3,
            display: "flex",
            flexDirection: {
              xs: "column",
              lg: "row",
            },
            alignItems: {
              xs: "stretch",
              lg: "center",
            },
            justifyContent: "space-between",
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              minWidth: 0,
            }}
          >
            <TuneRoundedIcon
              sx={{
                fontSize: 18,
                color: "#8291A3",
                flexShrink: 0,
                display: {
                  xs: "none",
                  sm: "block",
                },
              }}
            />

            <Box
              sx={{
                display: "flex",
                gap: 0.8,
                overflowX: "auto",
                pb: 0.4,
                scrollbarWidth: "thin",
              }}
            >
              {galleryCategories.map((item) => {
                const active =
                  category === item.id;

                return (
                  <Button
                    key={item.id}
                    onClick={() => {
                      setCategory(item.id);
                      setVisible(12);
                    }}
                    aria-pressed={active}
                    sx={{
                      flexShrink: 0,
                      whiteSpace: "nowrap",
                      px: 1.8,
                      py: 0.85,
                      borderRadius: "7px",
                      bgcolor: active
                        ? "#142747"
                        : "#F5F7FA",
                      color: active
                        ? "#fff"
                        : "#617188",
                      textTransform: "none",
                      fontSize: 11,
                      fontWeight: 800,
                      "&:hover": {
                        bgcolor: active
                          ? "#142747"
                          : "#EAF4DF",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>
          </Box>

          <TextField
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(12);
            }}
            placeholder="Search projects..."
            size="small"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon
                      sx={{
                        fontSize: 19,
                        color: "#8B98A9",
                      }}
                    />
                  </InputAdornment>
                ),
              },
              htmlInput: {
                "aria-label": "Search projects",
              },
            }}
            sx={{
              width: {
                xs: "100%",
                lg: 230,
              },
              flexShrink: 0,
              "& .MuiOutlinedInput-root": {
                bgcolor: "#F8FAFC",
                borderRadius: "7px",
                fontSize: 12,
              },
            }}
          />
        </Box>

        {/* RESPONSIVE 4-COLUMN GRID */}
        {filtered.length ? (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2,minmax(0,1fr))",
                md: "repeat(3,minmax(0,1fr))",
                xl: "repeat(4,minmax(0,1fr))",
              },
              gap: {
                xs: 2,
                md: 2.3,
              },
            }}
          >
            {filtered
              .slice(0, visible)
              .map((project, index) => (
                <GalleryCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={setSelected}
                />
              ))}
          </Box>
        ) : (
          <Box
            sx={{
              py: 8,
              textAlign: "center",
              border: "1px dashed #CBD5E1",
              borderRadius: "12px",
              bgcolor: "#fff",
            }}
          >
            <CollectionsRoundedIcon
              sx={{
                fontSize: 38,
                color: "#9AABC0",
              }}
            />

            <Typography
              sx={{
                mt: 1,
                fontWeight: 800,
                color: "#142747",
              }}
            >
              No matching projects
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: 12,
                color: "#8291A3",
              }}
            >
              Try another category or search term.
            </Typography>

            <Button
              onClick={() => {
                setCategory("all");
                setQuery("");
                setVisible(12);
              }}
              sx={{
                mt: 2,
                color: "#60972A",
                textTransform: "none",
              }}
            >
              Reset Filters
            </Button>
          </Box>
        )}

        {/* LOAD MORE */}
        {visible < filtered.length && (
          <Box
            sx={{
              textAlign: "center",
              mt: 4,
            }}
          >
            <Button
              onClick={() =>
                setVisible((v) => v + 12)
              }
              sx={{
                border: "1px solid #D7E0E9",
                borderRadius: "8px",
                px: 3.5,
                py: 1.2,
                color: "#142747",
                bgcolor: "#fff",
                textTransform: "none",
                fontWeight: 800,
                fontSize: 12,
                "&:hover": {
                  bgcolor: "#EFF5E8",
                },
              }}
            >
              Load More Projects
            </Button>
          </Box>
        )}
      </Container>

      {/* PREMIUM CTA */}
      <Box
        sx={{
          bgcolor: "#102048",
          py: {
            xs: 3.5,
            md: 4,
          },
          color: "#fff",
        }}
      >
        <Container
          maxWidth="xl"
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            justifyContent: "space-between",
            alignItems: {
              xs: "flex-start",
              md: "center",
            },
            gap: 2,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: {
                  xs: 22,
                  md: 27,
                },
                fontWeight: 900,
              }}
            >
              Let's build your next project.
            </Typography>

            <Typography
              sx={{
                fontSize: 12,
                color: "#C0CDDE",
                mt: 0.7,
              }}
            >
              Integrated IT, networking,
              audiovisual and infrastructure
              solutions for your business.
            </Typography>
          </Box>

          <Button
            href="/contact"
            endIcon={
              <ArrowOutwardRoundedIcon />
            }
            sx={{
              bgcolor: "#8BC53F",
              color: "#102048",
              textTransform: "none",
              borderRadius: "8px",
              fontWeight: 900,
              px: 3,
              py: 1.2,
              "&:hover": {
                bgcolor: "#A9DC6D",
              },
            }}
          >
            Discuss Your Requirement
          </Button>
        </Container>
      </Box>

      {/* EXISTING PROJECT POPUP - UNCHANGED */}
      <ProjectDialog
        project={selected}
        onClose={() => setSelected(null)}
      />
    </Box>
  );
}