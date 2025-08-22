export type UserId = string;

export interface Chat {
    chatId: string
    userId: string,
    name: string,
    message: string,
    upvotes: UserId[];//who has upvoted
}

export abstract class Store {
    constructor() {

    }
    initRoom(roomid: string) {

    }
    getChats(room: string, limit: number, offset: number) {

    }
    addChat(userId: UserId, name: string, roomId: string, message: string) {

    }
    upvote(roomId: string, chatId: string) {

    }
}