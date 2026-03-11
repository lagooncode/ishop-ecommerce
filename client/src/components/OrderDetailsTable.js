import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

import { selectOrderDetails } from "../features/orders/ordersSlice";

const buttonStyles = {
  textTransform: "none",
  fontFamily: "Inter, sans-serif",
  fontWeight: 500,
  fontSize: "0.875rem",
  padding: "0.25em 0.75em",
};

const OrderDetailsTable = () => {
  const orderDetails = useSelector(selectOrderDetails);

  const columns = [
    {
      field: "name",
      headerName: "Name",
      headerAlign: "center",
      align: "center",
      flex: 1,
    },
    {
      field: "quantity",
      headerName: "Quantity",
      headerAlign: "center",
      align: "center",
      type: "number",
      width: 100,
    },
    {
      field: "color",
      headerName: "Color",
      headerAlign: "center",
      align: "center",
      width: 140,
    },
    {
      field: "price",
      headerName: "Price",
      headerAlign: "center",
      align: "center",
      width: 120,
    },
    {
      field: "buyAgain",
      headerName: "Buy Again",
      headerAlign: "center",
      align: "center",
      width: 130,
      sortable: false,
      renderCell: (params) => (
        <Button
          component={Link}
          to={`/product/${params.id}`}
          variant="contained"
          size="small"
          sx={buttonStyles}
        >
          Buy Again
        </Button>
      ),
    },
  ];

  const rows = orderDetails.map((product) => ({
    id: product.product_id,
    name: product.name,
    quantity: product.quantity,
    color: product.color,
    price: `$${Number(product.price || 0).toFixed(2)}`,
  }));

  return (
    <Box marginTop={{ xs: 2, md: 4 }}>
      <Card
        elevation={1}
        sx={{
          borderRadius: "1em",
          overflow: "hidden",
          border: "1px solid #eee",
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
            Order Details
          </Typography>
          <Box sx={{ width: "100%" }}>
            <DataGrid
              autoHeight
              disableSelectionOnClick
              hideFooter
              rows={rows}
              columns={columns}
              sx={{
                "& .MuiDataGrid-root": {
                  border: "none",
                },
                "& .MuiDataGrid-cell": {
                  borderBottom: "1px solid #f0f0f0",
                },
                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: "#fafafa",
                  borderBottom: "1px solid #eee",
                },
                "& .MuiDataGrid-columnHeaderTitle": {
                  fontWeight: 600,
                  fontFamily: "Inter, sans-serif",
                },
                "& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus":
                  {
                    outline: "none",
                  },
              }}
            />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default OrderDetailsTable;
