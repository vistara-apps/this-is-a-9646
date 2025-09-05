import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Users, MapPin, Clock, AlertCircle, Phone } from 'lucide-react';

function RecordingInterface({ user, currentState, onRequiresPremium }) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordings, setRecordings] = useState([]);
  const [alertSent, setAlertSent] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRecording) {
      intervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRecording]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startRecording = async () => {
    // In real app, would request microphone permission and start recording
    if (user?.subscriptionStatus !== 'pro' && onRequiresPremium()) {
      return;
    }

    try {
      // Mock recording start
      setIsRecording(true);
      setRecordingTime(0);
      setAlertSent(false);
    } catch (error) {
      console.error('Failed to start recording:', error);
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    
    // Save recording to list
    const newRecording = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      duration: recordingTime,
      location: `${currentState} (Mock Location)`,
      notes: ''
    };
    
    setRecordings(prev => [newRecording, ...prev]);
    setRecordingTime(0);
  };

  const sendAlert = () => {
    // Mock sending alert to emergency contacts
    setAlertSent(true);
    // In real app, would send SMS/call to emergency contacts with location
  };

  const emergencyContacts = [
    { name: 'Emergency Contact 1', phone: '+1 (555) 123-4567' },
    { name: 'Emergency Contact 2', phone: '+1 (555) 987-6543' },
  ];

  return (
    <div className="min-h-screen pt-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Mic className="h-8 w-8 mr-3" />
            Incident Recording
          </h1>
          <p className="text-white/70 mt-2">
            Discreetly record interactions and alert emergency contacts.
          </p>
        </div>

        {/* Recording controls */}
        <div className="gradient-card rounded-xl p-8 mb-8">
          <div className="text-center">
            <div className="mb-6">
              <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full transition-all duration-300 ${
                isRecording 
                  ? 'bg-red-500/20 border-4 border-red-500 animate-pulse' 
                  : 'bg-accent/20 border-4 border-accent'
              }`}>
                {isRecording ? (
                  <Square className="h-8 w-8 text-red-400" />
                ) : (
                  <Mic className="h-8 w-8 text-accent" />
                )}
              </div>
            </div>

            <div className="mb-6">
              <div className="text-3xl font-bold text-white mb-2">
                {formatTime(recordingTime)}
              </div>
              <div className="text-white/70">
                {isRecording ? 'Recording in progress...' : 'Ready to record'}
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  className="bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-250 flex items-center space-x-2"
                >
                  <Mic className="h-5 w-5" />
                  <span>Start Recording</span>
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-250 flex items-center space-x-2"
                >
                  <Square className="h-5 w-5" />
                  <span>Stop Recording</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Emergency alerts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="gradient-card rounded-xl p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Emergency Contacts
            </h3>
            <div className="space-y-3">
              {emergencyContacts.map((contact, index) => (
                <div key={index} className="flex items-center justify-between glass-effect rounded-lg p-3">
                  <div>
                    <div className="text-white font-medium">{contact.name}</div>
                    <div className="text-white/70 text-sm">{contact.phone}</div>
                  </div>
                  <button className="text-accent hover:text-accent/80">
                    <Phone className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={sendAlert}
              disabled={alertSent}
              className={`w-full mt-4 py-2 px-4 rounded-lg font-medium transition-colors ${
                alertSent
                  ? 'bg-green-500/20 text-green-400 cursor-not-allowed'
                  : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
              }`}
            >
              {alertSent ? '✓ Alert Sent' : 'Send Emergency Alert'}
            </button>
          </div>

          <div className="gradient-card rounded-xl p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center">
              <MapPin className="h-5 w-5 mr-2" />
              Current Location
            </h3>
            <div className="glass-effect rounded-lg p-4">
              <div className="text-white font-medium mb-2">Location Tracking</div>
              <div className="text-white/70 text-sm mb-3">
                {currentState}, United States
              </div>
              <div className="text-white/50 text-xs">
                GPS coordinates will be included in emergency alerts
              </div>
            </div>
            <div className="mt-4 p-3 bg-amber-500/20 rounded-lg">
              <div className="flex items-start space-x-2">
                <AlertCircle className="h-4 w-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <p className="text-amber-400 text-xs">
                  Recording may not be legal in all circumstances. Know your local laws.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent recordings */}
        {recordings.length > 0 && (
          <div className="gradient-card rounded-xl p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Recent Recordings
            </h3>
            <div className="space-y-3">
              {recordings.map((recording) => (
                <div key={recording.id} className="glass-effect rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-medium">
                        Recording #{recording.id}
                      </div>
                      <div className="text-white/70 text-sm">
                        {new Date(recording.timestamp).toLocaleString()} • {formatTime(recording.duration)}
                      </div>
                      <div className="text-white/50 text-sm">{recording.location}</div>
                    </div>
                    <button className="text-accent hover:text-accent/80 text-sm font-medium">
                      Share →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default RecordingInterface;