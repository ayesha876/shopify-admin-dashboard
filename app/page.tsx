"use client";

import { useEffect, useRef } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/lib/store";
import ChartJS from "chart.js/auto";

import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import LinearProgress from "@mui/material/LinearProgress";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Divider from "@mui/material/Divider";
import Avatar from "@mui/material/Avatar";

import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArticleIcon from "@mui/icons-material/Article";
import type { SvgIconComponent } from "@mui/icons-material";

const DRAWER_WIDTH = 200;
const TOTAL_ORDERS = 3_471;

const navItems: { href: string; label: string; icon: SvgIconComponent }[] = [
  { href: "/", label: "Dashboard", icon: DashboardIcon },
  { href: "/products", label: "Products", icon: InventoryIcon },
  { href: "/orders", label: "Orders", icon: ShoppingCartIcon },
  { href: "/customers", label: "Customers", icon: PeopleIcon },
];

const recentOrders = [
  { id: "#1010", customer: "Nina Petrov", total: 142.25, status: "fulfilled" },
  { id: "#1009", customer: "James Okonkwo", total: 399.99, status: "unfulfilled" },
  { id: "#1008", customer: "Sophie Müller", total: 63.0, status: "cancelled" },
  { id: "#1007", customer: "Yuki Tanaka", total: 175.5, status: "fulfilled" },
  { id: "#1006", customer: "Carlos Mendez", total: 47.99, status: "unfulfilled" },
];

const statusChipColor: Record<string, "success" | "warning" | "error"> = {
  fulfilled: "success",
  unfulfilled: "warning",
  cancelled: "error",
};

const storeHealth = [
  { label: "Page Load Speed", value: 87 },
  { label: "SEO Score", value: 72 },
  { label: "Mobile Readiness", value: 94 },
  { label: "Conversion Rate", value: 61 },
];

const revenueData = {
  labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  values: [18400, 24200, 19800, 26500, 22100, 29800],
};

const metricIconColor: Record<string, string> = {
  "Total Products": "#5c7c5c",
  "Active Listings": "#2e7d32",
  "Draft Products": "#ed6c02",
  "Total Orders": "#1565c0",
};

