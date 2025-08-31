import React from "react";
import { List, ListItem, ListItemIcon } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import StarIcon from "@mui/icons-material/Star";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { styled } from "@mui/material/styles";

const SidebarContainer = styled('div')({
  width: 70,
  minHeight: '100vh',
  background: '#faf9f6',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  paddingTop: 24
});

function Sidebar() {
  return (
    <SidebarContainer>
      <List>
        <ListItem button><ListItemIcon><HomeIcon /></ListItemIcon></ListItem>
        <ListItem button><ListItemIcon><StarIcon /></ListItemIcon></ListItem>
        <ListItem button><ListItemIcon><FlashOnIcon /></ListItemIcon></ListItem>
        <ListItem button><ListItemIcon><NotificationsIcon /></ListItemIcon></ListItem>
      </List>
    </SidebarContainer>
  );
}

export default Sidebar;
