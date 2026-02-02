'use client';

import { useRef, useEffect, useState, KeyboardEvent } from 'react';
import { useChatContext } from './ChatProvider';
import { Button } from '@/components/ui/button';
import { Send, Mic, MicOff, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ChatInput() {
    const { input, setInput, handleSubmit, isLoading, stop } = useChatContext();
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [isListening, setIsListening] = useState(false);
    const [speechSupported, setSpeechSupported] = useState(false);

    // Check for Web Speech API support
    useEffect(() => {
        setSpeechSupported('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
    }, []);

    // Auto-resize textarea
    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
        }
    }, [input]);

    // Handle keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    // Voice input handler
    const toggleVoiceInput = () => {
        if (!speechSupported) return;

        const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;

        if (isListening) {
            setIsListening(false);
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setInput((prev: string) => prev + transcript);
        };

        recognition.onerror = () => {
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    };

    return (
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
            <div className="relative flex-1">
                <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message..."
                    disabled={isLoading}
                    rows={1}
                    className={cn(
                        'w-full resize-none rounded-lg border border-input bg-background px-4 py-3 pr-12',
                        'text-sm placeholder:text-muted-foreground',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        'disabled:cursor-not-allowed disabled:opacity-50',
                        'min-h-[48px] max-h-[120px]'
                    )}
                />

                {/* Voice input button */}
                {speechSupported && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className={cn(
                            'absolute right-2 bottom-2 h-8 w-8',
                            isListening && 'text-destructive'
                        )}
                        onClick={toggleVoiceInput}
                        disabled={isLoading}
                    >
                        {isListening ? (
                            <MicOff className="h-4 w-4" />
                        ) : (
                            <Mic className="h-4 w-4" />
                        )}
                    </Button>
                )}
            </div>

            {isLoading ? (
                <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="h-12 w-12 shrink-0"
                    onClick={stop}
                >
                    <Loader2 className="h-5 w-5 animate-spin" />
                </Button>
            ) : (
                <Button
                    type="submit"
                    size="icon"
                    className="h-12 w-12 shrink-0"
                    disabled={!input.trim()}
                >
                    <Send className="h-5 w-5" />
                </Button>
            )}
        </form>
    );
}
