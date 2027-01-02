
"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Box,
  Button,
  Container,
  Typography,
} from "@mui/material";

import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";

import {
  galleryProducts,
  productCategories,
} from "@/data/galleryProducts";

import type {
  GalleryProduct,
  ProductCategory,
} from "@/types/galleryProduct";

import ProductCard from "./ProductCard";

/* ==========================================
   TYPES AND CONSTANTS
   ========================================== */

type Filter = ProductCategory | "all";

const INITIAL_VISIBLE = 14;
const LOAD_MORE_COUNT = 14;

/* ==========================================
   PRODUCT LAYOUT FROM DATA FILE
   ========================================== */

function getProductLayout(
  product: GalleryProduct
) {
  const layout = product.layout || "normal";

  switch (layout) {
    case "wide":
      return {
        gridColumn: {
          xs: "span 2",
          sm: "span 2",
          md: "span 2",
        },

        gridRow: "span 1",
      };

    case "tall":
      return {
        gridColumn: "span 1",

        gridRow: {
          xs: "span 1",
          sm: "span 2",
          md: "span 2",
        },
      };

    case "large":
      return {
        gridColumn: {
          xs: "span 2",
          sm: "span 2",
          md: "span 2",
        },

        gridRow: {
          xs: "span 1",
          sm: "span 2",
          md: "span 2",
        },
      };

    default:
      return {
        gridColumn: "span 1",
        gridRow: "span 1",
      };
  }
}

/* ==========================================
   MAIN PRODUCTS COMPONENT
   ========================================== */

