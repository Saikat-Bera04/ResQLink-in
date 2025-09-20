const { gql } = require('apollo-server-express');

const typeDefs = gql`
  type Location {
    type: String!
    coordinates: [Float!]!
  }

  type NotificationPreferences {
    pushEnabled: Boolean!
    emailEnabled: Boolean!
    smsEnabled: Boolean!
  }

  type User {
    id: ID!
    email: String!
    firstName: String!
    lastName: String!
    phoneNumber: String!
    passportNumber: String
    nationality: String
    emergencyContacts: [EmergencyContact!]
    currentLocation: Location
    safetyStatus: String!
    notificationPreferences: NotificationPreferences!
    lastActive: String!
  }

  type EmergencyContact {
    id: ID!
    user: User!
    name: String!
    relationship: String!
    phoneNumber: String!
    email: String!
    isEmbassy: Boolean!
    embassyCountry: String
    notificationPreferences: NotificationPreferences!
  }

  type Alert {
    id: ID!
    title: String!
    description: String!
    type: String!
    severity: String!
    location: Location!
    radius: Float!
    startTime: String!
    endTime: String
    isActive: Boolean!
    source: String!
    translations: JSON
    evacuationRoutes: [EvacuationRoute!]
  }

  type EvacuationRoute {
    name: String!
    description: String!
    path: Location!
  }

  type SafetyReport {
    id: ID!
    user: User!
    location: Location!
    safetyLevel: String!
    description: String!
    category: String!
    images: [Image!]
    isVerified: Boolean!
    verifiedBy: User
    upvotes: [User!]!
    downvotes: [User!]!
    expiresAt: String!
    createdAt: String!
  }

  type Image {
    url: String!
    caption: String
    timestamp: String!
  }

  type SOSRequest {
    id: ID!
    user: User!
    location: Location!
    status: String!
    type: String!
    description: String
    medicalInfo: MedicalInfo
    responders: [Responder!]
    notifiedContacts: [NotifiedContact!]
    resolution: Resolution
    createdAt: String!
  }

  type MedicalInfo {
    bloodType: String
    allergies: [String!]
    medications: [String!]
    conditions: [String!]
  }

  type Responder {
    responderType: String!
    responderId: String!
    responseTime: String!
    status: String!
  }

  type NotifiedContact {
    contact: EmergencyContact!
    notifiedAt: String!
    notificationMethod: String!
    status: String!
  }

  type Resolution {
    resolvedAt: String!
    resolvedBy: String!
    resolutionNotes: String
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  scalar JSON

  type Query {
    me: User
    user(id: ID!): User
    nearbyUsers(latitude: Float!, longitude: Float!, distance: Float!): [User!]!
    alerts(type: String, severity: String): [Alert!]!
    activeAlerts: [Alert!]!
    nearbyAlerts(latitude: Float!, longitude: Float!, distance: Float!): [Alert!]!
    safetyReports(category: String): [SafetyReport!]!
    nearbySafetyReports(latitude: Float!, longitude: Float!, distance: Float!): [SafetyReport!]!
    sosRequests(status: String): [SOSRequest!]!
    activeSosRequests: [SOSRequest!]!
    emergencyContacts: [EmergencyContact!]!
  }

  type Mutation {
    # Auth mutations
    register(input: RegisterInput!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    updateProfile(input: UpdateProfileInput!): User!
    
    # Emergency contact mutations
    addEmergencyContact(input: EmergencyContactInput!): EmergencyContact!
    updateEmergencyContact(id: ID!, input: EmergencyContactInput!): EmergencyContact!
    removeEmergencyContact(id: ID!): Boolean!
    
    # Location and safety mutations
    updateLocation(latitude: Float!, longitude: Float!): User!
    updateSafetyStatus(status: String!): User!
    
    # Alert mutations
    createAlert(input: AlertInput!): Alert!
    updateAlert(id: ID!, input: AlertInput!): Alert!
    deleteAlert(id: ID!): Boolean!
    
    # Safety report mutations
    createSafetyReport(input: SafetyReportInput!): SafetyReport!
    updateSafetyReport(id: ID!, input: SafetyReportInput!): SafetyReport!
    verifySafetyReport(id: ID!): SafetyReport!
    voteSafetyReport(id: ID!, vote: String!): SafetyReport!
    
    # SOS mutations
    createSosRequest(input: SOSRequestInput!): SOSRequest!
    updateSosRequest(id: ID!, input: SOSRequestInput!): SOSRequest!
    cancelSosRequest(id: ID!): SOSRequest!
    resolveSosRequest(id: ID!, resolution: ResolutionInput!): SOSRequest!
  }

  type Subscription {
    alertCreated: Alert!
    alertUpdated: Alert!
    sosRequestCreated: SOSRequest!
    sosRequestUpdated: SOSRequest!
    safetyReportCreated: SafetyReport!
    userLocationUpdated(userId: ID!): Location!
    userSafetyStatusUpdated(userId: ID!): String!
  }

  input RegisterInput {
    email: String!
    password: String!
    firstName: String!
    lastName: String!
    phoneNumber: String!
    passportNumber: String
    nationality: String
  }

  input UpdateProfileInput {
    firstName: String
    lastName: String
    phoneNumber: String
    passportNumber: String
    nationality: String
    notificationPreferences: NotificationPreferencesInput
  }

  input NotificationPreferencesInput {
    pushEnabled: Boolean
    emailEnabled: Boolean
    smsEnabled: Boolean
  }

  input EmergencyContactInput {
    name: String!
    relationship: String!
    phoneNumber: String!
    email: String!
    isEmbassy: Boolean
    embassyCountry: String
    notificationPreferences: NotificationPreferencesInput
  }

  input AlertInput {
    title: String!
    description: String!
    type: String!
    severity: String!
    latitude: Float!
    longitude: Float!
    radius: Float!
    startTime: String
    endTime: String
    translations: JSON
    evacuationRoutes: [EvacuationRouteInput!]
  }

  input EvacuationRouteInput {
    name: String!
    description: String!
    path: [Float!]!
  }

  input SafetyReportInput {
    latitude: Float!
    longitude: Float!
    safetyLevel: String!
    description: String!
    category: String!
    images: [ImageInput!]
  }

  input ImageInput {
    url: String!
    caption: String
  }

  input SOSRequestInput {
    latitude: Float!
    longitude: Float!
    type: String!
    description: String
    medicalInfo: MedicalInfoInput
  }

  input MedicalInfoInput {
    bloodType: String
    allergies: [String!]
    medications: [String!]
    conditions: [String!]
  }

  input ResolutionInput {
    resolvedBy: String!
    resolutionNotes: String
  }
`;

module.exports = typeDefs;