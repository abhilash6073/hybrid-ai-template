'use client';

import { useChatContext } from './ChatProvider';
import { ChatWindow } from './ChatWindow';
import { Button } from '@/components/ui/button';
import { MessageCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ChatToggle() {
    const { isOpen, toggle } = useChatContext();

    return (
        <>
            {/* Chat Window */}
            <ChatWindow />

            {/* Floating Toggle Button */}
            <Button
                onClick={toggle}
                size="icon"
                className={cn(
                    'fixed bottom-4 right-4 z-50 h-14 w-14 rounded-full shadow-lg',
                    'transition-all duration-300 ease-out',
                    'hover:scale-110 active:scale-95',
                    isOpen && 'rotate-90'
                )}
                aria-label={isOpen ? 'Close chat' : 'Open chat'}
            >
                {isOpen ? (
                    <X className="h-6 w-6" />
                ) : (
                    <MessageCircle className="h-6 w-6" />
                )}
            </Button>
        </>
    );
}
