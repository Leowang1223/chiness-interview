import VideoCard from './VideoCard'
import TTSControls from './TTSControls'
import { useInterviewFlow } from '@/lib/useInterviewFlow'

export type TutorPaneProps = {
  flow: ReturnType<typeof useInterviewFlow>
}

export default function TutorPane({ flow }: TutorPaneProps) {
  const currentQuestion = flow.currentIndex >= 0 && flow.currentIndex < flow.questions.length 
    ? (flow.questions[flow.currentIndex]?.question as string) 
    : undefined

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <VideoCard question={currentQuestion} currentVideo={flow.currentVideo} />
      </div>
      
      <div className="border-t border-gray-200 my-4 mx-4"></div>
      
      <div className="px-4 pb-4">
        <TTSControls flow={flow} onTimingUpdate={flow.updateTimingData} />
      </div>
    </div>
  )
}
