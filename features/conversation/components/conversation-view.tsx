"use client"
import React from 'react'

import { type UIMessage } from 'ai'
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { useQueryClient } from '@tanstack/react-query';
import { useConvesation } from './use-conversation';

type ConversationViewProps = {
    conversationId : string;
    initialMessages: UIMessage[];
}

const ConversationView = ({conversationId, initialMessages}: ConversationViewProps) => {

    const queryClient = useQueryClient();
    const {data: conversation} = useConvesation()
  return(
    <div className='flex h-full min-h-0 flex-1 flex-col'>
        <header className='flex h-14 shrink-0 items-center gap-2 border-b px-3'>
            <SidebarTrigger/>
            <Separator orientation="vertical" className="mx-1 h-4" />
            <h1 className='truncate text-sm font-medium'>
                {title}
            </h1>
        </header>

        {
            Message.length === 0 ? ( <ChatEmpty/>) : (
                <ChatMessages messages={messages} status={status} />
            )
        }
 
        <ChatComposer 
            onSend={(text)=> {
                void sendTaskMessage({text});
            }}
            isSending={status !== "ready"}
            autoFocus
            />
    </div>
  )
}

export default ConversationView