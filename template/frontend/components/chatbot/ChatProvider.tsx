'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { useChat, type Message, type UseChatReturn } from '@/lib/chatbot';

interface ChatContextValue extends UseChatReturn {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    toggle: () => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    const chat = useChat({
        onError: (error) => {
            console.error('Chat error:', error);
        },
    });

    const toggle = useCallback(() => {
        setIsOpen((prev) => !prev);
    }, []);

    return (
        <ChatContext.Provider
            value={{
                ...chat,
                isOpen,
                setIsOpen,
                toggle,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
}

export function useChatContext(): ChatContextValue {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChatContext must be used within a ChatProvider');
    }
    return context;
}
