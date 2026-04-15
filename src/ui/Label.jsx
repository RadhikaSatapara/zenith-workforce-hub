import FormLabel from "@mui/material/FormLabel";

const Label = ({ children, ...props }) => {
  return (
    <FormLabel
      {...props}
      sx={{
        fontSize: "12px",
        fontWeight: 500,
        color: "#4B5563", // gray-600
        marginBottom: "6px",
        display: "block",
        ...props.sx,
      }}
    >
      {children}
    </FormLabel>
  );
};

export default Label;