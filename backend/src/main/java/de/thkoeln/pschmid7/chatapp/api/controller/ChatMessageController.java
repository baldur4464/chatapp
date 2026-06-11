package de.thkoeln.pschmid7.chatapp.api.controller;

import de.thkoeln.pschmid7.chatapp.persistence.entity.Chat;
import de.thkoeln.pschmid7.chatapp.persistence.entity.ChatMessage;
import de.thkoeln.pschmid7.chatapp.persistence.repository.ChatMessageRepository;
import de.thkoeln.pschmid7.chatapp.persistence.repository.ChatRepository;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;

@Controller
@CrossOrigin("http://localhost:5173/")
public class ChatMessageController {
    private final ChatMessageRepository chatMessageRepository;
    private final ChatRepository chatRepository;
    private final SimpMessagingTemplate simpMessagingTemplate;

    public ChatMessageController(ChatMessageRepository chatMessageRepository, ChatRepository chatRepository, SimpMessagingTemplate simpMessagingTemplate) {
        this.chatMessageRepository = chatMessageRepository;
        this.chatRepository = chatRepository;
        this.simpMessagingTemplate = simpMessagingTemplate;
    }

    @MessageMapping("/chat/{chatId}/send")
    public void sendMessage(@DestinationVariable Long chatId, ChatMessage chatMessage) {
        Chat chat = chatRepository.findById(chatId).get();
        chatMessage.setChat(chat);
        ChatMessage saved = chatMessageRepository.save(chatMessage);
        simpMessagingTemplate.convertAndSend("/topic/chats/"+chatId, saved);
    }

    @MessageMapping("/chat/create")
    public void createChat(Chat chat) {
        Chat saved = chatRepository.save(chat);
        simpMessagingTemplate.convertAndSend("/topic/chats", saved);
    }
}
