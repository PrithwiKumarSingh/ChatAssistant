import { getConversation } from "@/features/conversation/actions/conversation-action";
import { notFound } from "next/navigation";

type ConversationPageProps = {
  params : Promise<{id: string}>;
}

const page = async ({params}:ConversationPageProps) => {
    
    const {id} = await params;

    try {
      await getConversation(id)
    } catch (error) {
      notFound()
    }

  return (
    <div className='text-4xl font-bold text-blue-500'>Hello: {id}</div>
  )
}

export default page