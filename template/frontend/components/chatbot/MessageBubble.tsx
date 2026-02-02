'use client';

import { type Message } from '@/lib/chatbot';
import { cn, formatMessageTime } from '@/lib/utils';
import { User, Bot, ExternalLink } from 'lucide-react';

interface MessageBubbleProps {
    message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
    const isUser = message.role === 'user';

    return (
        <div
            className={cn(
                'flex gap-3 animate-fade-in',
                isUser ? 'flex-row-reverse' : 'flex-row'
            )}
        >
            {/* Avatar */}
            <div
                className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                    isUser
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                )}
            >
                {isUser ? (
                    <User className="h-4 w-4" />
                ) : (
                    <Bot className="h-4 w-4" />
                )}
            </div>

            {/* Message Content */}
            <div
                className={cn(
                    'flex flex-col max-w-[75%]',
                    isUser ? 'items-end' : 'items-start'
                )}
            >
                <div
                    className={cn(
                        'rounded-2xl px-4 py-2 text-sm',
                        isUser
                            ? 'bg-primary text-primary-foreground rounded-br-sm'
                            : 'bg-muted text-foreground rounded-bl-sm'
                    )}
                >
                    <p className="whitespace-pre-wrap break-words">{message.content}</p>
                </div>

                {/* Sources (for RAG responses) */}
                {message.sources && message.sources.length > 0 && (
                    <div className="mt-2 space-y-1">
                        <p className="text-xs text-muted-foreground font-medium">Sources:</p>
                        {message.sources.map((source, index) => (
                            <div
                                key={source.id || index}
                                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <ExternalLink className="h-3 w-3" />
                                <span className="truncate max-w-[200px]">
                                    {(source.metadata?.title as string) || `Source ${index + 1}`}
                                </span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Timestamp */}
                <span className="mt-1 text-xs text-muted-foreground">
                    {formatMessageTime(message.createdAt)}
                </span>
            </div>
        </div>
    );
}
