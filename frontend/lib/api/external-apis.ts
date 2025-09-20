// External API integrations for ResQLink

// Weather API integration
export interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  alerts: WeatherAlert[];
}

export interface WeatherAlert {
  title: string;
  description: string;
  severity: 'minor' | 'moderate' | 'severe' | 'extreme';
  startTime: string;
  endTime: string;
}

export async function getWeatherData(lat: number, lon: number): Promise<WeatherData | null> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
    if (!apiKey) {
      console.warn('Weather API key not configured');
      return null;
    }

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Weather API request failed');
    }

    const data = await response.json();
    
    return {
      temperature: data.main.temp,
      condition: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      alerts: [] // Weather alerts would come from a separate endpoint
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return null;
  }
}

// Emergency Services API integration
export interface EmergencyService {
  type: 'police' | 'fire' | 'medical' | 'embassy';
  name: string;
  phoneNumber: string;
  address: string;
  distance: number;
  isOpen24h: boolean;
}

export async function getNearbyEmergencyServices(
  lat: number, 
  lon: number, 
  radius: number = 5000
): Promise<EmergencyService[]> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      console.warn('Google Maps API key not configured');
      return [];
    }

    // This would integrate with Google Places API or similar
    // For now, returning mock data structure
    const services: EmergencyService[] = [
      {
        type: 'police',
        name: 'Local Police Station',
        phoneNumber: '911',
        address: 'Emergency services address',
        distance: 1200,
        isOpen24h: true
      },
      {
        type: 'medical',
        name: 'Emergency Hospital',
        phoneNumber: '911',
        address: 'Hospital address',
        distance: 800,
        isOpen24h: true
      }
    ];

    return services;
  } catch (error) {
    console.error('Error fetching emergency services:', error);
    return [];
  }
}

// Travel Advisory API integration
export interface TravelAdvisory {
  country: string;
  level: 1 | 2 | 3 | 4;
  title: string;
  summary: string;
  details: string;
  lastUpdated: string;
}

export async function getTravelAdvisory(country: string): Promise<TravelAdvisory | null> {
  try {
    // This would integrate with government travel advisory APIs
    // For now, returning mock structure
    return {
      country,
      level: 2,
      title: 'Exercise Increased Caution',
      summary: 'Exercise increased caution due to various factors.',
      details: 'Detailed travel advisory information would be here.',
      lastUpdated: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error fetching travel advisory:', error);
    return null;
  }
}

// Geocoding utilities
export interface GeocodingResult {
  address: string;
  city: string;
  country: string;
  countryCode: string;
  coordinates: [number, number];
}

export async function reverseGeocode(lat: number, lon: number): Promise<GeocodingResult | null> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      console.warn('Google Maps API key not configured');
      return null;
    }

    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lon}&key=${apiKey}`
    );

    if (!response.ok) {
      throw new Error('Geocoding API request failed');
    }

    const data = await response.json();
    
    if (data.results && data.results.length > 0) {
      const result = data.results[0];
      const addressComponents = result.address_components;
      
      const city = addressComponents.find((comp: any) => 
        comp.types.includes('locality') || comp.types.includes('administrative_area_level_1')
      )?.long_name || '';
      
      const country = addressComponents.find((comp: any) => 
        comp.types.includes('country')
      )?.long_name || '';
      
      const countryCode = addressComponents.find((comp: any) => 
        comp.types.includes('country')
      )?.short_name || '';

      return {
        address: result.formatted_address,
        city,
        country,
        countryCode,
        coordinates: [lat, lon]
      };
    }

    return null;
  } catch (error) {
    console.error('Error with reverse geocoding:', error);
    return null;
  }
}

// SMS/Communication API integration (Twilio)
export async function sendEmergencySMS(
  phoneNumber: string, 
  message: string, 
  location?: { lat: number; lon: number }
): Promise<boolean> {
  try {
    // This would be handled by the backend API
    const response = await fetch('/api/emergency/send-sms', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        phoneNumber,
        message,
        location
      })
    });

    return response.ok;
  } catch (error) {
    console.error('Error sending emergency SMS:', error);
    return false;
  }
}
