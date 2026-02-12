import * as yup from "yup";

const incomeSchema = yup.object().shape({
  income_source: yup.object({
    label: yup.string().required("Income source is required"),
    value: yup.string().required("Income source is required"),
  }),

  amount: yup
    .string()
    .matches(
      /^\d+(\.\d{1,2})?$/,
      "Amount must be a valid number with up to 2 decimal places"
    )
    .required("Amount is required"),

  incomeDate: yup.object({
    startDate: yup.string().required("Date is required"),
    endDate: yup.string().required("Date is required"),
  }),

  description: yup.string().required("Description is required"),
});

export default incomeSchema;
