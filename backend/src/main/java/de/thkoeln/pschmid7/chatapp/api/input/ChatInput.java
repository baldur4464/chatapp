package de.thkoeln.pschmid7.chatapp.api.input;

import de.thkoeln.pschmid7.chatapp.persistence.entity.Chat;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ChatInput {

    private String name;
    private String creator;

    public Chat toObject() {
        Chat chat = new Chat();
        chat.setName(this.name);
        chat.setCreator(this.creator);
        return chat;
    }
}
