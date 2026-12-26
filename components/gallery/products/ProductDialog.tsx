
"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  IconButton,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import type { GalleryProduct } from "@/types/galleryProduct";

type Props = {
  product: GalleryProduct | null;
  categoryName: string;
  onClose: () => void;
};

export default function ProductDialog({
  product,
  categoryName,
  onClose,
}: Props) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
  }, [product?.id]);

  const images = product
    ? Array.from(new Set([product.image, ...(product.images || [])]))
    : [];

  const isVideo = active === images.length && Boolean(product?.video);

  return (
    <Dialog
      open={Boolean(product)}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: { xs: "12px", md: "18px" },
            m: { xs: 1, md: 2 },
            maxHeight: "92dvh",
            overflow: "hidden",
            bgcolor: "#fff",
          },
        },
      }}
    >
      {product && (
        <Box sx={{ overflowY: "auto" }}>
          <Box
            sx={{
              px: 2.5,
              py: 1.4,
              borderBottom: "1px solid #E9EDF2",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Button
              onClick={onClose}
              startIcon={<ArrowBackRoundedIcon />}
              sx={{
                color: "#64748B",
                fontSize: 11,
                textTransform: "none",
                fontWeight: 800,
              }}
            >
              Back to Products
            </Button>

            <IconButton
              onClick={onClose}
              aria-label="Close product"
              sx={{ bgcolor: "#F1F4F8", width: 33, height: 33 }}
            >
              <CloseRoundedIcon fontSize="small" />
            </IconButton>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "1.1fr 1fr",
              },
            }}
          >
            <Box sx={{ bgcolor: "#F5F7FA", p: 2.5, minWidth: 0 }}>
              <Box
                sx={{
                  aspectRatio: "1.2",
                  bgcolor: "#fff",
                  border: "1px solid #E7EBF1",
                  borderRadius: "12px",
                  overflow: "hidden",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                {isVideo ? (
                  <Box
                    component="video"
                    key={product.video}
                    src={product.video}
                    controls
                    playsInline
                    preload="metadata"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      bgcolor: "#08152D",
                    }}
                  />
                ) : (
                  <Box
                    component="img"
                    src={images[active] || product.image}
                    alt={product.name}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      p: 2,
                    }}
                  />
                )}
              </Box>

              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  overflowX: "auto",
                  mt: 1.5,
                  pb: .5,
                }}
              >
                {images.map((src, index) => (
                  <Box
                    component="button"
                    type="button"
                    key={src}
                    onClick={() => setActive(index)}
                    aria-label={`View product image ${index + 1}`}
                    sx={{
                      width: 75,
                      height: 62,
                      flexShrink: 0,
                      p: .5,
                      bgcolor: "#fff",
                      borderRadius: "7px",
                      border:
                        active === index
                          ? "2px solid #8BC53F"
                          : "1px solid #DFE5EC",
                      cursor: "pointer",
                    }}
                  >
                    <Box
                      component="img"
                      src={src}
                      alt=""
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </Box>
                ))}

                {product.video && (
                  <Box
                    component="button"
                    type="button"
                    onClick={() => setActive(images.length)}
                    sx={{
                      width: 75,
                      height: 62,
                      flexShrink: 0,
                      bgcolor: "#102048",
                      color: "#fff",
                      borderRadius: "7px",
                      border:
                        isVideo
                          ? "2px solid #8BC53F"
                          : "2px solid transparent",
                      fontSize: 11,
                      fontWeight: 800,
                      cursor: "pointer",
                    }}
                  >
                    Play Video
                  </Box>
                )}
              </Box>
            </Box>

            <Box
              sx={{
                p: { xs: 2.5, md: 3.5 },
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                sx={{
                  fontSize: 10,
                  fontWeight: 900,
                  letterSpacing: 1.8,
                  color: "#7EAF40",
                  mb: 1.2,
                }}
              >
                NETWORKTEN / {categoryName.toUpperCase()}
              </Typography>

              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: 22, md: 29 },
                  fontWeight: 900,
                  color: "#102048",
                  letterSpacing: "-.7px",
                  lineHeight: 1.25,
                }}
              >
                {product.name}
              </Typography>

              <Typography
                sx={{
                  mt: 2,
                  color: "#64748B",
                  fontSize: 13,
                  lineHeight: 1.85,
                }}
              >
                {product.description}
              </Typography>

              {Boolean(product.features?.length) && (
                <Box sx={{ mt: 3 }}>
                  <Typography
                    sx={{
                      color: "#102048",
                      fontSize: 11,
                      fontWeight: 900,
                      letterSpacing: 1,
                      mb: 1.5,
                    }}
                  >
                    KEY FEATURES
                  </Typography>

                  {product.features?.map((feature) => (
                    <Box
                      key={feature}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1.2,
                      }}
                    >
                      <CheckCircleOutlineRoundedIcon
                        sx={{ fontSize: 18, color: "#83B940" }}
                      />
                      <Typography
                        sx={{ fontSize: 12, color: "#58687F" }}
                      >
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}

              <Box sx={{ flex: 1, minHeight: 24 }} />

              <Button
                href={`/contact?product=${encodeURIComponent(product.name)}`}
                endIcon={<ArrowOutwardRoundedIcon />}
                sx={{
                  bgcolor: "#102048",
                  color: "#fff",
                  borderRadius: "9px",
                  textTransform: "none",
                  fontWeight: 800,
                  py: 1.3,
                  mt: 2,
                  "&:hover": { bgcolor: "#263E63" },
                }}
              >
                Enquire About This Product
              </Button>
            </Box>
          </Box>
        </Box>
      )}
    </Dialog>
  );
}