export default function ProductsSection() {
  const [category, setCategory] =
    useState<Filter>("all");

  const [visible, setVisible] =
    useState(INITIAL_VISIBLE);

  const [expandedId, setExpandedId] =
    useState<string | null>(null);

  const [sharedProductId, setSharedProductId] =
    useState<string | null>(null);

  /* ==========================================
     FILTER PRODUCTS BY CATEGORY
     ========================================== */

  const products = useMemo(() => {
    if (category === "all") {
      return galleryProducts;
    }

    return galleryProducts.filter(
      (product) =>
        product.category === category
    );
  }, [category]);

  /* ==========================================
     GET CATEGORY NAME
     ========================================== */

  const categoryName = (
    id: ProductCategory
  ) => {
    return (
      productCategories.find(
        (item) => item.id === id
      )?.label ?? id
    );
  };

  /* ==========================================
     OPEN SHARED PRODUCT LINK
     ========================================== */

  useEffect(() => {
    const syncProductFromUrl = () => {
      const params = new URLSearchParams(
        window.location.search
      );

      const productId = params.get("product");

      if (!productId) {
        setExpandedId(null);
        setSharedProductId(null);
        return;
      }

      const matchedProduct =
        galleryProducts.find(
          (product) =>
            String(product.id) === productId
        );

      if (!matchedProduct) {
        setExpandedId(null);
        setSharedProductId(null);
        return;
      }

      setCategory(matchedProduct.category);

      setExpandedId(
        String(matchedProduct.id)
      );

      setSharedProductId(
        String(matchedProduct.id)
      );

      const categoryProducts =
        galleryProducts.filter(
          (product) =>
            product.category ===
            matchedProduct.category
        );

      const index =
        categoryProducts.findIndex(
          (product) =>
            String(product.id) === productId
        );

      setVisible(
        Math.max(
          INITIAL_VISIBLE,
          index + 1
        )
      );
    };

    syncProductFromUrl();

    window.addEventListener(
      "popstate",
      syncProductFromUrl
    );

    return () => {
      window.removeEventListener(
        "popstate",
        syncProductFromUrl
      );
    };
  }, []);

  /* ==========================================
     SCROLL TO SHARED PRODUCT
     ========================================== */

  useEffect(() => {
    if (!sharedProductId) return;

    const frame =
      window.requestAnimationFrame(() => {
        document
          .getElementById(
            `product-${sharedProductId}`
          )
          ?.scrollIntoView({
            behavior: "auto",
            block: "center",
          });

        setSharedProductId(null);
      });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [
    sharedProductId,
    category,
    visible,
  ]);

  /* ==========================================
     UPDATE PRODUCT URL
     ========================================== */

  const updateProductUrl = (
    productId: string | null
  ) => {
    const url = new URL(
      window.location.href
    );

    if (productId) {
      url.searchParams.set(
        "product",
        productId
      );

      url.hash = "our-products";
    } else {
      url.searchParams.delete("product");
    }

    window.history.replaceState(
      window.history.state,
      "",
      url.toString()
    );
  };

  /* ==========================================
     CATEGORY CHANGE
     ========================================== */

  const changeCategory = (
    next: Filter
  ) => {
    setCategory(next);
    setVisible(INITIAL_VISIBLE);

    setExpandedId(null);
    setSharedProductId(null);

    updateProductUrl(null);
  };

  /* ==========================================
     SHOW PRODUCT DETAILS
     ========================================== */

  const openProduct = (
    product: GalleryProduct
  ) => {
    const id = String(product.id);

    const nextId =
      expandedId === id
        ? null
        : id;

    setExpandedId(nextId);
    updateProductUrl(nextId);
  };

  /* ==========================================
     CATEGORY BUTTON STYLE
     ========================================== */

  const categoryStyle = (
    active: boolean
  ) => ({
    position: "relative",

    minWidth: "auto",
    minHeight: 34,

    flexShrink: 0,

    px: {
      xs: 1.5,
      md: 2,
    },

    py: 0.6,

    bgcolor: active
      ? "#102048"
      : "transparent",

    color: active
      ? "#FFFFFF"
      : "#627187",

    borderRadius: "6px",

    fontSize: {
      xs: 11,
      md: 12,
    },

    fontWeight: active
      ? 750
      : 600,

    textTransform: "none" as const,
    whiteSpace: "nowrap" as const,

    transition: "all .2s ease",

    "&:hover": {
      bgcolor: active
        ? "#102048"
        : "#EDF4E7",

      color: active
        ? "#FFFFFF"
        : "#102048",
    },

    "&:focus-visible": {
      outline: "2px solid #8BC53F",
      outlineOffset: "-2px",
    },
  });

  return (
    <Box
      component="section"
      id="our-products"
      sx={{
        position: "relative",

        width: "100%",

        bgcolor: "#FFFFFF",

        py: {
          xs: 2.5,
          md: 3,
        },

        borderBottom:
          "1px solid #E9EDF1",

        scrollMarginTop: "95px",
      }}
    >
      <Container
        maxWidth="xl"
        disableGutters
        sx={{
          px: {
            xs: 1.5,
            sm: 2,
            md: 3,
            lg: 4,
          },
        }}
      >
        {/* ======================================
            SECTION HEADER
            ====================================== */}

        <Box
          sx={{
            display: "flex",

            flexDirection: {
              xs: "column",
              lg: "row",
            },

            alignItems: {
              xs: "flex-start",
              lg: "center",
            },

            justifyContent: "space-between",

            gap: 1.5,
            mb: 2,
          }}
        >
          {/* SECTION TITLE */}

          <Box sx={{ flexShrink: 0 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",

                gap: 0.8,
                mb: 0.6,
              }}
            >
              <Box
                sx={{
                  width: 20,
                  height: 2,

                  bgcolor: "#8BC53F",
                  borderRadius: "2px",
                }}
              />

              <Typography
                sx={{
                  color: "#79A83C",

                  fontSize: 9,
                  fontWeight: 750,

                  letterSpacing: 1.6,
                }}
              >
                EXPLORE OUR COLLECTION
              </Typography>
            </Box>

            <Typography
              component="h2"
              sx={{
                color: "#102048",

                fontSize: {
                  xs: 23,
                  sm: 26,
                  md: 28,
                },

                fontWeight: 800,
                letterSpacing: "-.7px",

                lineHeight: 1.25,
              }}
            >
              Our Products{" "}

              <Box
                component="span"
                sx={{
                  color: "#79A83C",
                }}
              >
                Available.
              </Box>
            </Typography>
          </Box>

          {/* ======================================
              CATEGORY FILTERS
              ====================================== */}

          <Box
            role="group"
            aria-label="Product categories"
            sx={{
              display: "flex",
              alignItems: "center",

              gap: 0.4,

              width: {
                xs: "100%",
                lg: "auto",
              },

              maxWidth: "100%",
              minWidth: 0,

              bgcolor: "#F6F8FA",

              border:
                "1px solid #E8EDF1",

              borderRadius: "8px",

              p: 0.5,

              overflowX: "auto",

              scrollbarWidth: "none",

              "&::-webkit-scrollbar": {
                display: "none",
              },
            }}
          >
            <Button
              disableElevation
              onClick={() =>
                changeCategory("all")
              }
              aria-pressed={
                category === "all"
              }
              sx={categoryStyle(
                category === "all"
              )}
            >
              All Products
            </Button>

            {productCategories.map(
              (item) => (
                <Button
                  key={item.id}
                  disableElevation
                  onClick={() =>
                    changeCategory(item.id)
                  }
                  aria-pressed={
                    category === item.id
                  }
                  sx={categoryStyle(
                    category === item.id
                  )}
                >
                  {item.label}
                </Button>
              )
            )}
          </Box>
        </Box>

        {/* ======================================
            DATA-DRIVEN PRODUCT COLLAGE
            ====================================== */}

        {products.length > 0 ? (
          <Box
            sx={{
              display: "grid",

              width: "100%",

              gridTemplateColumns: {
                xs: "repeat(2, minmax(0, 1fr))",

                sm: "repeat(3, minmax(0, 1fr))",

                md: "repeat(4, minmax(0, 1fr))",

                lg: "repeat(5, minmax(0, 1fr))",

                xl: "repeat(5, minmax(0, 1fr))",
              },

              gridAutoRows: {
                xs: "135px",
                sm: "145px",
                md: "150px",
                lg: "155px",
                xl: "160px",
              },

              gridAutoFlow: "dense",

              gap: {
                xs: "5px",
                sm: "6px",
                md: "7px",
              },

              alignItems: "stretch",
              justifyItems: "stretch",

              p: 0,
              m: 0,
            }}
          >
            {products
              .slice(0, visible)
              .map((product) => (
                <Box
                  key={product.id}
                  id={`product-${product.id}`}
                  sx={{
                    ...getProductLayout(product),

                    position: "relative",

                    width: "100%",
                    height: "100%",

                    minWidth: 0,
                    minHeight: 0,

                    p: 0,
                    m: 0,

                    bgcolor: "#FFFFFF",

                    borderRadius: "8px",

                    scrollMarginTop: "100px",
                  }}
                >
                  <ProductCard
                    product={product}
                    categoryName={categoryName(
                      product.category
                    )}
                    expanded={
                      expandedId ===
                      String(product.id)
                    }
                    onOpen={openProduct}
                  />
                </Box>
              ))}
          </Box>
        ) : (
          /* ======================================
             EMPTY CATEGORY
             ====================================== */

          <Box
            sx={{
              minHeight: 140,

              display: "flex",
              flexDirection: "column",

              alignItems: "center",
              justifyContent: "center",

              bgcolor: "#F8FAFC",

              border:
                "1px dashed #DCE4EC",

              borderRadius: "8px",

              p: 2,

              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                color: "#102048",

                fontSize: 13,
                fontWeight: 750,
              }}
            >
              No Products Available
            </Typography>

            <Typography
              sx={{
                color: "#8491A3",

                fontSize: 11,
                mt: 0.5,
              }}
            >
              More products coming soon.
            </Typography>

            <Button
              onClick={() =>
                changeCategory("all")
              }
              sx={{
                mt: 1,

                color: "#689B35",

                fontSize: 11,
                fontWeight: 750,

                textTransform: "none",
              }}
            >
              View All Products
            </Button>
          </Box>
        )}

        {/* ======================================
            LOAD MORE PRODUCTS
            ====================================== */}

        {visible < products.length && (
          <Box
            sx={{
              display: "flex",

              alignItems: "center",
              justifyContent: "center",

              mt: 2,
            }}
          >
            <Button
              onClick={() =>
                setVisible(
                  (current) =>
                    current +
                    LOAD_MORE_COUNT
                )
              }
              endIcon={
                <KeyboardArrowDownRoundedIcon
                  sx={{
                    fontSize:
                      "16px !important",
                  }}
                />
              }
              sx={{
                minHeight: 34,

                px: 2.5,
                py: 0.6,

                bgcolor: "#FFFFFF",
                color: "#102048",

                border:
                  "1px solid #DCE4EC",

                borderRadius: "6px",

                fontSize: 11,
                fontWeight: 750,

                textTransform: "none",

                transition: "all .25s ease",

                "&:hover": {
                  bgcolor: "#102048",
                  color: "#FFFFFF",
                  borderColor: "#102048",
                },
              }}
            >
              Explore More Products
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
}
