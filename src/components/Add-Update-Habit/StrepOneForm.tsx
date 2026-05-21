import { Box, Button, MenuItem, TextField } from "@mui/material";

const priorities = ["LOW", "MEDIUM", "HIGH"];

export default function StepOneForm({
  formData,
  setFormData,
  onNext,
}: any) {
  const isValid = () => {
    if (!formData.name || !formData.startDate || !formData.priority)
      return false;

    return true;
  };

  return (
    <Box sx={{ mt: 3,display:"flex",flexDirection:"column",gap:2 }}>
      <TextField
        label="Habit Name"
        value={formData.name}
        onChange={(e) =>
          setFormData({ ...formData, name: e.target.value })
        }
        required
      />

      <TextField
        label="Description"
        value={formData.desc}
        onChange={(e) =>
          setFormData({ ...formData, desc: e.target.value })
        }
      />

     <TextField
  type="date"
  label="Start Date"
  value={formData.startDate}
  onChange={(e) =>
    setFormData({ ...formData, startDate: e.target.value })
  }
  slotProps={{
    inputLabel: { shrink: true },
  }}
/>

      <TextField
        select
        label="Priority"
        value={formData.priority}
        onChange={(e) =>
          setFormData({ ...formData, priority: e.target.value })
        }
      >
        {priorities.map((p) => (
          <MenuItem key={p} value={p}>
            {p}
          </MenuItem>
        ))}
      </TextField>

      <Button
        variant="contained"
        disabled={!isValid()}
        onClick={onNext}
      >
        Next
      </Button>
    </Box>
  );
}