package de.thkoeln.pschmid7.chatapp.api.service;


import de.thkoeln.pschmid7.chatapp.api.input.ChatMessageInput;
import de.thkoeln.pschmid7.chatapp.persistence.entity.Chat;
import de.thkoeln.pschmid7.chatapp.persistence.entity.ChatMessage;
import de.thkoeln.pschmid7.chatapp.persistence.repository.ChatMessageRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChatMessageService {

    private final ChatMessageRepository chatMessageRepository;

    public ChatMessageService(ChatMessageRepository chatMessageRepository, ChatService chatService) {
        this.chatMessageRepository = chatMessageRepository;
    }

    public List<ChatMessage> getMessagesForChat(Long chatId) {
        return chatMessageRepository.findByChatId(chatId);
    }

    public ChatMessage saveMessage(Chat chat, ChatMessageInput messageInput) {
        ChatMessage message = messageInput.toObject();
        message.setChat(chat);
        return chatMessageRepository.save(message);
    }
}
