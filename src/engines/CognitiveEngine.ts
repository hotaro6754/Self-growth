import { Note } from '../types/pgos';

export class CognitiveEngine {
  createNote(title: string, content: string, tags: string[] = []): Note {
    return {
      id: crypto.randomUUID(),
      title,
      content,
      tags,
      createdAt: new Date()
    };
  }

  analyzeSentiment(content: string): 'positive' | 'negative' | 'neutral' {
    // Placeholder for sentiment analysis
    const positiveWords = ['good', 'great', 'excellent', 'happy', 'productive'];
    const negativeWords = ['bad', 'terrible', 'sad', 'unproductive', 'tired'];
    
    let score = 0;
    const words = content.toLowerCase().split(/\s+/);
    
    words.forEach(word => {
      if (positiveWords.includes(word)) score++;
      if (negativeWords.includes(word)) score--;
    });
    
    if (score > 0) return 'positive';
    if (score < 0) return 'negative';
    return 'neutral';
  }
}
