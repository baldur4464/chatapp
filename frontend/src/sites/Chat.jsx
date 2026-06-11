import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

import {
  Box,
  Paper,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function Chat() {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const [chat, setChat] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [sender, setSender] = useState("");
  const [messageContent, setMessageContent] = useState("");
  const messagesEndRef = useRef(null);
  const stompClientRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Lade Chat
  useEffect(() => {
    fetch(`http://localhost:8080/api/chats/${chatId}`)
      .then((res) => res.json())
      .then((data) => {
        setChat(data);
        setChatMessages(data.messages);
      })
      .catch((err) => console.error(err));
  }, [chatId]);

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  // STOMP Setup
  useEffect(() => {
    const socket = new SockJS("http://localhost:8080/ws");
    const client = new Client({
      webSocketFactory: () => socket,
      onConnect: () => {
        client.subscribe(`/topic/chats/${chatId}`, (msg) => {
          const message = JSON.parse(msg.body);
          setChatMessages((prev) => [...prev, message]);
        });
      },
    });
    client.activate();
    stompClientRef.current = client;

    return () => client.deactivate();
  }, [chatId]);

  const sendMessage = () => {
    if (!sender || !messageContent) return;
    const message = { sender, content: messageContent };
    stompClientRef.current.publish({
      destination: `/app/chat/${chatId}/send`,
      body: JSON.stringify(message),
    });
    setMessageContent("");
  };

  if (!chat) return <div>Lade Chat...</div>;

  return (
    <Box display="flex" flexDirection="column" height="100vh">
      <Paper
        elevation={1}
        sx={{
          display: "flex",
          alignItems: "center",
          p: 1,
          borderBottom: "1px solid #ccc",
        }}
      >
        <IconButton onClick={() => navigate("/")}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ ml: 1 }}>
          {chat.name}
        </Typography>
      </Paper>
      <Box
        flex={1}
        overflow="auto"
        p={2}
        bgcolor="#f5f5f5"
      >
        <TableContainer component={Paper}>
          <Table stickyHeader sx={{ fontFamily: "Roboto, Arial, sans-serif" }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontFamily: "Roboto, Arial, sans-serif", fontWeight: "bold" }}>
                  Sender
                </TableCell>
                <TableCell sx={{ fontFamily: "Roboto, Arial, sans-serif", fontWeight: "bold" }}>
                  Content
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {chatMessages.map((msg) => (
                <TableRow key={msg.id}>
                  <TableCell sx={{ fontFamily: "Roboto, Arial, sans-serif" }}>{msg.sender}</TableCell>
                  <TableCell sx={{ fontFamily: "Roboto, Arial, sans-serif" }}>{msg.content}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <div ref={messagesEndRef} />
      </Box>
      <Paper
        elevation={3}
        sx={{ p: 1, display: "flex", gap: 1, alignItems: "center" }}
      >
        <TextField
          label="Sender"
          variant="outlined"
          size="small"
          value={sender}
          onChange={(e) => setSender(e.target.value)}
          sx={{ width: "20%" }}
        />
        <TextField
          label="Content"
          variant="outlined"
          size="small"
          value={messageContent}
          onChange={(e) => setMessageContent(e.target.value)}
          sx={{ flex: 1 }}
          onKeyPress={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />
        <Button variant="contained" color="primary" onClick={sendMessage}>
          Send
        </Button>
      </Paper>
    </Box>
  );
}

export default Chat;