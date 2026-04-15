import TextField from "@mui/material/TextField";

const Input = (props) => {
  return (
    <TextField
      fullWidth
      variant="outlined"
      {...props}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "12px",
          backgroundColor: "#fff",
        },
        "& input": {
          fontSize: "14px",
        },
      }}
    />
  );
};

export default Input;