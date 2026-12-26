
"use client";

import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Container,
  FormControl,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";

import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import {
  galleryProducts,
  productCategories,
} from "@/data/galleryProducts";

import type {
  GalleryProduct,
  ProductCategory,
} from "@/types/galleryProduct";

import ProductCard from "./ProductCard";
import ProductDialog from "./ProductDialog";

type Filter = ProductCategory | "all";

const INITIAL_VISIBLE = 8;

export default function ProductsSection() {
  const [category, setCategory] = useState<Filter>("all");
  const [visible, setVisible] = useState(INITIAL_VISIBLE);
  const [selected, setSelected] = useState<GalleryProduct | null>(null);

  const products = useMemo(
    () =>
      category === "all"
        ? galleryProducts
        : galleryProducts.filter((p) => p.category === category),
    [category]
  );

  const categoryName = (id: ProductCategory) =>
    productCategories.find((item) => item.id === id)?.label ?? id;

  const changeCategory = (next: Filter) => {
    setCategory(next);
    setVisible(INITIAL_VISIBLE);
    setSelected(null);
  };

  const selectedCategoryName = selected
    ? categoryName(selected.category)
    : "";

  return (
    <Box
      component="section"
      id="our-products"
      sx={{
        bgcolor: "#fff",
        borderBottom: "1px solid #E7EBF0",
        py: { xs: 4, md: 5 },
        scrollMarginTop: "90px",
      }}
    >
      <Container maxWidth="xl">
        {/* SECTION HEADER */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "stretch", md: "end" },
            gap: 2,
            mb: 3,
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: .8,
              }}
            >
              <Box
                sx={{
                  width: 26,
                  height: 26,
                  borderRadius: "7px",
                  bgcolor: "#EDF5E4",
                  color: "#6B9C32",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Inventory2OutlinedIcon sx={{ fontSize: 16 }} />
              </Box>

              <Typography
                sx={{
                  fontSize: 10,
                  fontWeight: 900,
                  color: "#78A93A",
                  letterSpacing: 2,
                }}
              >
                EXPLORE OUR SOLUTIONS
              </Typography>
            </Box>

            <Typography
              component="h2"
              sx={{
                fontSize: { xs: 26, md: 34 },
                fontWeight: 900,
                color: "#102048",
                letterSpacing: "-1px",
                lineHeight: 1.2,
              }}
            >
              Our Products{" "}
              <Box component="span" sx={{ color: "#83B83D" }}>
                Available
              </Box>
            </Typography>

            <Typography
              sx={{
                mt: .8,
                fontSize: 12.5,
                color: "#7B899B",
                maxWidth: 620,
                lineHeight: 1.7,
              }}
            >
              Explore networking, surveillance, audiovisual,
              display and infrastructure products by category.
              Select a product to view its details.
            </Typography>
          </Box>

          {/* CATEGORY DROPDOWN */}
          <Box sx={{ width: { xs: "100%", md: 285 } }}>
            <Typography
              sx={{
                fontSize: 10,
                color: "#64748B",
                fontWeight: 800,
                mb: .7,
                letterSpacing: .5,
              }}
            >
              SELECT PRODUCT CATEGORY
            </Typography>

            <FormControl fullWidth size="small">
              <Select
                value={category}
                onChange={(event) =>
                  changeCategory(event.target.value as Filter)
                }
                IconComponent={KeyboardArrowDownRoundedIcon}
                inputProps={{ "aria-label": "Product category" }}
                sx={{
                  bgcolor: "#F8FAFC",
                  borderRadius: "9px",
                  fontSize: 12,
                  fontWeight: 800,
                  color: "#102048",
                  height: 44,
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#DCE4EC",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#8BC53F",
                  },
                }}
              >
                <MenuItem value="all">
                  All Products ({galleryProducts.length})
                </MenuItem>

                {productCategories.map((item) => {
                  const count = galleryProducts.filter(
                    (product) => product.category === item.id
                  ).length;

                  return (
                    <MenuItem key={item.id} value={item.id}>
                      {item.label} ({count})
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>
          </Box>
        </Box>

        {/* CATEGORY SUMMARY */}
        <Box
          sx={{
            display: "flex",
            gap: 1,
            overflowX: "auto",
            scrollbarWidth: "thin",
            pb: 1.5,
            mb: 1.5,
          }}
        >
          <Button
            onClick={() => changeCategory("all")}
            aria-pressed={category === "all"}
            sx={{
              flexShrink: 0,
              bgcolor: category === "all" ? "#102048" : "#F4F7FA",
              color: category === "all" ? "#fff" : "#65758B",
              textTransform: "none",
              borderRadius: "8px",
              px: 1.7,
              fontSize: 11,
              fontWeight: 800,
              "&:hover": {
                bgcolor: category === "all" ? "#102048" : "#E9F3E0",
              },
            }}
          >
            All Products
          </Button>

          {productCategories.map((item) => (
            <Button
              key={item.id}
              onClick={() => changeCategory(item.id)}
              aria-pressed={category === item.id}
              sx={{
                flexShrink: 0,
                bgcolor:
                  category === item.id ? "#102048" : "#F4F7FA",
                color:
                  category === item.id ? "#fff" : "#65758B",
                textTransform: "none",
                borderRadius: "8px",
                px: 1.7,
                fontSize: 11,
                fontWeight: 800,
                whiteSpace: "nowrap",
                "&:hover": {
                  bgcolor:
                    category === item.id ? "#102048" : "#E9F3E0",
                },
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>

        {/* PRODUCT COUNT */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            mb: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 800,
              color: "#102048",
            }}
          >
            {category === "all"
              ? "All Product Categories"
              : categoryName(category)}
          </Typography>

          <Typography
            sx={{
              fontSize: 11,
              color: "#8492A5",
              fontWeight: 700,
            }}
          >
            {products.length} Products
          </Typography>
        </Box>

        {/* PRODUCT GRID */}
        {products.length > 0 ? (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2,minmax(0,1fr))",
                sm: "repeat(3,minmax(0,1fr))",
                lg: "repeat(4,minmax(0,1fr))",
                xl: "repeat(5,minmax(0,1fr))",
              },
              gap: { xs: 1.2, sm: 1.7, md: 2 },
            }}
          >
            {products.slice(0, visible).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={categoryName(product.category)}
                onOpen={setSelected}
              />
            ))}
          </Box>
        ) : (
          <Box
            sx={{
              border: "1px dashed #D7E0E9",
              bgcolor: "#FAFBFD",
              borderRadius: "12px",
              textAlign: "center",
              py: 6,
            }}
          >
            <Typography sx={{ color: "#64748B", fontSize: 13 }}>
              No products have been added to this category yet.
            </Typography>
          </Box>
        )}

        {/* LOAD MORE */}
        {visible < products.length && (
          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Button
              onClick={() => setVisible((v) => v + 8)}
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                border: "1px solid #DCE4EC",
                borderRadius: "8px",
                bgcolor: "#fff",
                color: "#102048",
                px: 3,
                py: 1,
                fontSize: 12,
                fontWeight: 800,
                textTransform: "none",
              }}
            >
              View More Products
            </Button>
          </Box>
        )}

        {/* PRODUCT DETAILS */}
        <ProductDialog
          product={selected}
          categoryName={selectedCategoryName}
          onClose={() => setSelected(null)}
        />
      </Container>
    </Box>
  );
}