export default function DashboardPage() {
  const products = useAppSelector((s) => s.products.items);
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<InstanceType<typeof ChartJS> | null>(null);

  const totalProducts = products.length;
  const activeListings = products.filter((p) => p.status === "active").length;
  const draftProducts = products.filter((p) => p.status === "draft").length;

  const topProducts = [...products]
    .filter((p) => p.status === "active")
    .sort((a, b) => b.price - a.price)
    .slice(0, 5);

  const metrics = [
    { label: "Total Products", value: totalProducts.toLocaleString(), Icon: InventoryIcon },
    { label: "Active Listings", value: activeListings.toLocaleString(), Icon: CheckCircleIcon },
    { label: "Draft Products", value: draftProducts.toLocaleString(), Icon: ArticleIcon },
    { label: "Total Orders", value: TOTAL_ORDERS.toLocaleString(), Icon: TrendingUpIcon },
  ];

  useEffect(() => {
    if (!canvasRef.current) return;
    chartRef.current?.destroy();

    chartRef.current = new ChartJS(canvasRef.current, {
      type: "line",
      data: {
        labels: revenueData.labels,
        datasets: [
          {
            label: "Revenue",
            data: revenueData.values,
            borderColor: "#1a1a1a",
            backgroundColor: "rgba(26, 26, 26, 0.06)",
            borderWidth: 2,
            pointRadius: 4,
            pointBackgroundColor: "#1a1a1a",
            tension: 0.4,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) =>
                ctx.parsed.y != null ? `$${ctx.parsed.y.toLocaleString()}` : "",
            },
          },
        },
        scales: {
          x: { grid: { display: false }, border: { display: false } },
          y: {
            grid: { color: "#f0eeea" },
            border: { display: false },
            ticks: {
              callback: (v) => `$${(Number(v) / 1000).toFixed(0)}k`,
            },
          },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
    };
  }, []);

  return (
    <Box sx={{ display: "flex", height: "100vh", bgcolor: "background.default" }}>
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
            borderRight: "1px solid #e8e6e0",
            bgcolor: "background.paper",
          },
        }}
      >
        <Toolbar
          sx={{ px: 2.5, minHeight: "56px !important", borderBottom: "1px solid #e8e6e0" }}
        >
          <Typography sx={{ fontSize: "1rem", fontWeight: 700 }}>
            ShopAdmin
          </Typography>
        </Toolbar>

        <List sx={{ px: 1, py: 1.5 }}>
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <NextLink
                key={href}
                href={href}
                style={{ textDecoration: "none", color: "inherit", display: "block" }}
              >
                <ListItemButton
                  selected={isActive}
                  sx={{
                    borderRadius: 1.5,
                    mb: 0.5,
                    py: 0.75,
                    "&.Mui-selected": {
                      bgcolor: "#1a1a1a",
                      color: "#ffffff",
                      "&:hover": { bgcolor: "#2d2d2d" },
                      "& .MuiListItemIcon-root": { color: "#ffffff" },
                    },
                    "&:hover": { bgcolor: "#f5f4f0" },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 32, color: "text.secondary" }}>
                    <Icon sx={{ fontSize: 18 }} />
                  </ListItemIcon>
                  <Typography sx={{ fontSize: "0.8125rem", fontWeight: 500 }}>
                    {label}
                  </Typography>
                </ListItemButton>
              </NextLink>
            );
          })}
        </List>
      </Drawer>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "background.paper",
            color: "text.primary",
            borderBottom: "1px solid #e8e6e0",
          }}
        >
          <Toolbar sx={{ minHeight: "56px !important" }}>
            <Typography sx={{ fontSize: "0.9375rem", fontWeight: 600, flex: 1 }}>
              Dashboard
            </Typography>
            <IconButton size="small" sx={{ color: "text.secondary" }}>
              <NotificationsNoneIcon fontSize="small" />
            </IconButton>
          </Toolbar>
        </AppBar>

        <Box sx={{ flex: 1, overflowY: "auto", p: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
            Overview
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Your store performance at a glance.
          </Typography>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            {metrics.map(({ label, value, Icon }) => {
              const color = metricIconColor[label];
              return (
                <Grid key={label} size={{ xs: 12, sm: 6, lg: 3 }}>
                  <Card
                    sx={{
                      transition: "transform 0.15s, box-shadow 0.15s",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                      },
                    }}
                  >
                    <CardContent
                      sx={{ display: "flex", alignItems: "flex-start", gap: 2, pb: "16px !important" }}
                    >
                      <Avatar sx={{ bgcolor: `${color}18`, width: 40, height: 40 }}>
                        <Icon sx={{ fontSize: 20, color }} />
                      </Avatar>
                      <Box>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontSize: "0.75rem", mb: 0.25 }}
                        >
                          {label}
                        </Typography>
                        <Typography sx={{ fontSize: "1.75rem", fontWeight: 700, lineHeight: 1.1 }}>
                          {value}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Card>
                <CardContent>
                  <Typography sx={{ fontSize: "0.9375rem", fontWeight: 600, mb: 2 }}>
                    Revenue Trend
                  </Typography>
                  <Box sx={{ height: 220 }}>
                    <canvas ref={canvasRef} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <Card sx={{ height: "100%" }}>
                <CardContent>
                  <Typography sx={{ fontSize: "0.9375rem", fontWeight: 600, mb: 1.5 }}>
                    Top Products
                  </Typography>
                  {topProducts.map((p, i) => (
                    <Box key={p.id}>
                      <Box sx={{ display: "flex", alignItems: "center", py: 1, gap: 1.5 }}>
                        <Typography
                          sx={{
                            width: 20,
                            fontSize: "0.75rem",
                            color: "text.secondary",
                            textAlign: "center",
                            flexShrink: 0,
                          }}
                        >
                          {i + 1}
                        </Typography>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            noWrap
                            sx={{ fontWeight: 500, fontSize: "0.8125rem" }}
                          >
                            {p.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {p.vendor}
                          </Typography>
                        </Box>
                        <Typography sx={{ fontWeight: 600, fontSize: "0.8125rem", flexShrink: 0 }}>
                          ${p.price.toFixed(2)}
                        </Typography>
                      </Box>
                      {i < topProducts.length - 1 && <Divider />}
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Card>
                <CardContent>
                  <Typography sx={{ fontSize: "0.9375rem", fontWeight: 600, mb: 1.5 }}>
                    Recent Orders
                  </Typography>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem", border: 0 }}>
                          Order
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem", border: 0 }}>
                          Customer
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem", border: 0 }}>
                          Status
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{ fontWeight: 600, fontSize: "0.75rem", border: 0 }}
                        >
                          Total
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentOrders.map((order) => (
                        <TableRow key={order.id} sx={{ "&:last-child td": { border: 0 } }}>
                          <TableCell sx={{ fontSize: "0.8125rem", fontWeight: 500 }}>
                            {order.id}
                          </TableCell>
                          <TableCell sx={{ fontSize: "0.8125rem" }}>{order.customer}</TableCell>
                          <TableCell>
                            <Chip
                              label={order.status}
                              size="small"
                              color={statusChipColor[order.status]}
                              variant="outlined"
                              sx={{ fontSize: "0.6875rem", height: 20 }}
                            />
                          </TableCell>
                          <TableCell align="right" sx={{ fontSize: "0.8125rem", fontWeight: 500 }}>
                            ${order.total.toFixed(2)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <Card sx={{ height: "100%" }}>
                <CardContent>
                  <Typography sx={{ fontSize: "0.9375rem", fontWeight: 600, mb: 2 }}>
                    Store Health
                  </Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                    {storeHealth.map(({ label, value }) => (
                      <Box key={label}>
                        <Box
                          sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}
                        >
                          <Typography variant="body2" sx={{ fontSize: "0.8125rem" }}>
                            {label}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, fontSize: "0.8125rem" }}
                          >
                            {value}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={value}
                          sx={{
                            height: 3,
                            borderRadius: 2,
                            bgcolor: "#f0eeea",
                            "& .MuiLinearProgress-bar": {
                              borderRadius: 2,
                              bgcolor: "#1a1a1a",
                            },
                          }}
                        />
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}
