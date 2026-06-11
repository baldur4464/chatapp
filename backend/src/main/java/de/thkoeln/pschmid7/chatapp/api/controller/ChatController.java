package de.thkoeln.pschmid7.chatapp.api.controller;


import de.thkoeln.pschmid7.chatapp.api.input.ChatInput;
import de.thkoeln.pschmid7.chatapp.api.input.ChatMessageInput;
import de.thkoeln.pschmid7.chatapp.api.service.ChatMessageService;
import de.thkoeln.pschmid7.chatapp.api.service.ChatService;
import de.thkoeln.pschmid7.chatapp.persistence.entity.Chat;
import de.thkoeln.pschmid7.chatapp.persistence.entity.ChatMessage;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("http://localhost:5173/")
@RestController
@RequestMapping("/api/chats")
public class ChatController {

    private final ChatService chatService;
    private final ChatMessageService chatMessageService;

    public ChatController(ChatService chatService, ChatMessageService chatMessageService) {
        this.chatService = chatService;
        this.chatMessageService = chatMessageService;
    }

    @GetMapping
    public ResponseEntity<List<Chat>> getAllChats() {
        List<Chat> chats = chatService.getAllChats();
        return ResponseEntity.ok(chats);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Chat> getChat(@PathVariable Long id) {
        Chat chat = chatService.getChat(id);
        return ResponseEntity.ok(chat);
    }

    @PostMapping
    public ResponseEntity<Chat> createChat(@RequestBody ChatInput chatInput) {
        Chat chat = chatService.createChat(chatInput);
        return ResponseEntity.ok(chat);
    }

    @GetMapping("/{id}/messages")
    public ResponseEntity<List<ChatMessage>> getChatMessages(@PathVariable Long id) {
        List<ChatMessage> messages = chatMessageService.getMessagesForChat(id);
        return ResponseEntity.ok(messages);
    }

    @PostMapping("/{id}/messages")
    public ResponseEntity<ChatMessage> addMessageToChat(@PathVariable Long id, @RequestBody ChatMessageInput messageInput) {
        return ResponseEntity.ok(chatMessageService.saveMessage(chatService.getChat(id), messageInput));
    }
}
