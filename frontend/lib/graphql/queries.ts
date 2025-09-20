import { gql } from '@apollo/client';

// User queries
export const GET_ME = gql`
  query GetMe {
    me {
      id
      email
      firstName
      lastName
      phoneNumber
      passportNumber
      nationality
      currentLocation {
        type
        coordinates
      }
      safetyStatus
      notificationPreferences {
        pushEnabled
        emailEnabled
        smsEnabled
      }
      emergencyContacts {
        id
        name
        relationship
        phoneNumber
        email
        isEmbassy
        embassyCountry
      }
      lastActive
    }
  }
`;

export const GET_NEARBY_USERS = gql`
  query GetNearbyUsers($latitude: Float!, $longitude: Float!, $distance: Float!) {
    nearbyUsers(latitude: $latitude, longitude: $longitude, distance: $distance) {
      id
      firstName
      lastName
      safetyStatus
      currentLocation {
        coordinates
      }
      lastActive
    }
  }
`;

// Alert queries
export const GET_ACTIVE_ALERTS = gql`
  query GetActiveAlerts {
    activeAlerts {
      id
      title
      description
      type
      severity
      location {
        coordinates
      }
      radius
      startTime
      endTime
      isActive
      source
      evacuationRoutes {
        name
        description
        path {
          coordinates
        }
      }
    }
  }
`;

export const GET_NEARBY_ALERTS = gql`
  query GetNearbyAlerts($latitude: Float!, $longitude: Float!, $distance: Float!) {
    nearbyAlerts(latitude: $latitude, longitude: $longitude, distance: $distance) {
      id
      title
      description
      type
      severity
      location {
        coordinates
      }
      radius
      startTime
      endTime
      isActive
      source
      evacuationRoutes {
        name
        description
        path {
          coordinates
        }
      }
    }
  }
`;

// Safety Report queries
export const GET_SAFETY_REPORTS = gql`
  query GetSafetyReports($category: String) {
    safetyReports(category: $category) {
      id
      user {
        id
        firstName
        lastName
      }
      location {
        coordinates
      }
      safetyLevel
      description
      category
      images {
        url
        caption
        timestamp
      }
      isVerified
      verifiedBy {
        id
        firstName
        lastName
      }
      upvotes {
        id
      }
      downvotes {
        id
      }
      expiresAt
      createdAt
    }
  }
`;

export const GET_NEARBY_SAFETY_REPORTS = gql`
  query GetNearbySafetyReports($latitude: Float!, $longitude: Float!, $distance: Float!) {
    nearbySafetyReports(latitude: $latitude, longitude: $longitude, distance: $distance) {
      id
      user {
        id
        firstName
        lastName
      }
      location {
        coordinates
      }
      safetyLevel
      description
      category
      images {
        url
        caption
        timestamp
      }
      isVerified
      verifiedBy {
        id
        firstName
        lastName
      }
      upvotes {
        id
      }
      downvotes {
        id
      }
      expiresAt
      createdAt
    }
  }
`;

// SOS queries
export const GET_ACTIVE_SOS_REQUESTS = gql`
  query GetActiveSosRequests {
    activeSosRequests {
      id
      user {
        id
        firstName
        lastName
        phoneNumber
      }
      location {
        coordinates
      }
      status
      type
      description
      medicalInfo {
        bloodType
        allergies
        medications
        conditions
      }
      responders {
        responderType
        responderId
        responseTime
        status
      }
      notifiedContacts {
        contact {
          id
          name
          phoneNumber
          email
        }
        notifiedAt
        notificationMethod
        status
      }
      createdAt
    }
  }
`;

// Emergency Contacts
export const GET_EMERGENCY_CONTACTS = gql`
  query GetEmergencyContacts {
    emergencyContacts {
      id
      name
      relationship
      phoneNumber
      email
      isEmbassy
      embassyCountry
      notificationPreferences {
        pushEnabled
        emailEnabled
        smsEnabled
      }
    }
  }
`;
