import MuiButton from "@mui/material/Button";

const Button = ({ children, ...props }) => {
  return (
    <MuiButton
      {...props}
      variant="contained"
      disableElevation
      sx={{
        textTransform: "none",
        borderRadius: "12px",
        padding: "10px 0",
        fontWeight: 600,
        backgroundColor: "#000",
        "&:hover": { backgroundColor: "#222" },
        ...props.sx,
      }}
    >
      {children}
    </MuiButton>
  );
};

export default Button;