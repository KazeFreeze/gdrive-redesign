"use client";

import {
  ArrowDropDown as ArrowDropDownIcon,
  HelpOutline as HelpIcon,
  Link as LinkIcon,
  LockOutlined as LockOutlinedIcon,
  Public as PublicIcon,
  Settings as SettingsIcon,
  WarningAmber as WarningAmberIcon,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";

export default function ShareWidget() {
  const [accessLevel, setAccessLevel] = useState("restricted");
  const [showWarning, setShowWarning] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const handleCopyLink = () => {
    if (accessLevel === "restricted") {
      setShowWarning(true);
    } else {
      performCopy("Link copied");
    }
  };

  const performCopy = (msg: string) => {
    navigator.clipboard.writeText(
      "https://docs.google.com/document/d/123xyz...",
    );
    setToastMsg(msg);
    setToastOpen(true);
  };

  const handleFixAndCopy = () => {
    setAccessLevel("public");
    setShowWarning(false);
    performCopy("Link access updated & copied!");
  };

  const handleIgnoreAndCopy = () => {
    setShowWarning(false);
    performCopy("Link copied (Restricted)");
  };

  const rowHoverStyle = {
    display: "flex",
    alignItems: "center",
    gap: 2,
    p: 1,
    borderRadius: 4,
    transition: "background-color 0.1s",
    cursor: "pointer",
    "&:hover": {
      bgcolor: "#f1f3f4",
    },
  };

  // Base style for the rounded pill buttons
  const pillBtnStyle = {
    borderRadius: 50,
    textTransform: "none",
    fontWeight: 600,
    px: 3,
    py: 1,
    boxShadow: "none",
  };

  return (
    <>
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          maxWidth: 550,
          borderRadius: 3,
          overflow: "hidden",
          p: 0,
        }}
      >
        <Box
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" sx={{ fontSize: "1.2rem", fontWeight: 400 }}>
            Share "Untitled document"
          </Typography>
          <Box>
            <IconButton size="small">
              <HelpIcon fontSize="small" />
            </IconButton>
            <IconButton size="small">
              <SettingsIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        <Box sx={{ px: 2, pb: 2 }}>
          <TextField
            fullWidth
            placeholder="Add people, groups, and calendar events"
            variant="outlined"
            size="small"
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 1 } }}
          />
        </Box>

        <Box sx={{ px: 2, py: 1 }}>
          <Typography
            variant="subtitle1"
            color="text.primary"
            sx={{ mb: 1, fontWeight: 600 }}
          >
            People with access
          </Typography>

          <Box sx={rowHoverStyle}>
            <Avatar
              sx={{ bgcolor: "purple", width: 40, height: 40, fontSize: 16 }}
            >
              YA
            </Avatar>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography
                variant="body1"
                sx={{ fontWeight: 600, lineHeight: 1.2 }}
              >
                Yya Antiporda (you)
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ lineHeight: 1.2 }}
              >
                yya.antiporda@gmail.com
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{ ml: "auto", color: "text.secondary", fontSize: "0.9rem" }}
            >
              Owner
            </Typography>
          </Box>
        </Box>

        <Box sx={{ px: 2, py: 2 }}>
          <Typography
            variant="subtitle1"
            color="text.primary"
            sx={{ mb: 1, fontWeight: 600 }}
          >
            General access
          </Typography>

          <Box sx={rowHoverStyle}>
            <Avatar
              sx={{ bgcolor: "#eee", color: "#555", width: 40, height: 40 }}
            >
              {accessLevel === "restricted" ? (
                <LockOutlinedIcon fontSize="small" />
              ) : (
                <PublicIcon fontSize="small" />
              )}
            </Avatar>

            <Box sx={{ flexGrow: 1 }}>
              <Select
                value={accessLevel}
                onChange={(e) => setAccessLevel(e.target.value)}
                variant="standard"
                disableUnderline
                IconComponent={ArrowDropDownIcon}
                sx={{
                  fontWeight: 500,
                  fontSize: "0.95rem",
                  "& .MuiSelect-select": { py: 0 },
                }}
              >
                <MenuItem value="restricted">Restricted</MenuItem>
                <MenuItem value="public">Anyone with the link</MenuItem>
              </Select>
              <Typography
                variant="body2"
                display="block"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {accessLevel === "restricted"
                  ? "Only people with access can open with the link"
                  : "Anyone on the internet with the link can view"}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Parent Widget Footer Buttons */}
        <Box
          sx={{
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button
            variant="outlined"
            startIcon={
              accessLevel === "restricted" ? <WarningAmberIcon /> : <LinkIcon />
            }
            onClick={handleCopyLink}
            sx={{
              ...pillBtnStyle,
              border: "1px solid #747775",
              color: "#0b57d0",
            }}
          >
            Copy link
          </Button>
          <Button
            variant="contained"
            disableElevation
            sx={{
              ...pillBtnStyle,
              bgcolor: "#0b57d0",
            }}
          >
            Done
          </Button>
        </Box>
      </Paper>

      {/* --- Updated Warning Modal --- */}
      <Dialog
        open={showWarning}
        onClose={() => setShowWarning(false)}
        PaperProps={{
          sx: {
            borderRadius: 7, // Highly rounded corners like the image
            maxWidth: 500,
            bgcolor: "#eff3f8", // Specific light blue-gray background
            p: 1,
          },
        }}
      >
        <DialogTitle
          sx={{ fontSize: "1.5rem", fontWeight: 400, color: "#1f1f1f", pb: 1 }}
        >
          Turn on link sharing?
        </DialogTitle>
        <DialogContent sx={{ pb: 1 }}>
          <Typography
            variant="body1"
            sx={{ color: "#444746", fontSize: "1rem", lineHeight: 1.5 }}
          >
            This link is currently Restricted. Everyone who tries to open this
            link will lose access unless this item is shared directly with them.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          {/* Cancel Style Button */}
          <Button
            onClick={handleIgnoreAndCopy}
            sx={{
              ...pillBtnStyle,
              bgcolor: "#e3e3e3", // Light gray fill
              color: "#1f1f1f", // Dark text
              "&:hover": { bgcolor: "#dcdcdc" },
            }}
          >
            No, copy anyway
          </Button>
          {/* Action Style Button */}
          <Button
            onClick={handleFixAndCopy}
            variant="contained"
            disableElevation
            autoFocus
            sx={{
              ...pillBtnStyle,
              bgcolor: "#0b57d0", // Google Blue
              color: "#ffffff",
            }}
          >
            Yes, update & copy
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={toastOpen}
        autoHideDuration={3000}
        onClose={() => setToastOpen(false)}
        message={toastMsg}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </>
  );
}
