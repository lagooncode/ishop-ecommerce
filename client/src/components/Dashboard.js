import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  getUser,
  selectUser,
  selectLoadingUsers,
  selectErrorUsers,
} from "../features/users/usersSlice";
import {
  getOrders,
  selectOrders,
  selectLoadingOrders,
  selectErrorOrders,
} from "../features/orders/ordersSlice";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

import Profile from "./Profile";
import OrdersTable from "./OrdersTable";
import PrivateInfo from "./PrivateInfo";
import Address from "./Address";
import Spinner from "./Spinner";

const TabPanel = ({ children, value, index, ...other }) => (
  <div
    role="tabpanel"
    hidden={value !== index}
    id={`dashboard-tabpanel-${index}`}
    aria-labelledby={`dashboard-tab-${index}`}
    {...other}
  >
    {value === index && <Box sx={{ p: { xs: 2, md: 3 } }}>{children}</Box>}
  </div>
);

const Dashboard = () => {
  const [value, setValue] = useState(0);
  const dispatch = useDispatch();

  const user = useSelector(selectUser);
  const loadingUsers = useSelector(selectLoadingUsers);
  const errorUsers = useSelector(selectErrorUsers);

  const orders = useSelector(selectOrders);
  const loadingOrders = useSelector(selectLoadingOrders);
  const errorOrders = useSelector(selectErrorOrders);

  useEffect(() => {
    if (user?.user?.user_id) {
      dispatch(getUser(user.user.user_id));
      dispatch(getOrders(user.user.user_id));
    }
  }, [dispatch, user]);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <Box marginTop={{ xs: "6em", sm: "7em" }}>
      <Container maxWidth="md">
        <Card
          sx={{
            margin: "0 auto",
            padding: { xs: "0.5em", md: "2em" },
            backgroundColor: "#fff",
            borderRadius: "1.5em",
            boxShadow: "0 2px 16px #f3f3f3",
            border: "1px solid #eee",
          }}
        >
          <Box sx={{ width: "100%" }}>
            <Box sx={{ borderBottom: 1, borderColor: "#eee" }}>
              <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                aria-label="dashboard tabs"
                TabIndicatorProps={{ style: { background: "#222", height: 2 } }}
                textColor="inherit"
                sx={{
                  "& .MuiTab-root": {
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 600,
                    fontSize: "1rem",
                    color: "#222",
                    textTransform: "none",
                    minHeight: "48px",
                  },
                  "& .Mui-selected": {
                    color: "#222 !important",
                  },
                }}
              >
                <Tab label="Profile" />
                <Tab label="Orders" />
                <Tab label="Edit Info" />
                <Tab label="Edit Address" />
              </Tabs>
            </Box>

            <TabPanel value={value} index={0}>
              {loadingUsers || errorUsers ? <Spinner /> : <Profile />}
            </TabPanel>

            <TabPanel value={value} index={1}>
              {loadingOrders || errorOrders ? (
                <Spinner />
              ) : !orders?.length ? (
                <Typography
                  align="center"
                  variant="h6"
                  sx={{
                    color: "#777",
                    fontFamily: "Inter, sans-serif",
                    fontSize: { xs: "1.05rem", md: "1.25rem" },
                    mt: 4,
                  }}
                >
                  Order record is empty.
                </Typography>
              ) : (
                <OrdersTable />
              )}
            </TabPanel>

            <TabPanel value={value} index={2}>
              {loadingUsers || errorUsers ? <Spinner /> : <PrivateInfo />}
            </TabPanel>

            <TabPanel value={value} index={3}>
              {loadingUsers || errorUsers ? <Spinner /> : <Address />}
            </TabPanel>
          </Box>
        </Card>
      </Container>
    </Box>
  );
};

export default Dashboard;
