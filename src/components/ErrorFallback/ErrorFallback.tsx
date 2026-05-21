import { Box, Typography, Button } from "@mui/material";
type FallbackPropType={
    message?:string;
    onRetry:()=>void;
}

export default function ErrorFallback({ message, onRetry }:FallbackPropType) {
  return (
    <>
    <Box
     component="img"
      src="/error.png"
        alt="Error"
    sx={{
        marginX:"auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",   
        justifyContent: "center",
        position:"relative",
        height: "75vh",
        textAlign: "center",
        borderRadius: "10px"
    }}
    
    >

    
    </Box>
      <Button
        variant="contained"
        onClick={onRetry}
        sx={{
          bottom: "3%",
          left: "47%",
          position:"absolute",
          borderRadius: 2,
          textTransform: "none",
        }}
      >
        Try Again
      </Button>
      </>
  );
}