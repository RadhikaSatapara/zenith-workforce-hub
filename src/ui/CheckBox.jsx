import Checkbox from "@mui/material/Checkbox";

const CheckBox = (props) => {
  return (
    <Checkbox
      {...props}
      sx={{
        padding: 0,
        color: "#9ca3af",
        "&.Mui-checked": {
          color: "#000",
        },
      }}
    />
  );
};

export default CheckBox;