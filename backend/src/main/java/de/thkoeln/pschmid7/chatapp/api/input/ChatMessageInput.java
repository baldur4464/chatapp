package de.thkoeln.pschmid7.chatapp.api.input;

import de.thkoeln.pschmid7.chatapp.persistence.entity.ChatMessage;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class ChatMessageInput {

    private String sender;

    private String content;

    public ChatMessage toObject() {
        ChatMessage chatMessage = new ChatMessage();
        chatMessage.setSender(this.sender);
        chatMessage.setContent(this.content);
        return chatMessage;
    }
}
