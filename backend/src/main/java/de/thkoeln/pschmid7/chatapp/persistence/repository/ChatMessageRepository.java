package de.thkoeln.pschmid7.chatapp.persistence.repository;

import de.thkoeln.pschmid7.chatapp.persistence.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {

    List<ChatMessage> findByChatId(Long chatId);
}
