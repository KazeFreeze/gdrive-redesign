"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Avatar,
  Typography,
  IconButton,
  MenuItem,
  Select,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Paper,
  TextField,
} from "@mui/material";
import {
  HelpOutline as HelpIcon,
  Settings as SettingsIcon,
  Link as LinkIcon,
  Lock as LockIcon,
  Public as PublicIcon,
  ArrowDropDown as ArrowDropDownIcon,
} from "@mui/icons-material";

export default function ShareWidget() {
  const [accessLevel, setAccessLevel] = useState("restricted"); // 'restricted' | 'public'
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

  return (
    <>
      {/* --- Main Share Modal Card --- */}
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          maxWidth: 550,
          borderRadius: 2,
          overflow: "hidden",
          p: 0,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" sx={{ fontSize: "1.1rem", fontWeight: 500 }}>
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

        {/* Input Area */}
        <Box sx={{ px: 2, pb: 2 }}>
          <TextField
            fullWidth
            placeholder="Add people, groups, and calendar events"
            variant="outlined"
            size="small"
            sx={{
              "& .MuiOutlinedInput-root": { borderRadius: 1 },
            }}
          />
        </Box>

        {/* People List (Owner) */}
        <Box sx={{ px: 2, py: 1 }}>
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
            People with access
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar
              sx={{ bgcolor: "purple", width: 32, height: 32, fontSize: 14 }}
            >
              YA
            </Avatar>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Yya Antiporda (you)
              </Typography>
              <Typography variant="caption" color="text.secondary">
                yya.antiporda@gmail.com
              </Typography>
            </Box>
            <Typography
              variant="caption"
              sx={{ ml: "auto", color: "text.secondary" }}
            >
              Owner
            </Typography>
          </Box>
        </Box>

        {/* General Access Section */}
        <Box sx={{ px: 2, py: 2 }}>
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
            General access
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar
              sx={{ bgcolor: "#eee", color: "#555", width: 32, height: 32 }}
            >
              {accessLevel === "restricted" ? (
                <LockIcon fontSize="small" />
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
                sx={{ fontWeight: 500, fontSize: "0.9rem" }}
              >
                <MenuItem value="restricted">Restricted</MenuItem>
                <MenuItem value="public">Anyone with the link</MenuItem>
              </Select>
              <Typography
                variant="caption"
                display="block"
                color="text.secondary"
              >
                {accessLevel === "restricted"
                  ? "Only people with access can open with the link"
                  : "Anyone on the internet with the link can view"}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Footer Actions */}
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
            startIcon={<LinkIcon />}
            onClick={handleCopyLink}
            sx={{
              borderRadius: 5,
              textTransform: "none",
              fontWeight: 600,
              borderColor: "#747775",
              color: "#0b57d0",
            }}
          >
            Copy link
          </Button>
          <Button
            variant="contained"
            disableElevation
            sx={{
              borderRadius: 5,
              textTransform: "none",
              fontWeight: 600,
              bgcolor: "#0b57d0",
            }}
          >
            Done
          </Button>
        </Box>
      </Paper>

      {/* --- Intervention Modal --- */}
      <Dialog open={showWarning} onClose={() => setShowWarning(false)}>
        <DialogTitle sx={{ fontWeight: 600 }}>
          Turn on link sharing?
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            This link is currently <b>Restricted</b>. If you send it now, people
            won't be able to open it.
          </Typography>
          <Box
            sx={{
              mt: 2,
              p: 2,
              bgcolor: "#f5f5f5",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <PublicIcon color="action" />
            <Typography variant="body2">
              Change to <b>"Anyone with the link"</b> so they can view?
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={handleIgnoreAndCopy}
            sx={{ color: "text.secondary" }}
          >
            No, copy anyway
          </Button>
          <Button onClick={handleFixAndCopy} variant="contained" autoFocus>
            Yes, update & copy
          </Button>
        </DialogActions>
      </Dialog>

      {/* Toast Notification */}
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
