"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {toast} from 'sonner'

import { 
    createMessage,
    listMessages,
    updateMessage,
    deleteMessage
 } from "@/features/messages/actions/messages.action"
import { queryKeys } from "@/features/conversation/hooks/query-keys"

 /** Load message for one conversation.  */
 export function useMessages(conversationId: string | undefined){
    return useQuery({
        queryKey: queryKeys.messages.byConversation(conversationId ?? "none"),
        queryFn: ()=> listMessages(conversationId!),
        enabled: Boolean(conversationId),
    })
 }

 /**
  * send a user message.
  * After success we refresh messages + the sidebar (title / lastMessageAt).
  */

 export function userCreateMessage(conversationId: string){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (content: string) => createMessage(conversationId, content),
        onSuccess: ()=>{
            void queryClient.invalidateQueries({
                queryKey: queryKeys.messages.byConversation(conversationId),
            });
            void queryClient.invalidateQueries({
                queryKey: queryKeys.conversations.all,
            })
        },
        onError: (error: Error)=> {
            toast.error(error.message || "Could not send message")
        }
    })
 }

 /** Edit an existing message */
 export function useUpdateConversation(conversationId: string){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({id, content}: {id: string; content: string})=> updateMessage(id, content),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: queryKeys.messages.byConversation(conversationId),
            })
        },
        onError: (error: Error)=> {
            toast.error(error.message || "Could not update message");
        }
    })
 }

 /**  Delete a message from the thread */
 export function useDeleteMessage(conversationId: string){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string)=> deleteMessage(id),
        onSuccess: ()=>{
            void queryClient.invalidateQueries({
                queryKey: queryKeys.messages.byConversation(conversationId)
            });
            toast.success("Message deleted");
        },
        onError: (error: Error)=>{
            toast.error(error.message || "Could not delete message");
        }
    })
 }