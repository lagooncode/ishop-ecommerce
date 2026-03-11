import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Avatar,
  Box,
  Button,
  Container,
  CssBaseline,
  Grid,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

import {
  registerUser,
  selectRegisteredState,
  selectLoadingUsers,
  clearRegisteredState,
} from "../features/users/usersSlice";
import LoadingBackdrop from "./LoadingBackdrop";
import { registrationSchema } from "../config/validationSchema";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registrationSchema),
  });

  const registeredState = useSelector(selectRegisteredState);
  const loadingUsers = useSelector(selectLoadingUsers);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (registeredState) {
      navigate("/auth/login", { replace: true });
      dispatch(clearRegisteredState());
    }
  }, [dispatch, navigate, registeredState]);

  const onSubmit = ({ first_name, last_name, email, password }) => {
    dispatch(registerUser({ first_name, last_name, email, password }));
  };

  return (
    <Container
      component="main"
      maxWidth="xs"
      sx={{ marginTop: { xs: "6em", sm: "7em" } }}
    >
      <CssBaseline />
      {loadingUsers && <LoadingBackdrop />}
      <Box
        sx={{
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Register
        </Typography>
        <Box
          component="form"
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          sx={{ mt: 3 }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                {...register("first_name")}
                error={!!errors.first_name}
                helperText={errors.first_name?.message}
                autoComplete="given-name"
                id="first_name"
                label="First Name"
                name="first_name"
                fullWidth
                required
                autoFocus
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                {...register("last_name")}
                error={!!errors.last_name}
                helperText={errors.last_name?.message}
                autoComplete="family-name"
                id="last_name"
                label="Last Name"
                name="last_name"
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
                autoComplete="email"
                id="email"
                label="Email Address"
                name="email"
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                {...register("password")}
                error={!!errors.password}
                helperText={errors.password?.message}
                autoComplete="new-password"
                id="password"
                label="Password"
                name="password"
                type="password"
                fullWidth
                required
              />
            </Grid>
          </Grid>
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
            Register
          </Button>
          <Grid container justifyContent="flex-end">
            <Grid item>
              <Link component={RouterLink} to="/auth/login" variant="body2">
                Already have an account? Log in
              </Link>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default Register;
