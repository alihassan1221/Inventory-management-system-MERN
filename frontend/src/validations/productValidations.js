import * as yup from "yup";

export const productValidations = yup.object().shape({
  name: yup.string().required("Product name is required"),
  brand: yup.string().required("Brand is required"),
  category: yup.string().required("Category is required"),
  description: yup.string().required("Description is required"),
});
