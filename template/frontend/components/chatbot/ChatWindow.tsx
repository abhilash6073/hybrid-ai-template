'use client';

import { useRef, useEffect, useState, useCallback, TouchEvent } from 'react';
import { useChatContext } from './ChatProvider';
import { ChatInput } from './ChatInput';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { cn, isMobile } from '@/lib/utils';
import { X, Minimize2, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ChatWindow() {
    const { messages, isLoading, isOpen, setIsOpen } = useChatContext();
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const [touchStart, setTouchStart] = useState<number | null>(null);
    const [touchEnd, setTouchEnd] = useState<number | null>(null);

    // Auto-scroll to bottom on new messages
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isLoading]);

    // Swipe to close (mobile)
    const minSwipeDistance = 100;

    const onTouchStart = useCallback((e: TouchEvent) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientY);
    }, []);

    const onTouchMove = useCallback((e: TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientY);
    }, []);

    const onTouchEnd = useCallback(() => {
        if (!touchStart || !touchEnd) return;

        const distance = touchEnd - touchStart;
        const isDownSwipe = distance > minSwipeDistance;

        if (isDownSwipe && isMobile()) {
            setIsOpen(false);
        }

        setTouchStart(null);
        setTouchEnd(null);
    }, [touchStart, touchEnd, setIsOpen]);

    if (!isOpen) return null;

    return (
        <div
            className={cn(
                'fixed z-40 flex flex-col',
                'bg-background border rounded-xl shadow-2xl',
                'transition-all duration-300 ease-out',
                'animate-slide-in',
                // Mobile: Full screen minus safe areas
                'bottom-0 left-0 right-0 h-[calc(100vh-80px)]',
                'sm:bottom-20 sm:right-4 sm:left-auto',
                // Desktop: Fixed size or expanded
                isExpanded
                    ? 'sm:w-[500px] sm:h-[700px]'
                    : 'sm:w-80 sm:h-96'
            )}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
        >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/50 rounded-t-xl">
                <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="font-semibold text-sm">AI Assistant</span>
                </div>
                <div className="flex items-center gap-1">
                    {/* Expand/Collapse (desktop only) */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 hidden sm:flex"
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        {isExpanded ? (
                            <Minimize2 className="h-4 w-4" />
                        ) : (
                            <Maximize2 className="h-4 w-4" />
                        )}
                    </Button>
                    {/* Close */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setIsOpen(false)}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Swipe indicator (mobile) */}
            <div className="sm:hidden flex justify-center py-2">
                <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4">
                {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                        <p className="text-lg font-medium">Welcome! 👋</p>
                        <p className="text-sm mt-1">How can I help you today?</p>
                    </div>
                ) : (
                    messages.map((message) => (
                        <MessageBubble key={message.id} message={message} />
                    ))
                )}

                {isLoading && <TypingIndicator />}

                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t safe-area-inset-bottom">
                <ChatInput />
            </div>
        </div>
    );
}
