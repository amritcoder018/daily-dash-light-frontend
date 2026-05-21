import {
  TextField,
  InputAdornment,
  Paper,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

type SearchBoxProps = {
  searchValue: string;

  onSearchChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;

  placeholder?: string;
};

export default function SearchBox({
  searchValue,
  onSearchChange,
  placeholder = "Search habits...",
}: SearchBoxProps) {
  return (
    <Paper
      elevation={2}
      sx={{
        width: "100%",
        borderRadius: "18px",
        px: 2,
        py: 1,
        display: "flex",
        alignItems: "center",
      }}
    >
     <TextField
  fullWidth
  variant="standard"
  value={searchValue}
  onChange={onSearchChange}
  placeholder={placeholder}
  slotProps={{
    input: {
      disableUnderline: true,

      startAdornment: (
        <InputAdornment position="start">
          <SearchIcon color="action" />
        </InputAdornment>
      ),
    },
  }}
/>
    </Paper>
  );
}