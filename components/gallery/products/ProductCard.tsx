
"use client";

import { useEffect, useState } from "react";

import {
  Box,
  Typography,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
} from "@mui/material";

import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ImageNotSupportedOutlinedIcon from "@mui/icons-material/ImageNotSupportedOutlined";

import type { GalleryProduct } from "@/types/galleryProduct";

type Props = {
  product: GalleryProduct;
  categoryName: string;
  expanded?: boolean;
  onOpen: (product: GalleryProduct) => void;
};

export default function ProductCard({
  product,
  categoryName,
  expanded = false,
  onOpen,
}: Props) {
  const [imageFailed, setImageFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const [notification, setNotification] = useState<{
    message: string;
    success: boolean;
  } | null>(null);

  /* RESET PRODUCT STATE */

  useEffect(() => {
    setImageFailed(false);
    setCopied(false);
  }, [product.id, product.image]);

  /* RESET COPY ICON */

  useEffect(() => {
    if (!copied) return;

    const timer = window.setTimeout(() => {
      setCopied(false);
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [copied]);

  /* COPY PRODUCT LINK */

  const copyLink = async () => {
    const url = new URL(window.location.href);

    url.searchParams.set("product", String(product.id));
    url.hash = "our-products";

    try {
      await navigator.clipboard.writeText(url.toString());

      setCopied(true);

      setNotification({
        message: "Product link copied successfully",
        success: true,
      });
    } catch {
      setNotification({
        message: "Unable to copy product link",
        success: false,
      });
    }
  };

  return (
    <>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: "100%",

          minWidth: 0,
          minHeight: 0,

          p: 0,
          m: 0,

          bgcolor: "#FFFFFF",

          border: "1px solid #E9EDF1",
          borderRadius: "8px",

          overflow: "hidden",
          isolation: "isolate",
          boxSizing: "border-box",

          transition:
            "border-color .25s ease, box-shadow .25s ease",

          "@media (hover: hover)": {
            "&:hover": {
              borderColor: "#B9CF9F",
              boxShadow: "0 4px 16px rgba(16,32,72,.08)",
            },

            "&:hover .product-overlay": {
              opacity: 1,
              transform: "translateY(0)",
            },

            "&:hover .copy-link": {
              bgcolor: "#102048",
              color: "#FFFFFF",
            },
          },

          "& .product-trigger:focus-visible .product-overlay": {
            opacity: 1,
            transform: "translateY(0)",
          },

          "@media (prefers-reduced-motion: reduce)": {
            "& *": {
              transition: "none !important",
            },
          },
        }}
      >
        {/* PRODUCT IMAGE CONTAINER */}

        <Box
          component="button"
          type="button"
          className="product-trigger"
          onClick={() => onOpen(product)}
          aria-label={`View ${product.name}`}
          aria-expanded={expanded}
          sx={{
            position: "absolute",
            inset: 0,

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            width: "100%",
            height: "100%",

            padding: "0 !important",
            margin: "0 !important",

            border: "none",
            appearance: "none",

            background: "#FFFFFF",

            font: "inherit",
            textAlign: "left",

            cursor: "pointer",
            overflow: "hidden",

            "&:focus-visible": {
              outline: "2px solid #8BC53F",
              outlineOffset: "-2px",
            },
          }}
        >
          {/* COMPLETE PRODUCT IMAGE */}

          {!imageFailed ? (
            <Box
              component="img"
              src={product.image}
              alt={product.name}
              loading="lazy"
              decoding="async"
              draggable={false}
              onError={() => setImageFailed(true)}
              sx={{
                display: "block",

                width: "100% !important",
                height: "100% !important",

                maxWidth: "100%",
                maxHeight: "100%",

                padding: "0 !important",
                margin: "0 !important",

                border: "none",

                objectFit: "contain !important",
                objectPosition: "center",

                background: "#FFFFFF",
              }}
            />
          ) : (
            <Box
              sx={{
                width: "100%",
                height: "100%",

                display: "flex",
                flexDirection: "column",

                alignItems: "center",
                justifyContent: "center",

                gap: 0.7,

                bgcolor: "#F8FAFC",
                color: "#94A3B8",
              }}
            >
              <ImageNotSupportedOutlinedIcon
                sx={{ fontSize: 25 }}
              />

              <Typography sx={{ fontSize: 10 }}>
                Image unavailable
              </Typography>
            </Box>
          )}

          {/* PRODUCT DETAILS ON HOVER */}

          <Box
            className="product-overlay"
            sx={{
              position: "absolute",
              inset: 0,

              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",

              background:
                "linear-gradient(180deg, transparent 0%, rgba(10,22,45,.30) 30%, rgba(10,22,45,.94) 100%)",

              px: {
                xs: "10px",
                md: "13px",
              },

              pb: {
                xs: "10px",
                md: "13px",
              },

              pt: "34px",

              opacity: expanded ? 1 : 0,

              transform: expanded
                ? "translateY(0)"
                : "translateY(5px)",

              transition:
                "opacity .25s ease, transform .25s ease",

              pointerEvents: "none",
              overflow: "hidden",
            }}
          >
            {/* CATEGORY NAME */}

            <Typography
              sx={{
                color: "#B7DF88",

                fontSize: 9,
                fontWeight: 750,

                letterSpacing: 0.8,
                textTransform: "uppercase",

                lineHeight: 1.4,
                mb: 0.5,
              }}
            >
              {categoryName}
            </Typography>

            {/* PRODUCT NAME */}

            <Typography
              sx={{
                color: "#FFFFFF",

                fontSize: {
                  xs: 11,
                  md: 13,
                },

                fontWeight: 750,
                lineHeight: 1.35,

                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: 2,

                overflow: "hidden",
              }}
            >
              {product.name}
            </Typography>

            {/* PRODUCT DESCRIPTION */}

            <Typography
              sx={{
                color: "#E1E7F0",

                fontSize: {
                  xs: 10,
                  md: 11,
                },

                lineHeight: 1.5,
                mt: 0.6,

                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: 2,

                overflow: "hidden",
              }}
            >
              {product.description}
            </Typography>

            {/* GREEN ACCENT */}

            <Box
              sx={{
                width: 22,
                height: 2,

                bgcolor: "#8BC53F",
                borderRadius: "2px",

                mt: 1,
                flexShrink: 0,
              }}
            />
          </Box>
        </Box>

        {/* COPY PRODUCT LINK */}

        <Tooltip
          title={copied ? "Link Copied" : "Copy Link"}
          placement="left"
          arrow
        >
          <IconButton
            className="copy-link"
            onClick={copyLink}
            aria-label={`Copy link for ${product.name}`}
            sx={{
              position: "absolute",

              top: 7,
              right: 7,

              zIndex: 5,

              width: 28,
              height: 28,

              p: 0,

              bgcolor: "rgba(255,255,255,.96)",

              color: copied
                ? "#639D31"
                : "#102048",

              borderRadius: "6px",

              border: "1px solid #E8EDF2",

              boxShadow:
                "0 2px 8px rgba(16,32,72,.08)",

              transition: "all .2s ease",

              "&:hover": {
                bgcolor: "#102048",
                color: "#FFFFFF",
              },
            }}
          >
            {copied ? (
              <CheckRoundedIcon
                sx={{ fontSize: 15 }}
              />
            ) : (
              <LinkRoundedIcon
                sx={{ fontSize: 17 }}
              />
            )}
          </IconButton>
        </Tooltip>
      </Box>

      {/* COPY LINK NOTIFICATION */}

      <Snackbar
        open={Boolean(notification)}
        autoHideDuration={2200}
        onClose={() => setNotification(null)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Alert
          severity={
            notification?.success
              ? "success"
              : "warning"
          }
          variant="filled"
          onClose={() => setNotification(null)}
          sx={{
            borderRadius: "7px",
            fontSize: 12,
          }}
        >
          {notification?.message}
        </Alert>
      </Snackbar>
    </>
  );
}
