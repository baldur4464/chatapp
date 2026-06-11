package de.thkoeln.pschmid7.chatapp.api.service;

import de.thkoeln.pschmid7.chatapp.api.input.ChatInput;
import de.thkoeln.pschmid7.chatapp.persistence.entity.Chat;
import de.thkoeln.pschmid7.chatapp.persistence.repository.ChatRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChatService {

    private final ChatRepository chatRepository;

    public ChatService(ChatRepository chatRepository) {
        this.chatRepository = chatRepository;
    }

    public Chat getChat(Long id) {
        return chatRepository.getReferenceById(id);
    }

    public List<Chat> getAllChats() {
        return chatRepository.findAll();
    }

    public Chat createChat(ChatInput input) {
        return chatRepository.save(input.toObject());
    }
}
