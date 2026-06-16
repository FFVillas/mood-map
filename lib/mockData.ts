import type { MoodEntry } from './storage';

// All mock entries concentrated in Indonesia & SE Asia for easy testing
const MOCK_ENTRIES: MoodEntry[] = [
  // Jakarta (dense cluster — good majority)
  { id: 'm1',  mood: 'good', lat: -6.175, lng: 106.827, date: '2026-06-14', createdAt: '' },
  { id: 'm2',  mood: 'good', lat: -6.195, lng: 106.845, date: '2026-06-14', createdAt: '' },
  { id: 'm3',  mood: 'good', lat: -6.210, lng: 106.852, date: '2026-06-14', createdAt: '' },
  { id: 'm4',  mood: 'good', lat: -6.185, lng: 106.835, date: '2026-06-14', createdAt: '' },
  { id: 'm5',  mood: 'good', lat: -6.220, lng: 106.820, date: '2026-06-14', createdAt: '' },
  { id: 'm6',  mood: 'good', lat: -6.165, lng: 106.865, date: '2026-06-14', createdAt: '' },
  { id: 'm7',  mood: 'bad',  lat: -6.230, lng: 106.880, date: '2026-06-14', createdAt: '' },
  { id: 'm8',  mood: 'bad',  lat: -6.250, lng: 106.895, date: '2026-06-14', createdAt: '' },
  { id: 'm9',  mood: 'bad',  lat: -6.240, lng: 106.872, date: '2026-06-14', createdAt: '' },

  // Bogor (close to Jakarta — should collide/overlap at low zoom)
  { id: 'm10', mood: 'good', lat: -6.595, lng: 106.810, date: '2026-06-14', createdAt: '' },
  { id: 'm11', mood: 'good', lat: -6.610, lng: 106.825, date: '2026-06-14', createdAt: '' },
  { id: 'm12', mood: 'bad',  lat: -6.580, lng: 106.800, date: '2026-06-14', createdAt: '' },

  // Bandung
  { id: 'm13', mood: 'good', lat: -6.914, lng: 107.609, date: '2026-06-14', createdAt: '' },
  { id: 'm14', mood: 'good', lat: -6.930, lng: 107.620, date: '2026-06-14', createdAt: '' },
  { id: 'm15', mood: 'bad',  lat: -6.900, lng: 107.595, date: '2026-06-14', createdAt: '' },
  { id: 'm16', mood: 'bad',  lat: -6.920, lng: 107.615, date: '2026-06-14', createdAt: '' },

  // Surabaya
  { id: 'm17', mood: 'good', lat: -7.245, lng: 112.738, date: '2026-06-14', createdAt: '' },
  { id: 'm18', mood: 'good', lat: -7.258, lng: 112.752, date: '2026-06-14', createdAt: '' },
  { id: 'm19', mood: 'good', lat: -7.235, lng: 112.725, date: '2026-06-14', createdAt: '' },
  { id: 'm20', mood: 'bad',  lat: -7.270, lng: 112.765, date: '2026-06-14', createdAt: '' },

  // Bali / Denpasar
  { id: 'm21', mood: 'good', lat: -8.650, lng: 115.216, date: '2026-06-14', createdAt: '' },
  { id: 'm22', mood: 'good', lat: -8.665, lng: 115.228, date: '2026-06-14', createdAt: '' },
  { id: 'm23', mood: 'good', lat: -8.638, lng: 115.205, date: '2026-06-14', createdAt: '' },
  { id: 'm24', mood: 'good', lat: -8.672, lng: 115.235, date: '2026-06-14', createdAt: '' },

  // Medan (North Sumatra)
  { id: 'm25', mood: 'bad',  lat: 3.590,  lng: 98.672,  date: '2026-06-14', createdAt: '' },
  { id: 'm26', mood: 'bad',  lat: 3.575,  lng: 98.658,  date: '2026-06-14', createdAt: '' },
  { id: 'm27', mood: 'good', lat: 3.605,  lng: 98.685,  date: '2026-06-14', createdAt: '' },

  // Makassar (Sulawesi)
  { id: 'm28', mood: 'good', lat: -5.148, lng: 119.432, date: '2026-06-14', createdAt: '' },
  { id: 'm29', mood: 'bad',  lat: -5.160, lng: 119.445, date: '2026-06-14', createdAt: '' },

  // Singapore (nearby, should show collision with Jakarta cluster at low zoom)
  { id: 'm30', mood: 'good', lat: 1.352,  lng: 103.820, date: '2026-06-14', createdAt: '' },
  { id: 'm31', mood: 'good', lat: 1.365,  lng: 103.835, date: '2026-06-14', createdAt: '' },
  { id: 'm32', mood: 'bad',  lat: 1.340,  lng: 103.808, date: '2026-06-14', createdAt: '' },

  // Kuala Lumpur
  { id: 'm33', mood: 'good', lat: 3.148,  lng: 101.695, date: '2026-06-14', createdAt: '' },
  { id: 'm34', mood: 'good', lat: 3.162,  lng: 101.710, date: '2026-06-14', createdAt: '' },
  { id: 'm35', mood: 'bad',  lat: 3.135,  lng: 101.682, date: '2026-06-14', createdAt: '' },

  // Bangkok
  { id: 'm36', mood: 'good', lat: 13.756, lng: 100.502, date: '2026-06-14', createdAt: '' },
  { id: 'm37', mood: 'bad',  lat: 13.742, lng: 100.488, date: '2026-06-14', createdAt: '' },

  // Ho Chi Minh City (very close to Bangkok cluster at low zoom — will collide)
  { id: 'm38', mood: 'good', lat: 10.823, lng: 106.630, date: '2026-06-14', createdAt: '' },
  { id: 'm39', mood: 'good', lat: 10.838, lng: 106.645, date: '2026-06-14', createdAt: '' },
  { id: 'm40', mood: 'bad',  lat: 10.810, lng: 106.618, date: '2026-06-14', createdAt: '' },

  // Manila
  { id: 'm41', mood: 'good', lat: 14.599, lng: 120.984, date: '2026-06-14', createdAt: '' },
  { id: 'm42', mood: 'bad',  lat: 14.585, lng: 120.970, date: '2026-06-14', createdAt: '' },
];

export function getMockEntries(): MoodEntry[] {
  return MOCK_ENTRIES;
}
