
"use client";

import { Box, Typography } from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import ImageNotSupportedOutlinedIcon from "@mui/icons-material/ImageNotSupportedOutlined";
import { useState } from "react";
import type { GalleryProduct } from "@/types/galleryProduct";

type Props = {
  product: GalleryProduct;
  categoryName: string;
  onOpen: (product: GalleryProduct) => void;
};

export default function ProductCard({
  product,
  categoryName,
  onOpen,
}: Props) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Box
      component="button"
      type="button"
      onClick={() => onOpen(product)}
      aria-label={`View ${product.name}`}
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        p: 0,
        font: "inherit",
        textAlign: "left",
        cursor: "pointer",
        bgcolor: "#fff",
        border: "1px solid #E5EAF0",
        borderRadius: "15px",
        overflow: "hidden",
        boxShadow: "0 3px 16px rgba(15,32,57,.035)",
        transition: "transform .3s, box-shadow .3s, border-color .3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 18px 38px rgba(15,32,57,.12)",
          borderColor: "#C7DCA9",
        },
        "&:hover .product-photo": {
          transform: "scale(1.07)",
        },
        "&:hover .product-action": {
          bgcolor: "#8BC53F",
          color: "#102048",
        },
        "&:focus-visible": {
          outline: "3px solid #8BC53F",
          outlineOffset: 3,
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: "1.38",
          bgcolor: "#F4F7FA",
          overflow: "hidden",
          display: "grid",
          placeItems: "center",
        }}
      >
        {!imageFailed ? (
          <Box
            component="img"
            className="product-photo"
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            sx={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "contain",
              p: 2,
              transition: "transform .5s ease",
            }}
          />
        ) : (
          <Box sx={{ textAlign: "center", color: "#94A3B8" }}>
            <ImageNotSupportedOutlinedIcon sx={{ fontSize: 32 }} />
            <Typography sx={{ fontSize: 11, mt: 1 }}>
              Add product image
            </Typography>
          </Box>
        )}

        <Box
          sx={{
            position: "absolute",
            left: 11,
            top: 11,
            px: 1.1,
            py: .55,
            borderRadius: "6px",
            bgcolor: "rgba(255,255,255,.96)",
            border: "1px solid #E8EDF2",
            color: "#53667D",
            fontSize: 10,
            fontWeight: 800,
            maxWidth: "calc(100% - 22px)",
          }}
        >
          {categoryName}
        </Box>

        {product.badge && (
          <Box
            sx={{
              position: "absolute",
              bottom: 10,
              left: 11,
              bgcolor: "#102048",
              color: "#fff",
              px: 1,
              py: .45,
              borderRadius: "5px",
              fontSize: 9,
              fontWeight: 800,
            }}
          >
            {product.badge}
          </Box>
        )}
      </Box>

      <Box
        sx={{
          p: 1.7,
          width: "100%",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: 13, md: 14 },
            fontWeight: 850,
            color: "#142440",
            lineHeight: 1.45,
            minHeight: 40,
          }}
        >
          {product.name}
        </Typography>

        <Typography
          sx={{
            mt: .6,
            fontSize: 11,
            color: "#7B899B",
            lineHeight: 1.6,
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
            overflow: "hidden",
            minHeight: 35,
          }}
        >
          {product.description}
        </Typography>

        <Box
          sx={{
            mt: 1.5,
            pt: 1.2,
            borderTop: "1px solid #EDF0F4",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 800,
              color: "#477D23",
            }}
          >
            View Details
          </Typography>

          <Box
            className="product-action"
            sx={{
              width: 29,
              height: 29,
              borderRadius: "8px",
              bgcolor: "#EDF4E7",
              color: "#5D962C",
              display: "grid",
              placeItems: "center",
              transition: "all .25s",
            }}
          >
            <ArrowOutwardRoundedIcon sx={{ fontSize: 18 }} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
