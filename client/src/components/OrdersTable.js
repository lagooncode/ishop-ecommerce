import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { DataGrid } from "@mui/x-data-grid";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Dialog,
  DialogActions,
} from "@mui/material";

import { getOrderDetails, selectOrders } from "../features/orders/ordersSlice";
import OrderDetailsTable from "./OrderDetailsTable";

const theme = createTheme({
  breakpoints: {
    values: {
      md: 715,
    },
  },
});

const buttonStyles = {
  textTransform: "none",
  fontFamily: "Inter, sans-serif",
  fontWeight: 500,
  fontSize: "0.875rem",
  padding: "0.25em 0.75em",
};

const OrdersTable = () => {
  const orders = useSelector(selectOrders);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const handleOrderDetails = (id) => {
    dispatch(getOrderDetails(id));
    setOpen(true);
  };

  const columns = [
    {
      field: "order_number",
      headerName: "Order #",
      headerAlign: "center",
      align: "center",
      width: 120,
    },
    {
      field: "total_price",
      headerName: "Total",
      headerAlign: "center",
      align: "center",
      width: 120,
    },
    {
      field: "status",
      headerName: "Status",
      headerAlign: "center",
      align: "center",
      width: 120,
    },
    {
      field: "date",
      headerName: "Date",
      headerAlign: "center",
      align: "center",
      type: "dateTime",
      width: 200,
      valueGetter: ({ value }) => value && new Date(value),
    },
    {
      field: "details",
      headerName: "Details",
      headerAlign: "center",
      align: "center",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Button
          variant="contained"
          color="info"
          size="small"
          sx={buttonStyles}
          onClick={() => handleOrderDetails(params.id)}
        >
          Details
        </Button>
      ),
    },
  ];

  const rows = orders.map((order) => ({
    id: order.order_id,
    order_number: order.order_number,
    total_price: `$${Number(order.total_price || 0).toFixed(2)}`,
    status: order.status,
    date: order.created_at,
  }));

  return (
    <Box mt={{ xs: 2, md: 4 }}>
      <Card
        elevation={1}
        sx={{
          borderRadius: "1em",
          border: "1px solid #eee",
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          <Typography
            variant="h6"
            component="h6"
            sx={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 600,
              mb: 2,
            }}
          >
            Order History
          </Typography>

          <Box sx={{ width: "100%" }}>
            <DataGrid
              autoHeight
              disableSelectionOnClick
              hideFooter
              rows={rows}
              columns={columns}
              pageSize={5}
              rowsPerPageOptions={[5]}
              sx={{
                bgcolor: "#fafafa",
                "& .MuiDataGrid-root": {
                  border: "none",
                  fontFamily: "Inter, sans-serif",
                },
                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: "#f0f0f0",
                  borderBottom: "1px solid #eee",
                },
                "& .MuiDataGrid-columnHeaderTitle": {
                  fontWeight: 600,
                },
                "& .MuiDataGrid-cell": {
                  borderBottom: "1px solid #f5f5f5",
                },
                "& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus": {
                  outline: "none",
                },
              }}
            />
          </Box>
        </CardContent>
      </Card>

      <ThemeProvider theme={theme}>
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          fullWidth
          maxWidth="md"
          aria-labelledby="order-details-dialog"
        >
          <OrderDetailsTable />
          <DialogActions>
            <Button onClick={() => setOpen(false)} sx={{ textTransform: "none" }}>
              Close
            </Button>
          </DialogActions>
        </Dialog>
      </ThemeProvider>
    </Box>
  );
};

export default OrdersTable;
