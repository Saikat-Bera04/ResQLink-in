import { gql } from '@apollo/client';

// Auth mutations
export const REGISTER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        email
        firstName
        lastName
        phoneNumber
        passportNumber
        nationality
      }
    }
  }
`;

export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        email
        firstName
        lastName
        phoneNumber
        safetyStatus
        currentLocation {
          coordinates
        }
      }
    }
  }
`;

export const UPDATE_PROFILE = gql`
  mutation UpdateProfile($input: UpdateProfileInput!) {
    updateProfile(input: $input) {
      id
      firstName
      lastName
      phoneNumber
      passportNumber
      nationality
      notificationPreferences {
        pushEnabled
        emailEnabled
        smsEnabled
      }
    }
  }
`;

// Emergency Contact mutations
export const ADD_EMERGENCY_CONTACT = gql`
  mutation AddEmergencyContact($input: EmergencyContactInput!) {
    addEmergencyContact(input: $input) {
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

export const UPDATE_EMERGENCY_CONTACT = gql`
  mutation UpdateEmergencyContact($id: ID!, $input: EmergencyContactInput!) {
    updateEmergencyContact(id: $id, input: $input) {
      id
      name
      relationship
      phoneNumber
      email
      isEmbassy
      embassyCountry
    }
  }
`;

export const REMOVE_EMERGENCY_CONTACT = gql`
  mutation RemoveEmergencyContact($id: ID!) {
    removeEmergencyContact(id: $id)
  }
`;

// Location and Safety mutations
export const UPDATE_LOCATION = gql`
  mutation UpdateLocation($latitude: Float!, $longitude: Float!) {
    updateLocation(latitude: $latitude, longitude: $longitude) {
      id
      currentLocation {
        type
        coordinates
      }
    }
  }
`;

export const UPDATE_SAFETY_STATUS = gql`
  mutation UpdateSafetyStatus($status: String!) {
    updateSafetyStatus(status: $status) {
      id
      safetyStatus
    }
  }
`;

// Alert mutations
export const CREATE_ALERT = gql`
  mutation CreateAlert($input: AlertInput!) {
    createAlert(input: $input) {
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
    }
  }
`;

// Safety Report mutations
export const CREATE_SAFETY_REPORT = gql`
  mutation CreateSafetyReport($input: SafetyReportInput!) {
    createSafetyReport(input: $input) {
      id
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
      createdAt
    }
  }
`;

export const VOTE_SAFETY_REPORT = gql`
  mutation VoteSafetyReport($id: ID!, $vote: String!) {
    voteSafetyReport(id: $id, vote: $vote) {
      id
      upvotes {
        id
      }
      downvotes {
        id
      }
    }
  }
`;

// SOS mutations
export const CREATE_SOS_REQUEST = gql`
  mutation CreateSosRequest($input: SOSRequestInput!) {
    createSosRequest(input: $input) {
      id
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
      createdAt
    }
  }
`;

export const UPDATE_SOS_REQUEST = gql`
  mutation UpdateSosRequest($id: ID!, $input: SOSRequestInput!) {
    updateSosRequest(id: $id, input: $input) {
      id
      status
      type
      description
    }
  }
`;

export const CANCEL_SOS_REQUEST = gql`
  mutation CancelSosRequest($id: ID!) {
    cancelSosRequest(id: $id) {
      id
      status
    }
  }
`;
