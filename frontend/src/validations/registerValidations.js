import * as Yup from "yup";

const registerValidationSchema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),

  email: Yup.string()
    .email("Must be a valid email")
    .required("Email is required"),

  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .matches(/[@$!%*?&]/, "Password must contain at least one special character (@, $, !, %, *, ?, &)"),

  // role: Yup.string()
  //   .required("Role is required")
  //   .oneOf(["admin", "staff", "client"], "Role must be admin, staff, or client"),
});

export default registerValidationSchema;
