import { List, ListItemText, ListItem, ListItemButton } from "@mui/material";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from "@mui/material";
import { useState, useEffect, useRef } from "react";
import ChatIcon from '@mui/icons-material/Chat';
import AddCommentIcon from '@mui/icons-material/AddComment';
import { Link } from "react-router-dom";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

function Chats() {

  const [chat, setChat] = useState([]);
  const [open, setOpen] = useState(false);
  const [chatName, setChatName] = useState("");
  const [creator, setCreator] = useState("");
  const stompClientRef = useRef(null);

  const createChat = () => {
    if (!chatName.trim()) return;

    stompClientRef.current.publish({
      destination: "/app/chat/create",
      body: JSON.stringify({ name: chatName, creator: creator })
    });

    setChatName("");
    setCreator("");
    setOpen(false);
  };

  useEffect(() => {
  // Initiale Daten laden
  fetch("http://localhost:8080/api/chats")
    .then(res => res.json())
    .then(data => setChat(data))
    .catch(err => console.error(err));

  const client = new Client({

     webSocketFactory: () => new SockJS("http://localhost:8080/ws"),

    onConnect: () => {
      console.log("STOMP connected");

      client.subscribe("/topic/chats", (message) => {
        const newChat = JSON.parse(message.body);

        setChat((prev) => {
          if (prev.some(c => c.id === newChat.id)) return prev;
          return [...prev, newChat];
        });
      });
    },

    onStompError: (frame) => {
      console.error("STOMP error", frame);
    }
  });

  client.activate();
  stompClientRef.current = client;

  return () => {
    client.deactivate();
  };
}, []);

  return (
    <>
      <List>
        {chat.map((chat) => (
          <ListItem key={chat.id} disablePadding>
            <ListItemButton
              component={Link}
              to={`/chats/${chat.id}`}
              sx={{ textDecoration: "none", color: "inherit" }}
            >
              <ChatIcon sx={{ m: 3 }} />
              <ListItemText primary={chat.name} secondary={"Creator: " + chat.creator} />
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem disablePadding>
          <ListItemButton onClick={() => setOpen(true)}>
            <AddCommentIcon sx={{ m: 3 }} />
            <ListItemText
              primary={"New Chat"}
              secondary={"Create a new chat"}
            />
          </ListItemButton>
        </ListItem>
      </List>
      <Dialog open={open} onClose={() => setOpen(false)}>
       <DialogTitle>New Chat</DialogTitle>

       <DialogContent>
         <TextField
           autoFocus
           margin="dense"
           label="Chat Name"
           fullWidth
           variant="standard"
           value={chatName}
           onChange={(e) => setChatName(e.target.value)}
         />
         <TextField
            margin="dense"
            label="Creator"
            fullWidth
            variant="standard"
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
            />
       </DialogContent>

       <DialogActions>
         <Button onClick={() => setOpen(false)}>Cancel</Button>
         <Button onClick={createChat}>Create</Button>
       </DialogActions>
      </Dialog>
    </>
  )
}

export default Chats
