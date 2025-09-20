import { gql } from '@apollo/client';

// Alert subscriptions
export const ALERT_CREATED = gql`
  subscription AlertCreated {
    alertCreated {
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

export const ALERT_UPDATED = gql`
  subscription AlertUpdated {
    alertUpdated {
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

// SOS subscriptions
export const SOS_REQUEST_CREATED = gql`
  subscription SosRequestCreated {
    sosRequestCreated {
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
      createdAt
    }
  }
`;

export const SOS_REQUEST_UPDATED = gql`
  subscription SosRequestUpdated {
    sosRequestUpdated {
      id
      status
      type
      description
      responders {
        responderType
        responderId
        responseTime
        status
      }
    }
  }
`;

// Safety Report subscriptions
export const SAFETY_REPORT_CREATED = gql`
  subscription SafetyReportCreated {
    safetyReportCreated {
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
      createdAt
    }
  }
`;

// User location and status subscriptions
export const USER_LOCATION_UPDATED = gql`
  subscription UserLocationUpdated($userId: ID!) {
    userLocationUpdated(userId: $userId) {
      type
      coordinates
    }
  }
`;

export const USER_SAFETY_STATUS_UPDATED = gql`
  subscription UserSafetyStatusUpdated($userId: ID!) {
    userSafetyStatusUpdated(userId: $userId)
  }
`;
