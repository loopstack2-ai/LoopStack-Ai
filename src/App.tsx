import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RecordingView } from './components/RecordingView';
import { TranscriptView } from './components/TranscriptView';
import { ShareView } from './components/ShareView';
import { View, Meeting } from './types';

const MOCK_MEETING: Meeting = {
  id: '1',
  title: 'Product Sync',
  date: 'October 24, 2023',
  duration: '42m 15s',
  speakers: 4,
  archiveNo: '492',
  segments: [
    {
      id: 's1',
      speakerId: 'S1',
      startTime: '00:00',
      endTime: '02:45',
      text: "Good morning, everyone. Let's dive right into the Q4 roadmap adjustments. Based on the feedback from the beta testing group, we need to reprioritize the mobile responsiveness of the analytics dashboard. It's becoming a bottleneck for our enterprise clients."
    },
    {
      id: 's2',
      speakerId: 'S2',
      startTime: '02:46',
      endTime: '05:11',
      isActive: true,
      text: "I agree with that. The telemetry data suggests 40% of our power users are accessing these reports on-the-go. If we don't fix the layout issues now, we're going to see a significant drop in engagement by the time the official launch rolls around."
    },
    {
      id: 's3',
      speakerId: 'S3',
      startTime: '05:12',
      endTime: '08:30',
      text: "The engineering team has estimated about two sprints to get the responsive overhaul done. This might push back the dark mode release to early January. Are we comfortable with that tradeoff? I need a decision by EOD to adjust the resource allocation."
    },
    {
      id: 's4',
      speakerId: 'S1',
      startTime: '08:31',
      endTime: '10:00',
      text: "Dark mode is aesthetic, analytics accessibility is functional. Let's make the call: we delay dark mode. Focus everything on the dashboard layout for the next month."
    }
  ]
};

export default function App() {
  const [currentView, setCurrentView] = useState<View>('recording');

  return (
    <div className="h-screen w-full overflow-hidden bg-surface">
      <AnimatePresence mode="wait">
        {currentView === 'recording' && (
          <motion.div
            key="recording"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full"
          >
            <RecordingView onStop={() => setCurrentView('transcript')} />
          </motion.div>
        )}

        {currentView === 'transcript' && (
          <motion.div
            key="transcript"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-full"
          >
            <TranscriptView 
              meeting={MOCK_MEETING} 
              onShare={() => setCurrentView('share')} 
            />
          </motion.div>
        )}

        {currentView === 'share' && (
          <motion.div
            key="share"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="h-full"
          >
            <ShareView onClose={() => setCurrentView('transcript')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
