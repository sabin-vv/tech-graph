/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query GetRecentActivity($limit: Int, $cursor: String) {\n    recentActivity(limit: $limit, cursor: $cursor) {\n      items {\n        id\n        action\n        entityType\n        summary\n        createdAt\n      }\n      nextCursor\n      hasMore\n    }\n  }\n": typeof types.GetRecentActivityDocument,
    "\n  mutation Login($email: String!, $password: String!) {\n    login(email: $email, password: $password) {\n      user {\n        id\n        name\n        email\n      }\n    }\n  }\n": typeof types.LoginDocument,
    "\n  mutation ChangePassword($currentPassword: String!, $newPassword: String!) {\n    changePassword(\n      currentPassword: $currentPassword\n      newPassword: $newPassword\n    )\n  }\n": typeof types.ChangePasswordDocument,
    "\n  mutation Signup($input: SignupInput!, $verificationToken: String!) {\n    signup(input: $input, verificationToken: $verificationToken) {\n      user {\n        id\n        name\n        email\n      }\n    }\n  }\n": typeof types.SignupDocument,
    "\n  mutation Logout {\n    logout\n  }\n": typeof types.LogoutDocument,
    "\n  mutation CreateSignupOtp($email: String!) {\n    createSignupOtp(email: $email) {\n      challengeId\n      expiresIn\n    }\n  }\n": typeof types.CreateSignupOtpDocument,
    "\n  mutation VerifySignupOtp(\n    $email: String!\n    $challengeId: ID!\n    $otp: String!\n  ) {\n    verifySignupOtp(email: $email, challengeId: $challengeId, otp: $otp) {\n      verificationToken\n    }\n  }\n": typeof types.VerifySignupOtpDocument,
    "\n  mutation UpdateProfile($input: UpdateProfileInput!) {\n    updateProfile(input: $input) {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n": typeof types.UpdateProfileDocument,
    "\n  mutation CreateAvatarUploadUrl($input: CreateAvatarUploadUrlInput!) {\n    createAvatarUploadUrl(input: $input) {\n      uploadUrl\n      objectKey\n      contentType\n      expiresIn\n    }\n  }\n": typeof types.CreateAvatarUploadUrlDocument,
    "\n  mutation ConfirmAvatarUpload($objectKey: String!) {\n    confirmAvatarUpload(objectKey: $objectKey) {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n": typeof types.ConfirmAvatarUploadDocument,
    "\n  query ME {\n    me {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n": typeof types.MeDocument,
    "\n  query AccountPasswordStatus {\n    me {\n      hasPassword\n    }\n  }\n": typeof types.AccountPasswordStatusDocument,
    "\n  mutation CreateConnection($input: CreateConnectionInput!) {\n    createConnection(input: $input) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.CreateConnectionDocument,
    "\n  mutation UpdateConnection($id: ID!, $input: UpdateConnectionInput) {\n    updateConnection(id: $id, input: $input) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.UpdateConnectionDocument,
    "\n  mutation DeleteConnection($id: ID!) {\n    deleteConnection(id: $id)\n  }\n": typeof types.DeleteConnectionDocument,
    "\n  query GetConnections {\n    connections {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.GetConnectionsDocument,
    "\n  query GetConnectionsByKnowledge($id: ID!) {\n    connectionsByKnowledge(id: $id) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.GetConnectionsByKnowledgeDocument,
    "\n  query GetDashboardSummary {\n    dashboardSummary {\n      knowledgeCount\n      connectionCount\n      resourceCount\n      uniqueTagCount\n    }\n  }\n": typeof types.GetDashboardSummaryDocument,
    "\n  query GetRecentKnowledge {\n    knowledge {\n      id\n      title\n      type\n      tags\n      updatedAt\n    }\n  }\n": typeof types.GetRecentKnowledgeDocument,
    "\n  query GetRecentKnowledgeConnections {\n    connections {\n      source {\n        id\n      }\n      target {\n        id\n      }\n    }\n  }\n": typeof types.GetRecentKnowledgeConnectionsDocument,
    "\n  query GetGraphKnowledge {\n    knowledge {\n      id\n      title\n      description\n      type\n      tags\n    }\n  }\n": typeof types.GetGraphKnowledgeDocument,
    "\n  mutation DeleteKnowledge($id: ID!) {\n    deleteKnowledge(id: $id)\n  }\n": typeof types.DeleteKnowledgeDocument,
    "\n  query GetKnowledgeForConnection {\n    knowledge {\n      id\n      title\n      type\n      description\n    }\n  }\n": typeof types.GetKnowledgeForConnectionDocument,
    "\n  query GetKnowledge {\n    knowledge {\n      id\n      title\n      type\n      description\n      tags\n    }\n  }\n": typeof types.GetKnowledgeDocument,
    "\n  query GetKnowledgeForExplore {\n    knowledge {\n      id\n      title\n      type\n      description\n      tags\n      updatedAt\n    }\n  }\n": typeof types.GetKnowledgeForExploreDocument,
    "\n  query GetKnowledgeById($id: ID!) {\n    knowledgeById(id: $id) {\n      id\n      title\n      type\n      description\n      tags\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.GetKnowledgeByIdDocument,
    "\n  mutation CreateResource($input: CreateResourceInput!) {\n    createResource(input: $input) {\n      id\n      userId\n      knowledgeId\n      title\n      type\n      url\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.CreateResourceDocument,
    "\n  mutation UpdateResource($id: ID!, $input: UpdateResourceInput!) {\n    updateResource(id: $id, input: $input) {\n      id\n      userId\n      knowledgeId\n      title\n      type\n      url\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.UpdateResourceDocument,
    "\n  mutation DeleteResource($id: ID!) {\n    deleteResource(id: $id)\n  }\n": typeof types.DeleteResourceDocument,
    "\n  query GetResources {\n    resources {\n      id\n      userId\n      knowledgeId\n      title\n      url\n      type\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.GetResourcesDocument,
    "\n  query GetResourcesByKnowledge($id: ID!) {\n    resourcesByKnowledge(id: $id) {\n      id\n      userId\n      knowledgeId\n      title\n      url\n      type\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.GetResourcesByKnowledgeDocument,
    "\n  query GlobalSearch($query: String!, $limit: Int, $cursor: String) {\n    globalSearch(query: $query, limit: $limit, cursor: $cursor) {\n      items {\n        id\n        category\n        title\n        subtitle\n        href\n      }\n      nextCursor\n      hasMore\n    }\n  }\n": typeof types.GlobalSearchDocument,
    "\n  mutation UpdateUserSettings($input: UpdateUserSettingsInput!) {\n    updateUserSettings(input: $input) {\n      language\n      timeZone\n      dateFormat\n      theme\n      accentColor\n      inAppNotifications\n      emailNotifications\n    }\n  }\n": typeof types.UpdateUserSettingsDocument,
    "\n  query UserSettings {\n    userSettings {\n      language\n      timeZone\n      dateFormat\n      theme\n      accentColor\n      inAppNotifications\n      emailNotifications\n    }\n  }\n": typeof types.UserSettingsDocument,
    "\n  query GetPlatformStats {\n    platformStats {\n      knowledgeCount\n      connectionCount\n      tagCount\n      userCount\n    }\n  }\n": typeof types.GetPlatformStatsDocument,
};
const documents: Documents = {
    "\n  query GetRecentActivity($limit: Int, $cursor: String) {\n    recentActivity(limit: $limit, cursor: $cursor) {\n      items {\n        id\n        action\n        entityType\n        summary\n        createdAt\n      }\n      nextCursor\n      hasMore\n    }\n  }\n": types.GetRecentActivityDocument,
    "\n  mutation Login($email: String!, $password: String!) {\n    login(email: $email, password: $password) {\n      user {\n        id\n        name\n        email\n      }\n    }\n  }\n": types.LoginDocument,
    "\n  mutation ChangePassword($currentPassword: String!, $newPassword: String!) {\n    changePassword(\n      currentPassword: $currentPassword\n      newPassword: $newPassword\n    )\n  }\n": types.ChangePasswordDocument,
    "\n  mutation Signup($input: SignupInput!, $verificationToken: String!) {\n    signup(input: $input, verificationToken: $verificationToken) {\n      user {\n        id\n        name\n        email\n      }\n    }\n  }\n": types.SignupDocument,
    "\n  mutation Logout {\n    logout\n  }\n": types.LogoutDocument,
    "\n  mutation CreateSignupOtp($email: String!) {\n    createSignupOtp(email: $email) {\n      challengeId\n      expiresIn\n    }\n  }\n": types.CreateSignupOtpDocument,
    "\n  mutation VerifySignupOtp(\n    $email: String!\n    $challengeId: ID!\n    $otp: String!\n  ) {\n    verifySignupOtp(email: $email, challengeId: $challengeId, otp: $otp) {\n      verificationToken\n    }\n  }\n": types.VerifySignupOtpDocument,
    "\n  mutation UpdateProfile($input: UpdateProfileInput!) {\n    updateProfile(input: $input) {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n": types.UpdateProfileDocument,
    "\n  mutation CreateAvatarUploadUrl($input: CreateAvatarUploadUrlInput!) {\n    createAvatarUploadUrl(input: $input) {\n      uploadUrl\n      objectKey\n      contentType\n      expiresIn\n    }\n  }\n": types.CreateAvatarUploadUrlDocument,
    "\n  mutation ConfirmAvatarUpload($objectKey: String!) {\n    confirmAvatarUpload(objectKey: $objectKey) {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n": types.ConfirmAvatarUploadDocument,
    "\n  query ME {\n    me {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n": types.MeDocument,
    "\n  query AccountPasswordStatus {\n    me {\n      hasPassword\n    }\n  }\n": types.AccountPasswordStatusDocument,
    "\n  mutation CreateConnection($input: CreateConnectionInput!) {\n    createConnection(input: $input) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": types.CreateConnectionDocument,
    "\n  mutation UpdateConnection($id: ID!, $input: UpdateConnectionInput) {\n    updateConnection(id: $id, input: $input) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": types.UpdateConnectionDocument,
    "\n  mutation DeleteConnection($id: ID!) {\n    deleteConnection(id: $id)\n  }\n": types.DeleteConnectionDocument,
    "\n  query GetConnections {\n    connections {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": types.GetConnectionsDocument,
    "\n  query GetConnectionsByKnowledge($id: ID!) {\n    connectionsByKnowledge(id: $id) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": types.GetConnectionsByKnowledgeDocument,
    "\n  query GetDashboardSummary {\n    dashboardSummary {\n      knowledgeCount\n      connectionCount\n      resourceCount\n      uniqueTagCount\n    }\n  }\n": types.GetDashboardSummaryDocument,
    "\n  query GetRecentKnowledge {\n    knowledge {\n      id\n      title\n      type\n      tags\n      updatedAt\n    }\n  }\n": types.GetRecentKnowledgeDocument,
    "\n  query GetRecentKnowledgeConnections {\n    connections {\n      source {\n        id\n      }\n      target {\n        id\n      }\n    }\n  }\n": types.GetRecentKnowledgeConnectionsDocument,
    "\n  query GetGraphKnowledge {\n    knowledge {\n      id\n      title\n      description\n      type\n      tags\n    }\n  }\n": types.GetGraphKnowledgeDocument,
    "\n  mutation DeleteKnowledge($id: ID!) {\n    deleteKnowledge(id: $id)\n  }\n": types.DeleteKnowledgeDocument,
    "\n  query GetKnowledgeForConnection {\n    knowledge {\n      id\n      title\n      type\n      description\n    }\n  }\n": types.GetKnowledgeForConnectionDocument,
    "\n  query GetKnowledge {\n    knowledge {\n      id\n      title\n      type\n      description\n      tags\n    }\n  }\n": types.GetKnowledgeDocument,
    "\n  query GetKnowledgeForExplore {\n    knowledge {\n      id\n      title\n      type\n      description\n      tags\n      updatedAt\n    }\n  }\n": types.GetKnowledgeForExploreDocument,
    "\n  query GetKnowledgeById($id: ID!) {\n    knowledgeById(id: $id) {\n      id\n      title\n      type\n      description\n      tags\n      createdAt\n      updatedAt\n    }\n  }\n": types.GetKnowledgeByIdDocument,
    "\n  mutation CreateResource($input: CreateResourceInput!) {\n    createResource(input: $input) {\n      id\n      userId\n      knowledgeId\n      title\n      type\n      url\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": types.CreateResourceDocument,
    "\n  mutation UpdateResource($id: ID!, $input: UpdateResourceInput!) {\n    updateResource(id: $id, input: $input) {\n      id\n      userId\n      knowledgeId\n      title\n      type\n      url\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": types.UpdateResourceDocument,
    "\n  mutation DeleteResource($id: ID!) {\n    deleteResource(id: $id)\n  }\n": types.DeleteResourceDocument,
    "\n  query GetResources {\n    resources {\n      id\n      userId\n      knowledgeId\n      title\n      url\n      type\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": types.GetResourcesDocument,
    "\n  query GetResourcesByKnowledge($id: ID!) {\n    resourcesByKnowledge(id: $id) {\n      id\n      userId\n      knowledgeId\n      title\n      url\n      type\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n": types.GetResourcesByKnowledgeDocument,
    "\n  query GlobalSearch($query: String!, $limit: Int, $cursor: String) {\n    globalSearch(query: $query, limit: $limit, cursor: $cursor) {\n      items {\n        id\n        category\n        title\n        subtitle\n        href\n      }\n      nextCursor\n      hasMore\n    }\n  }\n": types.GlobalSearchDocument,
    "\n  mutation UpdateUserSettings($input: UpdateUserSettingsInput!) {\n    updateUserSettings(input: $input) {\n      language\n      timeZone\n      dateFormat\n      theme\n      accentColor\n      inAppNotifications\n      emailNotifications\n    }\n  }\n": types.UpdateUserSettingsDocument,
    "\n  query UserSettings {\n    userSettings {\n      language\n      timeZone\n      dateFormat\n      theme\n      accentColor\n      inAppNotifications\n      emailNotifications\n    }\n  }\n": types.UserSettingsDocument,
    "\n  query GetPlatformStats {\n    platformStats {\n      knowledgeCount\n      connectionCount\n      tagCount\n      userCount\n    }\n  }\n": types.GetPlatformStatsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetRecentActivity($limit: Int, $cursor: String) {\n    recentActivity(limit: $limit, cursor: $cursor) {\n      items {\n        id\n        action\n        entityType\n        summary\n        createdAt\n      }\n      nextCursor\n      hasMore\n    }\n  }\n"): (typeof documents)["\n  query GetRecentActivity($limit: Int, $cursor: String) {\n    recentActivity(limit: $limit, cursor: $cursor) {\n      items {\n        id\n        action\n        entityType\n        summary\n        createdAt\n      }\n      nextCursor\n      hasMore\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Login($email: String!, $password: String!) {\n    login(email: $email, password: $password) {\n      user {\n        id\n        name\n        email\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation Login($email: String!, $password: String!) {\n    login(email: $email, password: $password) {\n      user {\n        id\n        name\n        email\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ChangePassword($currentPassword: String!, $newPassword: String!) {\n    changePassword(\n      currentPassword: $currentPassword\n      newPassword: $newPassword\n    )\n  }\n"): (typeof documents)["\n  mutation ChangePassword($currentPassword: String!, $newPassword: String!) {\n    changePassword(\n      currentPassword: $currentPassword\n      newPassword: $newPassword\n    )\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Signup($input: SignupInput!, $verificationToken: String!) {\n    signup(input: $input, verificationToken: $verificationToken) {\n      user {\n        id\n        name\n        email\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation Signup($input: SignupInput!, $verificationToken: String!) {\n    signup(input: $input, verificationToken: $verificationToken) {\n      user {\n        id\n        name\n        email\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Logout {\n    logout\n  }\n"): (typeof documents)["\n  mutation Logout {\n    logout\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateSignupOtp($email: String!) {\n    createSignupOtp(email: $email) {\n      challengeId\n      expiresIn\n    }\n  }\n"): (typeof documents)["\n  mutation CreateSignupOtp($email: String!) {\n    createSignupOtp(email: $email) {\n      challengeId\n      expiresIn\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation VerifySignupOtp(\n    $email: String!\n    $challengeId: ID!\n    $otp: String!\n  ) {\n    verifySignupOtp(email: $email, challengeId: $challengeId, otp: $otp) {\n      verificationToken\n    }\n  }\n"): (typeof documents)["\n  mutation VerifySignupOtp(\n    $email: String!\n    $challengeId: ID!\n    $otp: String!\n  ) {\n    verifySignupOtp(email: $email, challengeId: $challengeId, otp: $otp) {\n      verificationToken\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateProfile($input: UpdateProfileInput!) {\n    updateProfile(input: $input) {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateProfile($input: UpdateProfileInput!) {\n    updateProfile(input: $input) {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateAvatarUploadUrl($input: CreateAvatarUploadUrlInput!) {\n    createAvatarUploadUrl(input: $input) {\n      uploadUrl\n      objectKey\n      contentType\n      expiresIn\n    }\n  }\n"): (typeof documents)["\n  mutation CreateAvatarUploadUrl($input: CreateAvatarUploadUrlInput!) {\n    createAvatarUploadUrl(input: $input) {\n      uploadUrl\n      objectKey\n      contentType\n      expiresIn\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ConfirmAvatarUpload($objectKey: String!) {\n    confirmAvatarUpload(objectKey: $objectKey) {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n"): (typeof documents)["\n  mutation ConfirmAvatarUpload($objectKey: String!) {\n    confirmAvatarUpload(objectKey: $objectKey) {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ME {\n    me {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n"): (typeof documents)["\n  query ME {\n    me {\n      id\n      name\n      email\n      jobTitle\n      location\n      bio\n      skills\n      avatarUrl\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AccountPasswordStatus {\n    me {\n      hasPassword\n    }\n  }\n"): (typeof documents)["\n  query AccountPasswordStatus {\n    me {\n      hasPassword\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateConnection($input: CreateConnectionInput!) {\n    createConnection(input: $input) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  mutation CreateConnection($input: CreateConnectionInput!) {\n    createConnection(input: $input) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateConnection($id: ID!, $input: UpdateConnectionInput) {\n    updateConnection(id: $id, input: $input) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateConnection($id: ID!, $input: UpdateConnectionInput) {\n    updateConnection(id: $id, input: $input) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteConnection($id: ID!) {\n    deleteConnection(id: $id)\n  }\n"): (typeof documents)["\n  mutation DeleteConnection($id: ID!) {\n    deleteConnection(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetConnections {\n    connections {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  query GetConnections {\n    connections {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetConnectionsByKnowledge($id: ID!) {\n    connectionsByKnowledge(id: $id) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  query GetConnectionsByKnowledge($id: ID!) {\n    connectionsByKnowledge(id: $id) {\n      id\n      userId\n      relation\n      source {\n        id\n        title\n        type\n      }\n      target {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetDashboardSummary {\n    dashboardSummary {\n      knowledgeCount\n      connectionCount\n      resourceCount\n      uniqueTagCount\n    }\n  }\n"): (typeof documents)["\n  query GetDashboardSummary {\n    dashboardSummary {\n      knowledgeCount\n      connectionCount\n      resourceCount\n      uniqueTagCount\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetRecentKnowledge {\n    knowledge {\n      id\n      title\n      type\n      tags\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  query GetRecentKnowledge {\n    knowledge {\n      id\n      title\n      type\n      tags\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetRecentKnowledgeConnections {\n    connections {\n      source {\n        id\n      }\n      target {\n        id\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetRecentKnowledgeConnections {\n    connections {\n      source {\n        id\n      }\n      target {\n        id\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetGraphKnowledge {\n    knowledge {\n      id\n      title\n      description\n      type\n      tags\n    }\n  }\n"): (typeof documents)["\n  query GetGraphKnowledge {\n    knowledge {\n      id\n      title\n      description\n      type\n      tags\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteKnowledge($id: ID!) {\n    deleteKnowledge(id: $id)\n  }\n"): (typeof documents)["\n  mutation DeleteKnowledge($id: ID!) {\n    deleteKnowledge(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetKnowledgeForConnection {\n    knowledge {\n      id\n      title\n      type\n      description\n    }\n  }\n"): (typeof documents)["\n  query GetKnowledgeForConnection {\n    knowledge {\n      id\n      title\n      type\n      description\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetKnowledge {\n    knowledge {\n      id\n      title\n      type\n      description\n      tags\n    }\n  }\n"): (typeof documents)["\n  query GetKnowledge {\n    knowledge {\n      id\n      title\n      type\n      description\n      tags\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetKnowledgeForExplore {\n    knowledge {\n      id\n      title\n      type\n      description\n      tags\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  query GetKnowledgeForExplore {\n    knowledge {\n      id\n      title\n      type\n      description\n      tags\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetKnowledgeById($id: ID!) {\n    knowledgeById(id: $id) {\n      id\n      title\n      type\n      description\n      tags\n      createdAt\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  query GetKnowledgeById($id: ID!) {\n    knowledgeById(id: $id) {\n      id\n      title\n      type\n      description\n      tags\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateResource($input: CreateResourceInput!) {\n    createResource(input: $input) {\n      id\n      userId\n      knowledgeId\n      title\n      type\n      url\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  mutation CreateResource($input: CreateResourceInput!) {\n    createResource(input: $input) {\n      id\n      userId\n      knowledgeId\n      title\n      type\n      url\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateResource($id: ID!, $input: UpdateResourceInput!) {\n    updateResource(id: $id, input: $input) {\n      id\n      userId\n      knowledgeId\n      title\n      type\n      url\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateResource($id: ID!, $input: UpdateResourceInput!) {\n    updateResource(id: $id, input: $input) {\n      id\n      userId\n      knowledgeId\n      title\n      type\n      url\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteResource($id: ID!) {\n    deleteResource(id: $id)\n  }\n"): (typeof documents)["\n  mutation DeleteResource($id: ID!) {\n    deleteResource(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetResources {\n    resources {\n      id\n      userId\n      knowledgeId\n      title\n      url\n      type\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  query GetResources {\n    resources {\n      id\n      userId\n      knowledgeId\n      title\n      url\n      type\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetResourcesByKnowledge($id: ID!) {\n    resourcesByKnowledge(id: $id) {\n      id\n      userId\n      knowledgeId\n      title\n      url\n      type\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  query GetResourcesByKnowledge($id: ID!) {\n    resourcesByKnowledge(id: $id) {\n      id\n      userId\n      knowledgeId\n      title\n      url\n      type\n      description\n      user {\n        id\n        name\n      }\n      knowledge {\n        id\n        title\n        type\n      }\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GlobalSearch($query: String!, $limit: Int, $cursor: String) {\n    globalSearch(query: $query, limit: $limit, cursor: $cursor) {\n      items {\n        id\n        category\n        title\n        subtitle\n        href\n      }\n      nextCursor\n      hasMore\n    }\n  }\n"): (typeof documents)["\n  query GlobalSearch($query: String!, $limit: Int, $cursor: String) {\n    globalSearch(query: $query, limit: $limit, cursor: $cursor) {\n      items {\n        id\n        category\n        title\n        subtitle\n        href\n      }\n      nextCursor\n      hasMore\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateUserSettings($input: UpdateUserSettingsInput!) {\n    updateUserSettings(input: $input) {\n      language\n      timeZone\n      dateFormat\n      theme\n      accentColor\n      inAppNotifications\n      emailNotifications\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateUserSettings($input: UpdateUserSettingsInput!) {\n    updateUserSettings(input: $input) {\n      language\n      timeZone\n      dateFormat\n      theme\n      accentColor\n      inAppNotifications\n      emailNotifications\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query UserSettings {\n    userSettings {\n      language\n      timeZone\n      dateFormat\n      theme\n      accentColor\n      inAppNotifications\n      emailNotifications\n    }\n  }\n"): (typeof documents)["\n  query UserSettings {\n    userSettings {\n      language\n      timeZone\n      dateFormat\n      theme\n      accentColor\n      inAppNotifications\n      emailNotifications\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPlatformStats {\n    platformStats {\n      knowledgeCount\n      connectionCount\n      tagCount\n      userCount\n    }\n  }\n"): (typeof documents)["\n  query GetPlatformStats {\n    platformStats {\n      knowledgeCount\n      connectionCount\n      tagCount\n      userCount\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;