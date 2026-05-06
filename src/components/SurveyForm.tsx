import React, { useState, useEffect } from 'react';
import { UK_BIRD_NAMES } from '../data/birds';
import { db } from '../lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Send } from 'lucide-react';

export default function SurveyForm() {
  const [selectedBird, setSelectedBird] = useState(UK_BIRD_NAMES[0]);
  const [otherBirdName, setOtherBirdName] = useState("");
  const [count, setCount] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [anonUserId, setAnonUserId] = useState<string>("");

  useEffect(() => {
    let uid = '';
    try {
      uid = localStorage.getItem('anonUserId') || '';
    } catch (e) {
      console.warn('localStorage not available', e);
    }
    
    if (!uid) {
      uid = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);
      try {
        localStorage.setItem('anonUserId', uid);
      } catch (e) {}
    }
    setAnonUserId(uid);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (count < 1) return alert("Count must be at least 1");
    
    let finalBirdName = selectedBird === "Other" ? otherBirdName.trim() : selectedBird;
    if (!finalBirdName) return alert("Please specify the bird name");

    setIsSubmitting(true);
    try {
      const sightingId = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);
      const sightingData = {
        userId: anonUserId || 'anonymous',
        birdName: finalBirdName,
        count: Number(count),
        createdAt: serverTimestamp()
      };
      
      await setDoc(doc(db, 'sightings', sightingId), sightingData);
      setSuccessMsg("Sighting added to the Top 10 list!");
      setTimeout(() => setSuccessMsg(""), 3000);
      setCount(1);
      if (selectedBird === 'Other') {
        setOtherBirdName("");
      }
    } catch (error) {
      console.error(error);
      const errInfo = {
        error: error instanceof Error ? error.message : String(error),
        authInfo: { userId: null },
        operationType: 'create',
        path: 'sightings'
      };
      console.error('Firestore Error: ', JSON.stringify(errInfo));
      alert("Failed to save sighting.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl py-10 px-6 sm:px-10 max-w-2xl mx-auto border border-sand-200 shadow-xl shadow-sage-200/20">
      <h3 className="text-3xl font-bold text-sage-600 mb-2 text-center">Report a Sighting</h3>
      <p className="text-gray-500 mb-8 text-center bg-sage-50 px-4 py-2 rounded-xl inline-block mx-auto w-auto">
        Help us track UK wildlife!
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-sage-600 mb-2">Which bird did you see?</label>
          <select 
            value={selectedBird} 
            onChange={(e) => setSelectedBird(e.target.value)}
            className="w-full bg-sand-50 border border-sage-200 text-gray-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sage-400 focus:outline-none"
          >
            {UK_BIRD_NAMES.map(name => (
              <option key={name} value={name}>{name}</option>
            ))}
            <option value="Other">Other (Please specify)</option>
          </select>
        </div>

        {selectedBird === "Other" && (
          <div>
            <label className="block text-sm font-semibold text-sage-600 mb-2">Specify Bird Name</label>
            <input 
              type="text" 
              list="bird-suggestions"
              value={otherBirdName}
              onChange={(e) => setOtherBirdName(e.target.value)}
              placeholder="Start typing..."
              className="w-full bg-sand-50 border border-sage-200 text-gray-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sage-400 focus:outline-none"
              required
            />
            {/* Provide a massive datalist for autocomplete if it's 'Other' */}
            <datalist id="bird-suggestions">
              {UK_BIRD_NAMES.map(name => (
                <option key={name} value={name} />
              ))}
              <option value="Kingfisher" />
              <option value="Green Woodpecker" />
              <option value="Great Spotted Woodpecker" />
              <option value="Heron" />
            </datalist>
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold text-sage-600 mb-2">How many did you spot?</label>
          <input 
            type="number" 
            min="1" 
            max="1000"
            value={count} 
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full bg-sand-50 border border-sage-200 text-gray-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sage-400 focus:outline-none"
          />
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full py-4 rounded-xl bg-sage-500 text-white font-bold text-lg hover:bg-sage-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 shadow-lg shadow-sage-500/30"
        >
          {isSubmitting ? 'Saving...' : 'Submit Sighting'}
          <Send size={18} />
        </button>
        
        {successMsg && (
          <p className="text-center font-semibold text-sage-500 mt-4 animate-in fade-in zoom-in">{successMsg}</p>
        )}
      </form>
    </div>
  );
}
