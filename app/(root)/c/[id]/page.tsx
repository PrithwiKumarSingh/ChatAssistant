
type ConversationPageProps = {
  params : Promise<{id: string}>;
}

const page = async ({params}:ConversationPageProps) => {
    
    const {id} = await params;
  return (
    <div className='text-4xl font-bold text-blue-500'>Hello: {id}</div>
  )
}

export default page