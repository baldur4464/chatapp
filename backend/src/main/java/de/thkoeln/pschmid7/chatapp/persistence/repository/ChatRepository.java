package de.thkoeln.pschmid7.chatapp.persistence.repository;

import de.thkoeln.pschmid7.chatapp.persistence.entity.Chat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ChatRepository extends JpaRepository<Chat, Long> {
}
