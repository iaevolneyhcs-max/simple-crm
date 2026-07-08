**@avaya/infinity-elements-api v1.1.1**

***

# @avaya/infinity-elements-api

[![npm version](https://img.shields.io/npm/v/@avaya/infinity-elements-api.svg)](https://www.npmjs.com/package/@avaya/infinity-elements-api)

Element API for InfinityElements to interact with the Infinity Extensibility Framework. This library provides a robust interface for communication between web components and the Infinity Agent Desktop.

## Table of Contents

- [Installation](#installation)
- [Features](#features)
- [Quick Start](#quick-start)
  - [Basic Setup](#basic-setup)
  - [React Example](#react-example)
- [Core Concepts](#core-concepts)
- [Development](#development)
- [License](#license)
- [Related Packages](#related-packages)
- [API Documentation](#api-documentation)

## Installation

```bash
npm install @avaya/infinity-elements-api
```

## Features

- **🔌 Easy Integration** - Simple API for web components to interact with core-agent-ui
- **📡 Event-Driven** - Subscribe to interaction events (accepted, ended, status changes)
- **🎯 Type-Safe** - Full TypeScript support with comprehensive type definitions
- **📞 Call Management** - Complete call control (transfer, consult, hold, mute, etc.)
- **👤 Agent Management** - Get/set agent status, access user information
- **💬 Messaging** - Send rich media messages and interact with the chat feed

## Quick Start

### Basic Setup

```typescript
import { ElementAPI } from "@avaya/infinity-elements-api";

// Create API instance
const api = new ElementAPI();

// Get user information
const userInfo = await api.getUserInfo();
console.log("Agent:", userInfo.firstName, userInfo.lastName);
console.log("Email:", userInfo.email);

// Listen for interaction events
api.onInteractionAccepted((interactionId) => {
  console.log("Interaction accepted:", interactionId);
});

api.onInteractionEnded((interactionId) => {
  console.log("Interaction ended:", interactionId);
});

// Don't forget to clean up!
// In React: useEffect cleanup, in plain JS: on element unmount
api.destroy();
```

### React Example

```typescript
import { ElementAPI } from "@avaya/infinity-elements-api";
import { useEffect, useState } from "react";

function MyElement() {
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const api = new ElementAPI();

    // Fetch user info on mount
    api.getUserInfo().then(setUserInfo);

    // Subscribe to interaction events
    const unsubscribe = api.onInteractionAccepted((interactionId) => {
      console.log("Interaction accepted:", interactionId);
    });

    // Cleanup on unmount
    return () => {
      unsubscribe();
      api.destroy();
    };
  }, [api]);

  return (
    <div>
      <h1>Agent: {userInfo?.displayName}</h1>
      <p>Status: {userInfo?.agentStatus}</p>
    </div>
  );
}
```

## Core Concepts

### ElementAPI

The main class for interacting with the Infinity Extensibility Framework. It handles:

- API requests to core-agent-ui via `window.postMessage`
- Event subscriptions for interaction lifecycle
- Inter-element communication via the host (postMessage)

## Development

```bash
# Install dependencies
npm install

# Build the library
npm run build

# Run tests
npm test

# Watch mode for tests
npm run test:watch

# Generate documentation
npm run docs

# Lint
npm run lint
```

## License

MIT

## Related Packages

- [`@avaya/infinity-elements-sdk`](https://www.npmjs.com/package/@avaya/infinity-elements-sdk) - CLI tool for scaffolding InfinityElement projects

# API Documentation

## DialpadDigit

Defined in: [api/ElementAPI.ts:60](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L60)

DTMF dialpad digits (0-9) for sending tones during calls

### Example

```typescript
import { DialpadDigit } from '@avaya/infinity-elements-api';

await api.sendDialpadDigit(DialpadDigit.Five, null, false);
```

***

## ElementAPI

Defined in: [api/ElementAPI.ts:308](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L308)

ElementAPI - Main API for web components to interact with the Infinity Extensibility Framework

This is the primary interface that elements use to communicate with core-agent-ui.
Uses window.postMessage for API requests/responses and events.

## Sandboxed Iframe Environment

**IMPORTANT:** Elements run in sandboxed iframes using `srcdoc`, which means:
- `window.location.origin` returns `"null"` (the literal string "null")
- `document.referrer` may be empty
- Direct access to parent window properties is blocked
- BroadcastChannel doesn't work (requires valid origin for message scoping)

All communication with the host (core-agent-ui) must go through `window.postMessage`.
The host has a valid origin and can make HTTP requests, handle OAuth, etc.

### Examples

```typescript
import { ElementAPI } from '@avaya/infinity-elements-api';

const api = new ElementAPI({
  elementId: 'my-element',
  timeout: 5000,
  debug: true
});
```

```typescript
const userInfo = await api.getUserInfo();
console.log('Agent name:', userInfo.firstName, userInfo.lastName);
console.log('Email:', userInfo.email);
```

```typescript
api.onInteractionAccepted((interactionId) => {
  console.log('Interaction accepted:', interactionId);
});

api.onInteractionEnded((interactionId) => {
  console.log('Interaction ended:', interactionId);
});
```

### Extends

- [`ElementAPIEvents`](#elementapievents)

### Constructors

#### Constructor

```ts
new ElementAPI(options: ElementAPIOptions): ElementAPI;
```

Defined in: [api/ElementAPI.ts:345](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L345)

Creates a new ElementAPI instance

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `options` | [`ElementAPIOptions`](#elementapioptions) |

##### Returns

[`ElementAPI`](#elementapi)

##### Example

```typescript
const api = new ElementAPI({
  elementId: 'my-custom-element',
  timeout: 10000,
  debug: true
});
```

##### Overrides

[`ElementAPIEvents`](#elementapievents).[`constructor`](#constructor-1)

### Methods

#### destroy()

```ts
destroy(): void;
```

Defined in: [api/ElementAPI.ts:375](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L375)

Clean up resources when the React component is unmounted or no longer needed

Removes all event listeners, closes channels, and clears pending requests.
Call this method in your React component's cleanup/unmount lifecycle.

##### Returns

`void`

##### Example

```typescript
// In a React component
useEffect(() => {
  const api = new ElementAPI();
  return () => {
    api.destroy(); // Cleanup on unmount
  };
}, []);
```

#### getInteraction()

```ts
getInteraction(options?: InteractionContextOptions): Promise<InteractionInfo>;
```

Defined in: [api/ElementAPI.ts:424](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L424)

Get information about the current active interaction

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | [`InteractionContextOptions`](#interactioncontextoptions) | Optional parameters |

##### Returns

`Promise`\<[`InteractionInfo`](#interactioninfo)\>

Promise resolving to the interaction information

##### Throws

Error if no active interaction exists

##### Examples

```typescript
try {
  const interaction = await api.getInteraction();
  console.log('Interaction ID:', interaction.interactionId);
  console.log('Customer:', interaction.customer?.name);
  console.log('Status:', interaction.status);
} catch (error) {
  console.error('No active interaction');
}
```

```typescript
const interaction = await api.getInteraction({ interactionId: 'int-123' });
console.log('Status:', interaction.status);
```

#### getUserInfo()

```ts
getUserInfo(): Promise<UserInfo>;
```

Defined in: [api/ElementAPI.ts:446](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L446)

Get information about the current logged-in user/agent

##### Returns

`Promise`\<[`UserInfo`](#userinfo)\>

Promise resolving to the user information including agent status, queues, and profile

##### Example

```typescript
const userInfo = await api.getUserInfo();
console.log('Agent:', userInfo.firstName, userInfo.lastName);
console.log('Queues:', userInfo.queues);
console.log('Email:', userInfo.email);
```

#### getUserInteractions()

```ts
getUserInteractions(params?: GetUserInteractionsParams): Promise<GetUserInteractionsResponse>;
```

Defined in: [api/ElementAPI.ts:479](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L479)

Get user interactions including owned and viewing interactions

Retrieves all active interactions for the current or specified user,
including interactions they own and ones they are viewing.
Optionally includes queue and user details.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params?` | [`GetUserInteractionsParams`](#getuserinteractionsparams) | Optional parameters |

##### Returns

`Promise`\<[`GetUserInteractionsResponse`](#getuserinteractionsresponse)\>

Promise resolving to user interactions data

##### Examples

```typescript
// Get current user's interactions with full details
const result = await api.getUserInteractions({ details: true });
console.log('Owned interactions:', result.interactions);
console.log('Viewing interactions:', result.viewing);
console.log('Logged in queues:', result.queue.loggedIn);
```

```typescript
// Get interactions without queue/user details for better performance
const result = await api.getUserInteractions({ details: false });
const totalCount = result.interactions.length + result.viewing.length;
console.log('Total active interactions:', totalCount);
```

#### getUsers()

```ts
getUsers(params?: {
  interactionId?: string;
  filter?: string;
}): Promise<GetUsersResponse[]>;
```

Defined in: [api/ElementAPI.ts:540](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L540)

Get a list of users in Infinity

Returns users available for transfer or consult operations. Returns up to 100 users.

- **App Level (sidebar widgets):** Provide `interactionId` parameter
- **Interaction Level (interaction widgets):** Omit `interactionId`, uses interaction context automatically

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params?` | \{ `interactionId?`: `string`; `filter?`: `string`; \} | Optional parameters |
| `params.interactionId?` | `string` | Required for app-level widgets, optional for interaction-level widgets |
| `params.filter?` | `string` | Optional substring search against user name fields |

##### Returns

`Promise`\<[`GetUsersResponse`](#getusersresponse)[]\>

Promise resolving to array of user information

##### Examples

```typescript
const users = await api.getUsers();
users.forEach(user => {
  console.log(`${user.fullName} - ${user.cxStatus.status} - ${user.presence}`);
});
```

```typescript
const users = await api.getUsers({ filter: 'john' });
console.log('Found users:', users.map(u => u.fullName));
```

```typescript
const users = await api.getUsers({ interactionId: 'int-123' });
users.forEach(user => {
  console.log(`${user.fullName} - ${user.cxStatus.status} - ${user.presence}`);
});
```

```typescript
const users = await api.getUsers({
  interactionId: 'int-123',
  filter: 'john'
});
```

```typescript
const users = await api.getUsers({ filter: searchInput });
const eligibleUsers = users.filter(u => u.eligible);
eligibleUsers.forEach(user => {
  console.log(`${user.fullName} (${user.extension}) - ${user.cxStatus.status}`);
});
```

#### viewerRemoveInteraction()

```ts
viewerRemoveInteraction(options?: InteractionContextOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:564](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L564)

Remove the current interaction from the viewer

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | [`InteractionContextOptions`](#interactioncontextoptions) | Optional parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
await api.viewerRemoveInteraction();
```

```typescript
await api.viewerRemoveInteraction({ interactionId: 'int-123' });
```

#### endInteraction()

```ts
endInteraction(options?: InteractionContextOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:593](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L593)

End the current interaction

Terminates the active interaction and disconnects the call.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | [`InteractionContextOptions`](#interactioncontextoptions) | Optional parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
await api.endInteraction();
console.log('Interaction ended');
```

```typescript
await api.endInteraction({ interactionId: 'int-123' });
```

#### startVoiceCall()

```ts
startVoiceCall(options?: InteractionContextOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:619](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L619)

Start a voice call for the current interaction

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | [`InteractionContextOptions`](#interactioncontextoptions) | Optional parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
await api.startVoiceCall();
```

```typescript
await api.startVoiceCall({ interactionId: 'int-123' });
```

#### createVoiceInteraction()

```ts
createVoiceInteraction(params: CreateVoiceInteractionParams): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:645](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L645)

Create a new voice interaction with a Queue ID and Phone Number

Creates a new outbound voice call interaction to the specified phone number
and assigns it to the specified queue.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params` | [`CreateVoiceInteractionParams`](#createvoiceinteractionparams) | Voice interaction parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Example

```typescript
await api.createVoiceInteraction({
  phoneNumber: '+1234567890',
  queueId: '003'
});
```

#### completeBlindTransfer()

```ts
completeBlindTransfer(options: BlindTransferOptions): Promise<boolean>;
```

Defined in: [api/ElementAPI.ts:673](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L673)

Complete a blind transfer

Transfers the call to another agent or number without consultation.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | [`BlindTransferOptions`](#blindtransferoptions) | Transfer configuration |

##### Returns

`Promise`\<`boolean`\>

Promise resolving to true if successful

##### Example

```typescript
const interaction = await api.getInteraction();
await api.completeBlindTransfer({
  interactionId: interaction.interactionId,
  transferTo: 'agent@example.com',
  transferToName: 'John Doe',
  transferCallerIdType: 'internal'
});
```

#### singleStepTransfer()

```ts
singleStepTransfer(params: SingleStepTransferParams): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:693](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L693)

Perform a single-step transfer

Transfers the interaction directly to the specified target.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params` | [`SingleStepTransferParams`](#singlesteptransferparams) | Transfer parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Example

```typescript
await api.singleStepTransfer({
  targetId: 'user123',
  targetName: 'Support Team'
});
```

#### consultCall()

```ts
consultCall(options: ConsultCallOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:740](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L740)

Initiate a consult call

Starts a consultation with another agent, phone number, or queue while keeping
the original caller on hold.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | [`ConsultCallOptions`](#consultcalloptions) | Consult call configuration |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
const interaction = await api.getInteraction();
await api.consultCall({
  interactionId: interaction.interactionId,
  transferTo: 'supervisor@example.com'
});
```

```typescript
await api.consultCall({
  interactionId: interaction.interactionId,
  phoneNumber: '+1234567890'
});
```

```typescript
// Get available queues first
const queues = await api.getTransferQueuesInteraction();
const targetQueue = queues.find(q => q.name === 'Support Queue');

await api.consultCall({
  interactionId: interaction.interactionId,
  queueId: targetQueue.id
});
```

#### completeAttendedTransfer()

```ts
completeAttendedTransfer(options?: InteractionContextOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:764](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L764)

Complete an attended transfer

Finalizes the attended transfer after consulting with the target party.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | [`InteractionContextOptions`](#interactioncontextoptions) | Optional parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
// After consulting
await api.completeAttendedTransfer();
```

```typescript
await api.completeAttendedTransfer({ interactionId: 'int-123' });
```

#### completeConference()

```ts
completeConference(options?: InteractionContextOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:793](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L793)

Complete the interaction as a conference

Merges all parties into a conference call instead of completing a transfer.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | [`InteractionContextOptions`](#interactioncontextoptions) | Optional parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
// After consulting
await api.completeConference();
```

```typescript
await api.completeConference({ interactionId: 'int-123' });
```

#### attendedTransferWarm()

```ts
attendedTransferWarm(options?: InteractionContextOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:821](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L821)

Perform a warm attended transfer

Introduces the caller to the transfer target before completing the transfer.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | [`InteractionContextOptions`](#interactioncontextoptions) | Optional parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
await api.attendedTransferWarm();
```

```typescript
await api.attendedTransferWarm({ interactionId: 'int-123' });
```

#### attendedTransferCancel()

```ts
attendedTransferCancel(options?: InteractionContextOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:849](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L849)

Cancel an attended transfer

Cancels the ongoing attended transfer and returns to the original call.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | [`InteractionContextOptions`](#interactioncontextoptions) | Optional parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
await api.attendedTransferCancel();
```

```typescript
await api.attendedTransferCancel({ interactionId: 'int-123' });
```

#### acceptInteraction()

```ts
acceptInteraction(options?: InteractionContextOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:882](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L882)

Accept an incoming interaction

Accepts a queued or alerting interaction.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | [`InteractionContextOptions`](#interactioncontextoptions) | Optional parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
api.onInteractionAccepted(async (interactionId) => {
  console.log('New interaction:', interactionId);
});

// When ready to accept
await api.acceptInteraction();
```

```typescript
await api.acceptInteraction({ interactionId: 'int-123' });
```

#### sendDialpadDigit()

```ts
sendDialpadDigit(
   digit: DialpadDigit, 
   audioOutputDeviceId: string | null, 
   noSendDialTone: boolean, 
   audioContextOverride?: "none" | "standard" | "webkit", 
   options?: InteractionContextOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:924](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L924)

Send a DTMF dialpad digit during a call

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `digit` | [`DialpadDigit`](#dialpaddigit) | The dialpad digit to send (0-9) |
| `audioOutputDeviceId` | `string` \| `null` | Audio output device ID or null for default |
| `noSendDialTone` | `boolean` | Whether to suppress the dial tone sound |
| `audioContextOverride?` | `"none"` \| `"standard"` \| `"webkit"` | Audio context type override |
| `options?` | [`InteractionContextOptions`](#interactioncontextoptions) | Optional parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
import { DialpadDigit } from '@avaya/infinity-elements-api';

await api.sendDialpadDigit(
  DialpadDigit.One,
  null,
  false
);
```

```typescript
await api.sendDialpadDigit(
  DialpadDigit.One,
  null,
  false,
  undefined,
  { interactionId: 'int-123' }
);
```

#### insertTextIntoFeedInput()

```ts
insertTextIntoFeedInput(text: string, options?: InteractionContextOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:958](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L958)

Insert text into the chat feed input field

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `text` | `string` | The text to insert |
| `options?` | [`InteractionContextOptions`](#interactioncontextoptions) | Optional parameters |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
await api.insertTextIntoFeedInput('Hello, how can I help you today?');
```

```typescript
await api.insertTextIntoFeedInput('Hello!', { interactionId: 'int-123' });
```

#### ~~sendRichMediaMessage()~~

```ts
sendRichMediaMessage(options: SendRichMediaMessageOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:999](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L999)

Send a rich media message (image, file, etc.) to the interaction

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | [`SendRichMediaMessageOptions`](#sendrichmediamessageoptions) | Message options (must provide either mediaUrl or file) |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Deprecated

This method is deprecated and will be removed in a future version.

##### Examples

```typescript
await api.sendRichMediaMessage({
  name: 'Product Image',
  mediaUrl: 'https://example.com/image.jpg',
  text: 'Here is the product you requested'
});
```

```typescript
const fileInput = document.querySelector('input[type="file"]');
const file = fileInput.files[0];

await api.sendRichMediaMessage({
  name: 'Document',
  file: file,
  text: 'Attached document',
  interactionId: 'int-123'
});
```

#### sendChatMessage()

```ts
sendChatMessage(options: SendChatMessageOptions): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:1077](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1077)

Send a chat message to the interaction

Supports sending text messages, media from URLs, or file uploads.
At least one of text, mediaUrl, or file must be provided.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | [`SendChatMessageOptions`](#sendchatmessageoptions) | Message options (must provide interactionId and at least one of text, mediaUrl, or file) |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
await api.sendChatMessage({
  interactionId: 'int-123',
  text: 'Hello, how can I help you today?'
});
```

```typescript
await api.sendChatMessage({
  interactionId: 'int-123',
  mediaUrl: 'https://example.com/image.jpg',
  text: 'Here is the product you requested'
});
```

```typescript
const fileInput = document.querySelector('input[type="file"]');
const file = fileInput.files[0];

await api.sendChatMessage({
  interactionId: 'int-123',
  file: file,
  text: 'Attached document'
});
```

```typescript
await api.sendChatMessage({
  interactionId: 'int-123',
  text: 'Please review this document',
  file: documentFile,
  fileName: 'Important Document.pdf'
});
```

#### setAgentStatus()

```ts
setAgentStatus(
   userId: string, 
   status: AgentStatus, 
   reason?: {
  id: string;
  name: string;
}): Promise<{
  message: string;
}>;
```

Defined in: [api/ElementAPI.ts:1129](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1129)

Set the agent's status (Available, Away, Busy, etc.)

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `userId` | `string` | The user ID of the agent |
| `status` | [`AgentStatus`](#agentstatus) | The new agent status |
| `reason?` | \{ `id`: `string`; `name`: `string`; \} | Optional reason for the status change (required for some statuses) |
| `reason.id?` | `string` | - |
| `reason.name?` | `string` | - |

##### Returns

`Promise`\<\{
  `message`: `string`;
\}\>

Promise resolving to a success message

##### Examples

```typescript
const userInfo = await api.getUserInfo();
await api.setAgentStatus(userInfo.userId, { id: 'available', name: 'Available', category: 'available' });
```

```typescript
const userInfo = await api.getUserInfo();
await api.setAgentStatus(userInfo.userId, { id: 'away', name: 'Away', category: 'away' }, {
  id: 'lunch',
  name: 'Lunch Break'
});
```

#### getUserQueues()

```ts
getUserQueues(params?: {
  filter?: string;
}): Promise<UserQueueInfo[]>;
```

Defined in: [api/ElementAPI.ts:1158](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1158)

Get all queues available to the current user (App Level)

Returns a basic list of queues the agent has access to.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params?` | \{ `filter?`: `string`; \} | Optional filter parameters |
| `params.filter?` | `string` | - |

##### Returns

`Promise`\<[`UserQueueInfo`](#userqueueinfo)[]\>

Promise resolving to array of user queue information

##### Example

```typescript
const queues = await api.getUserQueues();
console.log('Available queues:', queues.map(q => q.name));

// With filter
const salesQueues = await api.getUserQueues({ filter: 'Sales' });
```

#### getTransferQueues()

```ts
getTransferQueues(params: {
  interactionId: string;
  filter?: string;
}): Promise<InteractionQueueInfo[]>;
```

Defined in: [api/ElementAPI.ts:1184](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1184)

Get transfer queues with real-time statistics (App Level)

Returns detailed queue information including waiting interactions, active agents,
and average wait times. Requires explicit interactionId since this is used at app level
where interaction context is not available.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params` | \{ `interactionId`: `string`; `filter?`: `string`; \} | Required interactionId and optional filter parameters |
| `params.interactionId` | `string` | - |
| `params.filter?` | `string` | - |

##### Returns

`Promise`\<[`InteractionQueueInfo`](#interactionqueueinfo)[]\>

Promise resolving to array of queue information with statistics

##### Example

```typescript
const queues = await api.getTransferQueues({
  interactionId: 'int-123',
  filter: 'support'
});
queues.forEach(queue => {
  console.log(`${queue.name}: ${queue.waitingInteractions} waiting`);
  console.log(`Active agents: ${queue.countActiveAgents}`);
});
```

#### getTransferQueuesInteraction()

```ts
getTransferQueuesInteraction(params?: {
  filter?: string;
  interactionId?: string;
}): Promise<InteractionQueueInfo[]>;
```

Defined in: [api/ElementAPI.ts:1222](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1222)

Get transfer queues with real-time statistics (Interaction Level)

Returns detailed queue information including waiting interactions, active agents,
and average wait times. Uses interaction context automatically for interaction-level widgets.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params?` | \{ `filter?`: `string`; `interactionId?`: `string`; \} | Optional filter parameters |
| `params.filter?` | `string` | Optional substring search against queue names |
| `params.interactionId?` | `string` | Optional interaction ID (required for app-level widgets, auto-provided for interaction-level widgets) |

##### Returns

`Promise`\<[`InteractionQueueInfo`](#interactionqueueinfo)[]\>

Promise resolving to array of queue information with statistics

##### Examples

```typescript
const queues = await api.getTransferQueuesInteraction({ filter: 'support' });
queues.forEach(queue => {
  console.log(`${queue.name}: ${queue.waitingInteractions} waiting`);
  console.log(`Active agents: ${queue.countActiveAgents}`);
});
```

```typescript
const queues = await api.getTransferQueuesInteraction({
  filter: 'support',
  interactionId: 'int-123'
});
```

#### getReasonCodes()

```ts
getReasonCodes(params?: GetReasonCodesParams): Promise<GetReasonCodesResponse>;
```

Defined in: [api/ElementAPI.ts:1253](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1253)

Get reason codes for agent status changes

Returns available reason codes that can be used when changing agent status.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params?` | [`GetReasonCodesParams`](#getreasoncodesparams) | Optional parameters |

##### Returns

`Promise`\<[`GetReasonCodesResponse`](#getreasoncodesresponse)\>

Promise resolving to reason codes response

##### Examples

```typescript
const response = await api.getReasonCodes();
console.log('Reason codes:', response.reasons);
```

```typescript
const response = await api.getReasonCodes({ type: 'away' });
const awayReasons = response.reasons;
```

#### getAvayaJwt()

```ts
getAvayaJwt(options: {
  authorizationEndpoint?: string;
  tokenEndpoint?: string;
  clientId?: string;
  scopes?: string[];
  redirectUri?: string;
  popupOptions?: PopupOptions;
  forceRefresh?: boolean;
}): Promise<string>;
```

Defined in: [api/ElementAPI.ts:1303](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1303)

Get Avaya JWT token with multi-level request deduplication and automatic refresh
- Returns cached token from localStorage if available and not expired
- Automatically refreshes token if expired (using refresh token)
- Prevents duplicate concurrent fetch requests (instance-level)
- Prevents duplicate OAuth popups across iframes/elements (cross-iframe coordination)
- Initiates Keycloak OAuth flow if no token exists

Cross-iframe coordination ensures that if 10 iframes all call getAvayaJwt(),
only ONE OAuth popup will appear, and all iframes will receive the same token.

Uses localStorage for coordination to ensure only one OAuth popup appears

GUARANTEE: This function ALWAYS either returns a JWT string or throws an error.
There are no code paths that return undefined or hang indefinitely.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | \{ `authorizationEndpoint?`: `string`; `tokenEndpoint?`: `string`; `clientId?`: `string`; `scopes?`: `string`[]; `redirectUri?`: `string`; `popupOptions?`: [`PopupOptions`](#popupoptions); `forceRefresh?`: `boolean`; \} | Configuration options (all optional, uses defaults if not provided) |
| `options.authorizationEndpoint?` | `string` | Keycloak authorization endpoint URL |
| `options.tokenEndpoint?` | `string` | Keycloak token endpoint URL |
| `options.clientId?` | `string` | OAuth client ID |
| `options.scopes?` | `string`[] | OAuth scopes to request |
| `options.redirectUri?` | `string` | OAuth redirect URI (URL to redirect.html) |
| `options.popupOptions?` | [`PopupOptions`](#popupoptions) | Popup window size/position (defaults to 500x600) |
| `options.forceRefresh?` | `boolean` | Force token refresh even if not expired (defaults to false) |

##### Returns

`Promise`\<`string`\>

Promise<string> The JWT token (never returns undefined, always throws on error)

##### Example

```typescript
// Use defaults
const jwt = await api.getAvayaJwt();

// With configuration
const jwt = await api.getAvayaJwt({
  authorizationEndpoint: 'https://keycloak.example.com/auth/realms/xxx/protocol/openid-connect/auth',
  tokenEndpoint: 'https://keycloak.example.com/auth/realms/xxx/protocol/openid-connect/token',
  clientId: 'my-client-id',
  redirectUri: 'https://myapp.com/redirect.html',
  forceRefresh: true
});
```

#### refreshToken()

```ts
refreshToken(options: {
  tokenEndpoint?: string;
  clientId?: string;
}): Promise<string>;
```

Defined in: [api/ElementAPI.ts:1418](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1418)

Refresh the access token using the stored refresh token

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | \{ `tokenEndpoint?`: `string`; `clientId?`: `string`; \} | Configuration options |
| `options.tokenEndpoint?` | `string` | Keycloak token endpoint URL (required) |
| `options.clientId?` | `string` | OAuth client ID (required) |

##### Returns

`Promise`\<`string`\>

Promise<string> The new JWT access token

##### Throws

Error if refresh token is not available or refresh fails

##### Example

```typescript
try {
  const newJwt = await api.refreshToken({
    tokenEndpoint: 'https://keycloak.example.com/auth/realms/xxx/protocol/openid-connect/token',
    clientId: 'my-client-id'
  });
  console.log('Token refreshed successfully');
} catch (error) {
  console.error('Token refresh failed:', error);
  // May need to re-authenticate
}
```

#### clearAvayaJwt()

```ts
clearAvayaJwt(): void;
```

Defined in: [api/ElementAPI.ts:1477](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1477)

Clear the cached JWT token and force re-authentication on next getAvayaJwt call

##### Returns

`void`

##### Example

```typescript
api.clearAvayaJwt();
const newJwt = await api.getAvayaJwt(); // Will trigger OAuth flow
```

#### sendInterElementMessage()

```ts
sendInterElementMessage<T>(message: T): void;
```

Defined in: [api/ElementAPI.ts:1511](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1511)

Send a message to other elements via the host (parent window)

Messages are routed through the host application which acts as a broker,
relaying messages to all other element iframes. This approach works in
sandboxed iframes where BroadcastChannel is not available.

##### Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| `T` | The type of the message |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `message` | `T` | The message to send (can be any serializable type) |

##### Returns

`void`

##### Example

```typescript
api.sendInterElementMessage({ type: 'my-event', payload: { key: 'value' } });
```

#### onInterElementMessage()

```ts
onInterElementMessage<T>(callback: (message: T) => void): () => void;
```

Defined in: [api/ElementAPI.ts:1545](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1545)

Subscribe to messages from other elements routed through the host

The host application receives inter-element messages and relays them to
all element iframes. This works in sandboxed iframes where BroadcastChannel
is not available.

##### Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| `T` | The expected type of messages |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | (`message`: `T`) => `void` | Function called when a message is received |

##### Returns

Unsubscribe function to stop listening

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
const unsubscribe = api.onInterElementMessage<MyMessageType>((message) => {
  console.log('Received:', message);
});

// Later, stop listening
unsubscribe();
```

#### log()

```ts
protected log(message: string, data?: unknown): void;
```

Defined in: [api/ElementAPI.ts:1704](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L1704)

Debug logging - no-op by default, overridden by ElementAPI subclass

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `message` | `string` |
| `data?` | `unknown` |

##### Returns

`void`

##### Overrides

[`ElementAPIEvents`](#elementapievents).[`log`](#log-2)

#### handleMessage()

```ts
protected handleMessage(data: Record<string, any>): boolean;
```

Defined in: [api/ElementAPIEvents.ts:93](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L93)

Handle an incoming window message and dispatch to appropriate listeners.

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `data` | `Record`\<`string`, `any`\> |

##### Returns

`boolean`

true if the message was handled as an event, false otherwise.

##### Inherited from

[`ElementAPIEvents`](#elementapievents).[`handleMessage`](#handlemessage-2)

#### onInteractionStatusChanged()

```ts
onInteractionStatusChanged(callback: InteractionStatusChangedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:270](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L270)

Subscribe to interaction status changes

Fires when the status of an interaction changes (e.g., alerting, connected, held)

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`InteractionStatusChangedCallback`](#interactionstatuschangedcallback) | Function to call when interaction status changes |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
const unsubscribe = api.onInteractionStatusChanged(({ interactionId, status }) => {
  console.log(`Interaction ${interactionId} status changed to ${status}`);
});

// Later, to unsubscribe:
unsubscribe();
```

##### Inherited from

[`ElementAPIEvents`](#elementapievents).[`onInteractionStatusChanged`](#oninteractionstatuschanged-2)

#### onInteractionAccepted()

```ts
onInteractionAccepted(callback: InteractionAcceptedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:293](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L293)

Subscribe to interaction accepted events

Fires when an agent accepts an incoming interaction

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`InteractionAcceptedCallback`](#interactionacceptedcallback) | Function to call when an interaction is accepted |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onInteractionAccepted((interactionId) => {
  console.log('Accepted interaction:', interactionId);
  // Load customer data, show interaction UI, etc.
});
```

##### Inherited from

[`ElementAPIEvents`](#elementapievents).[`onInteractionAccepted`](#oninteractionaccepted-2)

#### onInteractionEnded()

```ts
onInteractionEnded(callback: InteractionEndedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:314](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L314)

Subscribe to interaction ended events

Fires when an interaction is ended or disconnected

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`InteractionEndedCallback`](#interactionendedcallback) | Function to call when an interaction ends |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onInteractionEnded((interactionId) => {
  console.log('Interaction ended:', interactionId);
  // Clean up UI, save data, etc.
});
```

##### Inherited from

[`ElementAPIEvents`](#elementapievents).[`onInteractionEnded`](#oninteractionended-2)

#### onInteractionUpdated()

```ts
onInteractionUpdated(callback: InteractionUpdatedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:335](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L335)

Subscribe to interaction updated events

Fires when an interaction is updated with new information

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`InteractionUpdatedCallback`](#interactionupdatedcallback) | Function to call when an interaction is updated |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onInteractionUpdated(({ interactionId, payload }) => {
  console.log('Interaction updated:', interactionId);
  console.log('New data:', payload);
});
```

##### Inherited from

[`ElementAPIEvents`](#elementapievents).[`onInteractionUpdated`](#oninteractionupdated-2)

#### onConsultStatusChanged()

```ts
onConsultStatusChanged(callback: ConsultStatusChangedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:355](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L355)

Subscribe to consult status changes

Fires when the status of a consultation changes

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`ConsultStatusChangedCallback`](#consultstatuschangedcallback) | Function to call when consult status changes |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onConsultStatusChanged(({ interactionId, consultStatus, consultParty }) => {
  console.log(`Consult ${consultStatus} with ${consultParty}`);
});
```

##### Inherited from

[`ElementAPIEvents`](#elementapievents).[`onConsultStatusChanged`](#onconsultstatuschanged-2)

#### onCompleteAsConference()

```ts
onCompleteAsConference(callback: CompleteAsConferenceCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:375](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L375)

Subscribe to complete as conference events

Fires when an interaction is completed as a conference

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`CompleteAsConferenceCallback`](#completeasconferencecallback) | Function to call when an interaction is completed as a conference |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onCompleteAsConference(({ interactionId }) => {
  console.log(`Interaction ${interactionId} completed as conference`);
});
```

##### Inherited from

[`ElementAPIEvents`](#elementapievents).[`onCompleteAsConference`](#oncompleteasconference-2)

#### onReceivedFeedMessage()

```ts
onReceivedFeedMessage(callback: FeedMessageCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:396](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L396)

Subscribe to feed messages

Fires when a new message is received in the interaction feed

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`FeedMessageCallback`](#feedmessagecallback) | Function to call when a feed message is received. Receives (message: Message, interactionId?: string) |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onReceivedFeedMessage((message, interactionId) => {
  console.log('New message:', message.text, 'for interaction:', interactionId);
});
```

##### Inherited from

[`ElementAPIEvents`](#elementapievents).[`onReceivedFeedMessage`](#onreceivedfeedmessage-2)

#### onError()

```ts
onError(callback: ErrorCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:417](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L417)

Subscribe to error events

Fires when an error occurs in the API

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`ErrorCallback`](#errorcallback) | Function to call when an error occurs |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onError((error) => {
  console.error('API Error:', error.code, error.message);
  // Display error notification to user
});
```

##### Inherited from

[`ElementAPIEvents`](#elementapievents).[`onError`](#onerror-2)

#### onChangedAgentState()

```ts
onChangedAgentState(callback: AgentStateChangedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:439](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L439)

Subscribe to agent state changed events

Fires when the agent's state changes (e.g., Available, Away, Busy)

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`AgentStateChangedCallback`](#agentstatechangedcallback) | Function to call when agent state changes. Receives { previousState, currentState, reason? } |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onChangedAgentState(({ previousState, currentState, reason }) => {
  console.log(`Agent state changed from ${previousState} to ${currentState}`);
  if (reason) console.log(`Reason: ${reason}`);
});
```

##### Inherited from

[`ElementAPIEvents`](#elementapievents).[`onChangedAgentState`](#onchangedagentstate-2)

#### destroyEventListeners()

```ts
protected destroyEventListeners(): void;
```

Defined in: [api/ElementAPIEvents.ts:447](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L447)

Clear all event listeners

##### Returns

`void`

##### Inherited from

[`ElementAPIEvents`](#elementapievents).[`destroyEventListeners`](#destroyeventlisteners-2)

***

## ElementAPIEvents

Defined in: [api/ElementAPIEvents.ts:66](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L66)

ElementAPIEvents - Base class providing event subscription and dispatch for ElementAPI

Owns all event listener Sets, provides on* subscription methods,
and dispatches incoming window messages to the appropriate listeners.
ElementAPI extends this class to inherit all event functionality.

### Extended by

- [`ElementAPI`](#elementapi)

### Constructors

#### Constructor

```ts
new ElementAPIEvents(): ElementAPIEvents;
```

##### Returns

[`ElementAPIEvents`](#elementapievents)

### Methods

#### log()

```ts
protected log(_message: string, _data?: unknown): void;
```

Defined in: [api/ElementAPIEvents.ts:84](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L84)

Debug logging - no-op by default, overridden by ElementAPI subclass

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `_message` | `string` |
| `_data?` | `unknown` |

##### Returns

`void`

#### handleMessage()

```ts
protected handleMessage(data: Record<string, any>): boolean;
```

Defined in: [api/ElementAPIEvents.ts:93](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L93)

Handle an incoming window message and dispatch to appropriate listeners.

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `data` | `Record`\<`string`, `any`\> |

##### Returns

`boolean`

true if the message was handled as an event, false otherwise.

#### onInteractionStatusChanged()

```ts
onInteractionStatusChanged(callback: InteractionStatusChangedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:270](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L270)

Subscribe to interaction status changes

Fires when the status of an interaction changes (e.g., alerting, connected, held)

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`InteractionStatusChangedCallback`](#interactionstatuschangedcallback) | Function to call when interaction status changes |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
const unsubscribe = api.onInteractionStatusChanged(({ interactionId, status }) => {
  console.log(`Interaction ${interactionId} status changed to ${status}`);
});

// Later, to unsubscribe:
unsubscribe();
```

#### onInteractionAccepted()

```ts
onInteractionAccepted(callback: InteractionAcceptedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:293](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L293)

Subscribe to interaction accepted events

Fires when an agent accepts an incoming interaction

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`InteractionAcceptedCallback`](#interactionacceptedcallback) | Function to call when an interaction is accepted |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onInteractionAccepted((interactionId) => {
  console.log('Accepted interaction:', interactionId);
  // Load customer data, show interaction UI, etc.
});
```

#### onInteractionEnded()

```ts
onInteractionEnded(callback: InteractionEndedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:314](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L314)

Subscribe to interaction ended events

Fires when an interaction is ended or disconnected

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`InteractionEndedCallback`](#interactionendedcallback) | Function to call when an interaction ends |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onInteractionEnded((interactionId) => {
  console.log('Interaction ended:', interactionId);
  // Clean up UI, save data, etc.
});
```

#### onInteractionUpdated()

```ts
onInteractionUpdated(callback: InteractionUpdatedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:335](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L335)

Subscribe to interaction updated events

Fires when an interaction is updated with new information

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`InteractionUpdatedCallback`](#interactionupdatedcallback) | Function to call when an interaction is updated |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onInteractionUpdated(({ interactionId, payload }) => {
  console.log('Interaction updated:', interactionId);
  console.log('New data:', payload);
});
```

#### onConsultStatusChanged()

```ts
onConsultStatusChanged(callback: ConsultStatusChangedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:355](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L355)

Subscribe to consult status changes

Fires when the status of a consultation changes

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`ConsultStatusChangedCallback`](#consultstatuschangedcallback) | Function to call when consult status changes |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onConsultStatusChanged(({ interactionId, consultStatus, consultParty }) => {
  console.log(`Consult ${consultStatus} with ${consultParty}`);
});
```

#### onCompleteAsConference()

```ts
onCompleteAsConference(callback: CompleteAsConferenceCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:375](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L375)

Subscribe to complete as conference events

Fires when an interaction is completed as a conference

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`CompleteAsConferenceCallback`](#completeasconferencecallback) | Function to call when an interaction is completed as a conference |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onCompleteAsConference(({ interactionId }) => {
  console.log(`Interaction ${interactionId} completed as conference`);
});
```

#### onReceivedFeedMessage()

```ts
onReceivedFeedMessage(callback: FeedMessageCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:396](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L396)

Subscribe to feed messages

Fires when a new message is received in the interaction feed

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`FeedMessageCallback`](#feedmessagecallback) | Function to call when a feed message is received. Receives (message: Message, interactionId?: string) |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onReceivedFeedMessage((message, interactionId) => {
  console.log('New message:', message.text, 'for interaction:', interactionId);
});
```

#### onError()

```ts
onError(callback: ErrorCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:417](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L417)

Subscribe to error events

Fires when an error occurs in the API

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`ErrorCallback`](#errorcallback) | Function to call when an error occurs |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onError((error) => {
  console.error('API Error:', error.code, error.message);
  // Display error notification to user
});
```

#### onChangedAgentState()

```ts
onChangedAgentState(callback: AgentStateChangedCallback): () => void;
```

Defined in: [api/ElementAPIEvents.ts:439](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L439)

Subscribe to agent state changed events

Fires when the agent's state changes (e.g., Available, Away, Busy)

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`AgentStateChangedCallback`](#agentstatechangedcallback) | Function to call when agent state changes. Receives { previousState, currentState, reason? } |

##### Returns

Unsubscribe function

```ts
(): void;
```

###### Returns

`void`

##### Example

```typescript
api.onChangedAgentState(({ previousState, currentState, reason }) => {
  console.log(`Agent state changed from ${previousState} to ${currentState}`);
  if (reason) console.log(`Reason: ${reason}`);
});
```

#### destroyEventListeners()

```ts
protected destroyEventListeners(): void;
```

Defined in: [api/ElementAPIEvents.ts:447](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L447)

Clear all event listeners

##### Returns

`void`

***

## InteractionInfo

Defined in: [api/ElementAPI.ts:15](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L15)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [api/ElementAPI.ts:16](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L16) |
| <a id="interactionid"></a> `interactionId` | `string` | [api/ElementAPI.ts:17](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L17) |
| <a id="status"></a> `status` | `string` | [api/ElementAPI.ts:18](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L18) |
| <a id="commtype"></a> `commType?` | `string` | [api/ElementAPI.ts:19](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L19) |
| <a id="direction"></a> `direction?` | `string` | [api/ElementAPI.ts:20](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L20) |
| <a id="customer"></a> `customer?` | \{ `name?`: `string`; `number?`: `string`; `id?`: `string`; \} | [api/ElementAPI.ts:21](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L21) |
| `customer.name?` | `string` | [api/ElementAPI.ts:22](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L22) |
| `customer.number?` | `string` | [api/ElementAPI.ts:23](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L23) |
| `customer.id?` | `string` | [api/ElementAPI.ts:24](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L24) |
| <a id="starttime"></a> `startTime?` | `string` | [api/ElementAPI.ts:26](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L26) |
| <a id="duration"></a> `duration?` | `number` | [api/ElementAPI.ts:27](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L27) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> | [api/ElementAPI.ts:28](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L28) |

***

## InteractionUpdatePayload

Defined in: [api/ElementAPI.ts:31](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L31)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id-1"></a> `id` | `string` | [api/ElementAPI.ts:32](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L32) |
| <a id="status-1"></a> `status?` | `string` | [api/ElementAPI.ts:33](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L33) |
| <a id="commtype-1"></a> `commType?` | `string` | [api/ElementAPI.ts:34](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L34) |
| <a id="subcommtype"></a> `subCommType?` | `string` | [api/ElementAPI.ts:35](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L35) |
| <a id="isaudio"></a> `isAudio?` | `boolean` | [api/ElementAPI.ts:36](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L36) |
| <a id="ishold"></a> `isHold?` | `boolean` | [api/ElementAPI.ts:37](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L37) |
| <a id="ismute"></a> `isMute?` | `boolean` | [api/ElementAPI.ts:38](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L38) |
| <a id="details"></a> `details?` | \{ `notes?`: `string`; `subject?`: `string`; \} | [api/ElementAPI.ts:39](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L39) |
| `details.notes?` | `string` | [api/ElementAPI.ts:40](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L40) |
| `details.subject?` | `string` | [api/ElementAPI.ts:41](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L41) |
| <a id="sourcedetails"></a> `sourceDetails?` | \{ `phoneNumber?`: `string`; `email?`: `string`; `name?`: `string`; \} | [api/ElementAPI.ts:43](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L43) |
| `sourceDetails.phoneNumber?` | `string` | [api/ElementAPI.ts:44](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L44) |
| `sourceDetails.email?` | `string` | [api/ElementAPI.ts:45](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L45) |
| `sourceDetails.name?` | `string` | [api/ElementAPI.ts:46](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L46) |

***

## BlindTransferOptions

Defined in: [api/ElementAPI.ts:83](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L83)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="interactionid-1"></a> `interactionId` | `string` | [api/ElementAPI.ts:84](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L84) |
| <a id="transferto"></a> `transferTo` | `string` | [api/ElementAPI.ts:85](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L85) |
| <a id="transfertoname"></a> `transferToName` | `string` | [api/ElementAPI.ts:86](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L86) |
| <a id="transfercalleridtype"></a> `transferCallerIdType?` | `string` | [api/ElementAPI.ts:87](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L87) |

***

## SingleStepTransferParams

Defined in: [api/ElementAPI.ts:90](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L90)

### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="targetid"></a> `targetId` | `string` | - | [api/ElementAPI.ts:91](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L91) |
| <a id="targetname"></a> `targetName` | `string` | - | [api/ElementAPI.ts:92](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L92) |
| <a id="interactionid-2"></a> `interactionId?` | `string` | Optional interaction ID (required for app-level widgets, auto-provided for interaction-level widgets) | [api/ElementAPI.ts:94](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L94) |

***

## CreateVoiceInteractionParams

Defined in: [api/ElementAPI.ts:97](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L97)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="phonenumber"></a> `phoneNumber` | `string` | [api/ElementAPI.ts:98](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L98) |
| <a id="queueid"></a> `queueId` | `string` | [api/ElementAPI.ts:99](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L99) |

***

## InteractionContextOptions

Defined in: [api/ElementAPI.ts:106](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L106)

Common options for interaction-context methods
Used to optionally specify an interaction ID for app-level widgets

### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="interactionid-3"></a> `interactionId?` | `string` | Optional interaction ID (required for app-level widgets, auto-provided for interaction-level widgets) | [api/ElementAPI.ts:108](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L108) |

***

## SendRichMediaMessageOptions

Defined in: [api/ElementAPI.ts:111](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L111)

### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="name"></a> `name?` | `string` | - | [api/ElementAPI.ts:112](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L112) |
| <a id="mediaurl"></a> `mediaUrl?` | `string` | - | [api/ElementAPI.ts:113](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L113) |
| <a id="file"></a> `file?` | `File` | - | [api/ElementAPI.ts:114](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L114) |
| <a id="text"></a> `text?` | `string` | - | [api/ElementAPI.ts:115](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L115) |
| <a id="interactionid-4"></a> `interactionId?` | `string` | Optional interaction ID (required for app-level widgets, auto-provided for interaction-level widgets) | [api/ElementAPI.ts:117](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L117) |

***

## SendChatMessageOptions

Defined in: [api/ElementAPI.ts:120](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L120)

### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="interactionid-5"></a> `interactionId` | `string` | Required interaction ID | [api/ElementAPI.ts:122](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L122) |
| <a id="text-1"></a> `text?` | `string` | Optional message text | [api/ElementAPI.ts:124](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L124) |
| <a id="mediaurl-1"></a> `mediaUrl?` | `string` | Optional media URL (image, file, etc.) | [api/ElementAPI.ts:126](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L126) |
| <a id="file-1"></a> `file?` | `File` | Optional file to upload | [api/ElementAPI.ts:128](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L128) |
| <a id="filename"></a> `fileName?` | `string` | Optional file name for the message/file | [api/ElementAPI.ts:130](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L130) |

***

## ConsultCallOptions

Defined in: [api/ElementAPI.ts:133](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L133)

### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="interactionid-6"></a> `interactionId` | `string` | - | [api/ElementAPI.ts:134](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L134) |
| <a id="transferto-1"></a> `transferTo?` | `string` | User ID or handle to consult with (internal user/agent) | [api/ElementAPI.ts:136](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L136) |
| <a id="phonenumber-1"></a> `phoneNumber?` | `string` | Phone number to consult with (external number) | [api/ElementAPI.ts:138](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L138) |
| <a id="queueid-1"></a> `queueId?` | `string` | Queue ID to consult to. Can be obtained via getTransferQueuesInteraction | [api/ElementAPI.ts:140](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L140) |

***

## AgentStatus

Defined in: [api/ElementAPI.ts:143](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L143)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id-2"></a> `id` | `string` | [api/ElementAPI.ts:144](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L144) |
| <a id="name-1"></a> `name` | `string` | [api/ElementAPI.ts:145](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L145) |
| <a id="category"></a> `category` | `string` | [api/ElementAPI.ts:146](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L146) |

***

## ReasonCode

Defined in: [api/ElementAPI.ts:149](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L149)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id-3"></a> `id` | `string` | [api/ElementAPI.ts:150](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L150) |
| <a id="reason"></a> `reason` | `string` | [api/ElementAPI.ts:151](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L151) |
| <a id="type"></a> `type` | `"away"` \| `"busy"` \| `"available"` \| `"queueLogout"` | [api/ElementAPI.ts:152](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L152) |
| <a id="typedisplay"></a> `typeDisplay` | `string` | [api/ElementAPI.ts:153](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L153) |
| <a id="eliteauxcode"></a> `eliteAuxCode?` | `number` | [api/ElementAPI.ts:154](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L154) |
| <a id="isdisabled"></a> `isDisabled` | `boolean` | [api/ElementAPI.ts:155](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L155) |
| <a id="issystemcode"></a> `isSystemCode?` | `boolean` | [api/ElementAPI.ts:156](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L156) |
| <a id="createdat"></a> `createdAt` | `string` | [api/ElementAPI.ts:157](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L157) |
| <a id="createdby"></a> `createdBy` | `string` | [api/ElementAPI.ts:158](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L158) |
| <a id="updatedat"></a> `updatedAt` | `string` \| `null` | [api/ElementAPI.ts:159](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L159) |
| <a id="updatedby"></a> `updatedBy` | `string` \| `null` | [api/ElementAPI.ts:160](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L160) |
| <a id="inworkflowid"></a> `inWorkflowId` | `string` \| `null` | [api/ElementAPI.ts:161](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L161) |
| <a id="inworkflowversionid"></a> `inWorkflowVersionId` | `string` \| `null` | [api/ElementAPI.ts:162](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L162) |
| <a id="outworkflowid"></a> `outWorkflowId` | `string` \| `null` | [api/ElementAPI.ts:163](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L163) |
| <a id="outworkflowversionid"></a> `outWorkflowVersionId` | `string` \| `null` | [api/ElementAPI.ts:164](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L164) |
| <a id="queryfieldid"></a> `queryFieldId` | `string` \| `null` | [api/ElementAPI.ts:165](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L165) |

***

## GetReasonCodesParams

Defined in: [api/ElementAPI.ts:168](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L168)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="type-1"></a> `type?` | `"away"` \| `"busy"` \| `"available"` \| `"queueLogout"` \| `null` | [api/ElementAPI.ts:169](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L169) |

***

## GetReasonCodesResponse

Defined in: [api/ElementAPI.ts:172](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L172)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="reasons"></a> `reasons` | [`ReasonCode`](#reasoncode)[] | [api/ElementAPI.ts:173](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L173) |

***

## GetUserInteractionsParams

Defined in: [api/ElementAPI.ts:176](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L176)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="userid"></a> `userId?` | `string` | [api/ElementAPI.ts:177](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L177) |
| <a id="details-1"></a> `details?` | `boolean` | [api/ElementAPI.ts:178](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L178) |

***

## QueueLoggedIn

Defined in: [api/ElementAPI.ts:181](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L181)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="queueid-2"></a> `queueId` | `string` | [api/ElementAPI.ts:182](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L182) |
| <a id="name-2"></a> `name` | `string` | [api/ElementAPI.ts:183](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L183) |
| <a id="queueweight"></a> `queueWeight` | `number` | [api/ElementAPI.ts:184](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L184) |
| <a id="timezone"></a> `timeZone` | `string` | [api/ElementAPI.ts:185](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L185) |
| <a id="extension"></a> `extension` | `number` \| `null` | [api/ElementAPI.ts:186](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L186) |
| <a id="createdon"></a> `createdOn` | `string` | [api/ElementAPI.ts:187](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L187) |
| <a id="createdonunix"></a> `createdOnUnix` | `number` | [api/ElementAPI.ts:188](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L188) |

***

## QueueAccess

Defined in: [api/ElementAPI.ts:191](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L191)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="queueid-3"></a> `queueId` | `string` | [api/ElementAPI.ts:192](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L192) |
| <a id="name-3"></a> `name` | `string` | [api/ElementAPI.ts:193](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L193) |
| <a id="queueweight-1"></a> `queueWeight` | `number` | [api/ElementAPI.ts:194](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L194) |
| <a id="timezone-1"></a> `timeZone` | `string` | [api/ElementAPI.ts:195](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L195) |
| <a id="extension-1"></a> `extension` | `number` \| `null` | [api/ElementAPI.ts:196](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L196) |

***

## UserInteractionsUser

Defined in: [api/ElementAPI.ts:199](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L199)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id-4"></a> `id` | `string` | [api/ElementAPI.ts:200](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L200) |
| <a id="firstname"></a> `firstName` | `string` | [api/ElementAPI.ts:201](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L201) |
| <a id="lastname"></a> `lastName` | `string` | [api/ElementAPI.ts:202](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L202) |
| <a id="fullname"></a> `fullName` | `string` | [api/ElementAPI.ts:203](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L203) |
| <a id="title"></a> `title` | `string` \| `null` | [api/ElementAPI.ts:204](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L204) |
| <a id="email"></a> `email` | `string` | [api/ElementAPI.ts:205](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L205) |
| <a id="extension-2"></a> `extension` | `string` \| `null` | [api/ElementAPI.ts:206](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L206) |

***

## GetUserInteractionsResponse

Defined in: [api/ElementAPI.ts:209](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L209)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="interactions"></a> `interactions` | `Interaction`[] | [api/ElementAPI.ts:210](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L210) |
| <a id="viewing"></a> `viewing` | `Interaction`[] | [api/ElementAPI.ts:211](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L211) |
| <a id="combinedids"></a> `combinedIds?` | `string`[] | [api/ElementAPI.ts:212](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L212) |
| <a id="queue"></a> `queue` | \{ `loggedIn`: [`QueueLoggedIn`](#queueloggedin)[]; `access`: [`QueueAccess`](#queueaccess)[]; \} | [api/ElementAPI.ts:213](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L213) |
| `queue.loggedIn` | [`QueueLoggedIn`](#queueloggedin)[] | [api/ElementAPI.ts:214](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L214) |
| `queue.access` | [`QueueAccess`](#queueaccess)[] | [api/ElementAPI.ts:215](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L215) |
| <a id="user"></a> `user` | [`UserInteractionsUser`](#userinteractionsuser) | [api/ElementAPI.ts:217](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L217) |

***

## ElementAPIOptions

Defined in: [api/ElementAPI.ts:223](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L223)

Configuration options for ElementAPI initialization

### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="elementid"></a> `elementId?` | `string` | Unique identifier for this element instance (auto-generated if not provided) | [api/ElementAPI.ts:225](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L225) |
| <a id="timeout"></a> `timeout?` | `number` | API request timeout in milliseconds (default: 5000) | [api/ElementAPI.ts:227](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L227) |
| <a id="debug"></a> `debug?` | `boolean` | Enable debug logging to console (default: false) | [api/ElementAPI.ts:229](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L229) |
| <a id="requesttarget"></a> `requestTarget?` | `Window` | When set (e.g. iframe.contentWindow), API sends requests to this window instead of window.parent. Use this when ElementAPI runs in the adaptor/bridge and the Agent UI is in an iframe. | [api/ElementAPI.ts:234](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L234) |

***

## InteractionQueueInfo

Defined in: [api/ElementAPI.ts:238](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L238)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id-5"></a> `id` | `string` | [api/ElementAPI.ts:239](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L239) |
| <a id="name-4"></a> `name` | `string` | [api/ElementAPI.ts:240](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L240) |
| <a id="extension-3"></a> `extension` | `string` \| `null` | [api/ElementAPI.ts:241](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L241) |
| <a id="waitinginteractions"></a> `waitingInteractions` | `number` | [api/ElementAPI.ts:242](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L242) |
| <a id="countofcallbacks"></a> `countOfCallbacks` | `number` | [api/ElementAPI.ts:243](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L243) |
| <a id="countactiveagents"></a> `countActiveAgents` | `number` | [api/ElementAPI.ts:244](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L244) |
| <a id="totalcurrentinteractions"></a> `totalCurrentInteractions` | `number` | [api/ElementAPI.ts:245](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L245) |
| <a id="connectedinteractions"></a> `connectedInteractions` | `number` | [api/ElementAPI.ts:246](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L246) |
| <a id="avginteractionwaittime"></a> `avgInteractionWaitTime` | `number` | [api/ElementAPI.ts:247](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L247) |
| <a id="weight"></a> `weight` | `number` | [api/ElementAPI.ts:248](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L248) |
| <a id="eligible"></a> `eligible` | `boolean` | [api/ElementAPI.ts:249](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L249) |

***

## UserQueueInfo

Defined in: [api/ElementAPI.ts:253](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L253)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id-6"></a> `id` | `string` | [api/ElementAPI.ts:254](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L254) |
| <a id="name-5"></a> `name` | `string` | [api/ElementAPI.ts:255](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPI.ts#L255) |

***

## KeycloakConfig

Defined in: [auth/KeycloakAuth.ts:29](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L29)

Keycloak OAuth 2.0 PKCE Authentication Module

## Sandboxed Iframe Environment

**IMPORTANT:** Elements run in sandboxed iframes using `srcdoc`, which means:
- `window.location.origin` returns `"null"` (the literal string "null")
- `document.referrer` may be empty
- Direct fetch to external URLs may fail due to CORS
- BroadcastChannel doesn't work (requires valid origin)

Because of these limitations:
- Token refresh requests are delegated to the host via postMessage
- The host (with a valid origin) makes the actual HTTP request
- OAuth popup flow works because the popup opens redirect.html on the host's origin

## OAuth Flow

Uses postMessage-based config exchange with redirect.html:
1. Component opens popup directly
2. redirect.html requests config via postMessage
3. Component responds with config + code verifier
4. redirect.html performs token exchange
5. redirect.html sends token back to component

No localStorage bridging needed - config stays in memory.

### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="authorizationendpoint"></a> `authorizationEndpoint?` | `string` | - | [auth/KeycloakAuth.ts:30](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L30) |
| <a id="tokenendpoint"></a> `tokenEndpoint?` | `string` | - | [auth/KeycloakAuth.ts:31](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L31) |
| <a id="clientid"></a> `clientId?` | `string` | - | [auth/KeycloakAuth.ts:32](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L32) |
| <a id="scopes"></a> `scopes?` | `string`[] | - | [auth/KeycloakAuth.ts:33](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L33) |
| <a id="redirecturi"></a> `redirectUri?` | `string` | URL to redirect.html - used for OAuth callback and token refresh | [auth/KeycloakAuth.ts:35](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L35) |

***

## PopupOptions

Defined in: [auth/KeycloakAuth.ts:38](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L38)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="width"></a> `width?` | `number` | [auth/KeycloakAuth.ts:39](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L39) |
| <a id="height"></a> `height?` | `number` | [auth/KeycloakAuth.ts:40](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L40) |
| <a id="left"></a> `left?` | `number` | [auth/KeycloakAuth.ts:41](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L41) |
| <a id="top"></a> `top?` | `number` | [auth/KeycloakAuth.ts:42](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L42) |

***

## TokenResponse

Defined in: [auth/KeycloakAuth.ts:199](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L199)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="access_token"></a> `access_token` | `string` | [auth/KeycloakAuth.ts:200](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L200) |
| <a id="refresh_token"></a> `refresh_token?` | `string` | [auth/KeycloakAuth.ts:201](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L201) |
| <a id="expires_in"></a> `expires_in?` | `number` | [auth/KeycloakAuth.ts:202](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L202) |
| <a id="refresh_expires_in"></a> `refresh_expires_in?` | `number` | [auth/KeycloakAuth.ts:203](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L203) |
| <a id="token_type"></a> `token_type?` | `string` | [auth/KeycloakAuth.ts:204](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L204) |
| <a id="id_token"></a> `id_token?` | `string` | [auth/KeycloakAuth.ts:205](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L205) |

***

## StoredTokenData

Defined in: [auth/KeycloakAuth.ts:208](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L208)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="accesstoken"></a> `accessToken` | `string` | [auth/KeycloakAuth.ts:209](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L209) |
| <a id="refreshtoken-2"></a> `refreshToken?` | `string` | [auth/KeycloakAuth.ts:210](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L210) |
| <a id="expiresat"></a> `expiresAt?` | `number` | [auth/KeycloakAuth.ts:211](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L211) |
| <a id="refreshexpiresat"></a> `refreshExpiresAt?` | `number` | [auth/KeycloakAuth.ts:212](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L212) |

***

## GetUsersResponse

Defined in: [types/user.ts:10](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L10)

Response from getUsers API
Used for transfer/consult target selection

### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="id-7"></a> `id` | `string` | Handle / internal user ID | [types/user.ts:12](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L12) |
| <a id="firstname-1"></a> `firstName` | `string` | First name | [types/user.ts:14](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L14) |
| <a id="lastname-1"></a> `lastName` | `string` | Last name | [types/user.ts:16](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L16) |
| <a id="fullname-1"></a> `fullName` | `string` | Full name | [types/user.ts:18](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L18) |
| <a id="email-1"></a> `email` | `string` | Email address | [types/user.ts:20](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L20) |
| <a id="mobile"></a> `mobile` | `string` \| `null` | Mobile phone number | [types/user.ts:22](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L22) |
| <a id="presence"></a> `presence` | `string` \| `null` | VoIP/presence status (e.g., "available", "busy", "offline") | [types/user.ts:24](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L24) |
| <a id="cxstatus"></a> `cxStatus` | \{ `statusType`: `string`; `status`: `string`; \} | CX status information | [types/user.ts:26](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L26) |
| `cxStatus.statusType` | `string` | CX status category (e.g., "available", "busy", "away") | [types/user.ts:28](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L28) |
| `cxStatus.status` | `string` | CX status display name (e.g., "Available", "On Call", "Lunch") | [types/user.ts:30](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L30) |
| <a id="extension-4"></a> `extension` | `string` \| `null` | Extension number | [types/user.ts:33](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L33) |
| <a id="eligible-1"></a> `eligible` | `boolean` | Whether user is eligible for transfer | [types/user.ts:35](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L35) |

***

## UserLocation

Defined in: [types/user.ts:38](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L38)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="addressdata"></a> `addressData?` | \{ `address1`: `string`; `address2`: `string`; `city`: `string`; `state`: `string`; `country`: `string`; `postalCode`: `string`; `locationName`: `string`; \} | [types/user.ts:39](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L39) |
| `addressData.address1` | `string` | [types/user.ts:40](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L40) |
| `addressData.address2` | `string` | [types/user.ts:41](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L41) |
| `addressData.city` | `string` | [types/user.ts:42](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L42) |
| `addressData.state` | `string` | [types/user.ts:43](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L43) |
| `addressData.country` | `string` | [types/user.ts:44](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L44) |
| `addressData.postalCode` | `string` | [types/user.ts:45](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L45) |
| `addressData.locationName` | `string` | [types/user.ts:46](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L46) |
| <a id="locationid"></a> `locationId` | `string` | [types/user.ts:48](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L48) |
| <a id="e911number"></a> `e911Number` | `string` | [types/user.ts:49](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L49) |
| <a id="ise911"></a> `isE911` | `string` \| `boolean` | [types/user.ts:50](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L50) |
| <a id="e911calleridnumber"></a> `e911CallerIdNumber?` | `string` \| `null` | [types/user.ts:51](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L51) |

***

## QueueInfo

Defined in: [types/user.ts:54](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L54)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="queueid-4"></a> `queueId` | `string` | [types/user.ts:55](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L55) |
| <a id="name-6"></a> `name` | `string` | [types/user.ts:56](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L56) |
| <a id="isaccess"></a> `isAccess` | `boolean` | [types/user.ts:57](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L57) |
| <a id="isautologin"></a> `isAutoLogin` | `boolean` | [types/user.ts:58](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L58) |
| <a id="proficiency"></a> `proficiency?` | `unknown` | [types/user.ts:59](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L59) |

***

## UserTag

Defined in: [types/user.ts:62](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L62)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="tagid"></a> `tagId` | `string` | [types/user.ts:63](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L63) |
| <a id="backgroundcolor"></a> `backgroundColor` | `string` | [types/user.ts:64](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L64) |
| <a id="color"></a> `color` | `string` | [types/user.ts:65](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L65) |
| <a id="iconcode"></a> `iconCode` | `string` | [types/user.ts:66](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L66) |
| <a id="name-7"></a> `name` | `string` | [types/user.ts:67](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L67) |

***

## DefaultLeaveEventToStatus

Defined in: [types/user.ts:70](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L70)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="action"></a> `action` | `string` | [types/user.ts:71](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L71) |
| <a id="status-2"></a> `status` | `string` | [types/user.ts:72](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L72) |

***

## InfinityElement

Defined in: [types/user.ts:75](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L75)

### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="accountid"></a> `accountId` | `string` | [types/user.ts:76](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L76) |
| <a id="apiversionid"></a> `apiVersionId` | `string` | [types/user.ts:77](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L77) |
| <a id="config"></a> `config` | \{ `file`: \{ `filename`: `string`; `mimetype`: `string`; `size`: `number`; `storageId`: `string`; \}; \} | [types/user.ts:78](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L78) |
| `config.file` | \{ `filename`: `string`; `mimetype`: `string`; `size`: `number`; `storageId`: `string`; \} | [types/user.ts:79](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L79) |
| `config.file.filename` | `string` | [types/user.ts:80](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L80) |
| `config.file.mimetype` | `string` | [types/user.ts:81](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L81) |
| `config.file.size` | `number` | [types/user.ts:82](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L82) |
| `config.file.storageId` | `string` | [types/user.ts:83](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L83) |
| <a id="createdat-1"></a> `createdAt` | `string` | [types/user.ts:86](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L86) |
| <a id="createdby-1"></a> `createdBy` | `string` | [types/user.ts:87](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L87) |
| <a id="folderid"></a> `folderId` | `string` \| `null` | [types/user.ts:88](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L88) |
| <a id="icon"></a> `icon` | `string` | [types/user.ts:89](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L89) |
| <a id="id-8"></a> `id` | `string` | [types/user.ts:90](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L90) |
| <a id="name-8"></a> `name` | `string` | [types/user.ts:91](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L91) |
| <a id="tagname"></a> `tagName` | `string` | [types/user.ts:92](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L92) |
| <a id="updatedat-1"></a> `updatedAt` | `string` | [types/user.ts:93](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L93) |
| <a id="updatedby-1"></a> `updatedBy` | `string` \| `null` | [types/user.ts:94](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L94) |
| <a id="uploadedat"></a> `uploadedAt` | `string` \| `null` | [types/user.ts:95](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L95) |
| <a id="uploadedby"></a> `uploadedBy` | `string` \| `null` | [types/user.ts:96](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L96) |

***

## UserInfo

Defined in: [types/user.ts:99](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L99)

### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="userid-1"></a> `userId` | `string` | User ID | [types/user.ts:102](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L102) |
| <a id="status-3"></a> `status?` | `string` | Whether the user is enabled (status === 'enabled' for yes) | [types/user.ts:104](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L104) |
| <a id="firstname-2"></a> `firstName` | `string` | First name | [types/user.ts:106](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L106) |
| <a id="lastname-2"></a> `lastName` | `string` | Last name | [types/user.ts:108](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L108) |
| <a id="namesuffix"></a> `nameSuffix?` | `string` \| `null` | Name suffix (e.g., Jr., Sr., III) | [types/user.ts:110](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L110) |
| <a id="title-1"></a> `title` | `string` | Job title | [types/user.ts:112](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L112) |
| <a id="email-2"></a> `email` | `string` | Email address | [types/user.ts:114](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L114) |
| <a id="mobile-1"></a> `mobile?` | `string` \| `null` | Mobile phone number | [types/user.ts:116](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L116) |
| <a id="languagecode"></a> `languageCode?` | `string` | Language code (e.g., 'en', 'es') | [types/user.ts:118](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L118) |
| <a id="location"></a> `location?` | [`UserLocation`](#userlocation) \| `null` | E911 location information | [types/user.ts:120](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L120) |
| <a id="timezone-2"></a> `timezone?` | `string` | Timezone (e.g., 'America/New_York') | [types/user.ts:122](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L122) |
| <a id="licensetype"></a> `licenseType?` | `string` | License type | [types/user.ts:126](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L126) |
| <a id="consolepermissions"></a> `consolePermissions?` | \{ `account?`: `Record`\<`"read"`, `string`\>; `api?`: `Record`\<`"read"`, `string`\>; `callRecordings?`: `Record`\<`"delete"`, `string`\>; `cx?`: `Record`\<`"read"`, `string`\>; `mL?`: `Record`\<`"read"`, `string`\>; `numbers?`: `Record`\<`"read"`, `string`\>; `objects?`: `Record`\<`"read"`, `string`\>; `portal?`: `Record`\<`"console-web"`, `string`\>; `queues?`: `Record`\<`"read"`, `string`\>; \} | Console permissions | [types/user.ts:128](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L128) |
| `consolePermissions.account?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:129](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L129) |
| `consolePermissions.api?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:130](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L130) |
| `consolePermissions.callRecordings?` | `Record`\<`"delete"`, `string`\> | - | [types/user.ts:131](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L131) |
| `consolePermissions.cx?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:132](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L132) |
| `consolePermissions.mL?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:133](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L133) |
| `consolePermissions.numbers?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:134](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L134) |
| `consolePermissions.objects?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:135](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L135) |
| `consolePermissions.portal?` | `Record`\<`"console-web"`, `string`\> | - | [types/user.ts:136](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L136) |
| `consolePermissions.queues?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:137](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L137) |
| <a id="apppermissions"></a> `appPermissions?` | \{ `agent?`: `Record`\<`"read"`, `string`\>; `analytics?`: `Record`\<`"read"`, `string`\>; `chat?`: `Record`\<`"read"` \| `"admin"`, `string`\>; `coaching?`: `Record`\<`"read"`, `string`\>; `contacts?`: `Record`\<`"read"`, `string`\>; `workflowReplay?`: `Record`\<`"read"`, `string`\>; `dashboards?`: `Record`\<`"read"`, `string`\>; `portal?`: \{ `app-android`: `string`; `app-ios`: `string`; `app-osx`: `string`; `app-web`: `string`; `app-win`: `string`; `app-support-access`: `string`; \}; `queueList?`: `Record`\<`"read"`, `string`\>; `queueToggling?`: `Record`\<`"read"`, `string`\>; `teamview?`: `Record`\<`"read"`, `string`\>; `ucFax?`: `Record`\<`"read"`, `string`\>; `outreachmonitor?`: `Record`\<`"read"`, `string`\>; \} | Application permissions | [types/user.ts:140](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L140) |
| `appPermissions.agent?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:141](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L141) |
| `appPermissions.analytics?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:142](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L142) |
| `appPermissions.chat?` | `Record`\<`"read"` \| `"admin"`, `string`\> | - | [types/user.ts:143](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L143) |
| `appPermissions.coaching?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:144](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L144) |
| `appPermissions.contacts?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:145](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L145) |
| `appPermissions.workflowReplay?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:146](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L146) |
| `appPermissions.dashboards?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:147](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L147) |
| `appPermissions.portal?` | \{ `app-android`: `string`; `app-ios`: `string`; `app-osx`: `string`; `app-web`: `string`; `app-win`: `string`; `app-support-access`: `string`; \} | - | [types/user.ts:148](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L148) |
| `appPermissions.portal.app-android` | `string` | - | [types/user.ts:149](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L149) |
| `appPermissions.portal.app-ios` | `string` | - | [types/user.ts:150](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L150) |
| `appPermissions.portal.app-osx` | `string` | - | [types/user.ts:151](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L151) |
| `appPermissions.portal.app-web` | `string` | - | [types/user.ts:152](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L152) |
| `appPermissions.portal.app-win` | `string` | - | [types/user.ts:153](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L153) |
| `appPermissions.portal.app-support-access` | `string` | - | [types/user.ts:154](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L154) |
| `appPermissions.queueList?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:156](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L156) |
| `appPermissions.queueToggling?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:157](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L157) |
| `appPermissions.teamview?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:158](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L158) |
| `appPermissions.ucFax?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:159](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L159) |
| `appPermissions.outreachmonitor?` | `Record`\<`"read"`, `string`\> | - | [types/user.ts:160](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L160) |
| <a id="outboundpermissions"></a> `outboundPermissions?` | \{ `task`: `"0"` \| `"1"`; `email`: `"0"` \| `"1"`; `phone`: `"0"` \| `"1"`; `messaging`: `"0"` \| `"1"`; \} | Outbound permissions by communication type | [types/user.ts:163](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L163) |
| `outboundPermissions.task` | `"0"` \| `"1"` | - | [types/user.ts:164](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L164) |
| `outboundPermissions.email` | `"0"` \| `"1"` | - | [types/user.ts:165](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L165) |
| `outboundPermissions.phone` | `"0"` \| `"1"` | - | [types/user.ts:166](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L166) |
| `outboundPermissions.messaging` | `"0"` \| `"1"` | - | [types/user.ts:167](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L167) |
| <a id="rejectinteractions"></a> `rejectInteractions?` | `boolean` | Inbound permissions - can reject interactions | [types/user.ts:170](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L170) |
| <a id="monitoringaction"></a> `monitoringAction?` | `string` | Monitoring action configuration | [types/user.ts:172](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L172) |
| <a id="completedaction"></a> `completedAction?` | `string` | Completed action configuration | [types/user.ts:174](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L174) |
| <a id="interactionviewstype"></a> `interactionViewsType?` | `string` | Interaction view type | [types/user.ts:176](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L176) |
| <a id="modifyinteractionviews"></a> `modifyInteractionViews?` | `boolean` | Can create/edit interaction views | [types/user.ts:178](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L178) |
| <a id="tags"></a> `tags?` | [`UserTag`](#usertag)[] | List of assigned tags | [types/user.ts:182](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L182) |
| <a id="personalqueueid"></a> `personalQueueId?` | `string` | Personal queue ID | [types/user.ts:186](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L186) |
| <a id="defaultoutboundqueue"></a> `defaultOutboundQueue?` | `string` | Default outbound queue name | [types/user.ts:188](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L188) |
| <a id="outboundactionandstatus"></a> `outboundActionAndStatus?` | [`DefaultLeaveEventToStatus`](#defaultleaveeventtostatus) | Outbound call action and status | [types/user.ts:190](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L190) |
| <a id="inboundactionandstatus"></a> `inboundActionAndStatus?` | [`DefaultLeaveEventToStatus`](#defaultleaveeventtostatus) | Inbound call action and status | [types/user.ts:192](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L192) |
| <a id="callbackactionandstatus"></a> `callbackActionAndStatus?` | [`DefaultLeaveEventToStatus`](#defaultleaveeventtostatus) | Callback action and status | [types/user.ts:194](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L194) |
| <a id="voicemailactionandstatus"></a> `voicemailActionAndStatus?` | [`DefaultLeaveEventToStatus`](#defaultleaveeventtostatus) | Voicemail action and status | [types/user.ts:196](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L196) |
| <a id="queues"></a> `queues?` | [`QueueInfo`](#queueinfo)[] | List of assigned queues with access, auto-login, and proficiency info | [types/user.ts:198](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L198) |
| <a id="phonespaces"></a> `phoneSpaces?` | `number` | Number of concurrent phone interactions allowed | [types/user.ts:202](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L202) |
| <a id="messagingspaces"></a> `messagingSpaces?` | `number` | Number of concurrent messaging interactions allowed | [types/user.ts:204](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L204) |
| <a id="emailspaces"></a> `emailSpaces?` | `number` | Number of concurrent email interactions allowed | [types/user.ts:206](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L206) |
| <a id="taskspaces"></a> `taskSpaces?` | `number` | Number of concurrent task interactions allowed | [types/user.ts:208](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L208) |
| <a id="eliteextension"></a> `eliteExtension?` | `string` \| `null` | Elite Agent Extension | [types/user.ts:212](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L212) |
| <a id="eliteagentid"></a> `eliteAgentId?` | `string` \| `null` | Elite Agent ID | [types/user.ts:214](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L214) |
| <a id="elitesipaddress"></a> `eliteSipAddress?` | `string` \| `null` | SIP Address | [types/user.ts:216](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L216) |
| <a id="elitesbcgroupid"></a> `eliteSbcGroupId?` | `string` \| `null` | SBC Group ID | [types/user.ts:218](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L218) |
| <a id="crmconfigurations"></a> `crmConfigurations?` | `unknown` | CRM Configuration object | [types/user.ts:222](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L222) |
| <a id="infinityelements"></a> `infinityElements?` | [`InfinityElement`](#infinityelement)[] | App-level Infinity Elements assigned | [types/user.ts:224](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L224) |
| <a id="authtoken"></a> `authToken?` | `string` | Authentication token (JWT) using accessToken | [types/user.ts:228](../node_modules/@avaya/infinity-elements-api/src/types/user.ts#L228) |

***

## InteractionStatusChangedCallback()

```ts
type InteractionStatusChangedCallback = (payload: {
  interactionId: string;
  status: string;
}) => void;
```

Defined in: [api/ElementAPIEvents.ts:19](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L19)

### Parameters

| Parameter | Type |
| ------ | ------ |
| `payload` | \{ `interactionId`: `string`; `status`: `string`; \} |
| `payload.interactionId` | `string` |
| `payload.status` | `string` |

### Returns

`void`

***

## InteractionEndedCallback()

```ts
type InteractionEndedCallback = (interactionId: string) => void;
```

Defined in: [api/ElementAPIEvents.ts:23](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L23)

### Parameters

| Parameter | Type |
| ------ | ------ |
| `interactionId` | `string` |

### Returns

`void`

***

## InteractionAcceptedCallback()

```ts
type InteractionAcceptedCallback = (interactionId: string) => void;
```

Defined in: [api/ElementAPIEvents.ts:24](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L24)

### Parameters

| Parameter | Type |
| ------ | ------ |
| `interactionId` | `string` |

### Returns

`void`

***

## InteractionUpdatedCallback()

```ts
type InteractionUpdatedCallback = (payload: {
  interactionId: string;
  event: "interaction.update";
  payload: Interaction;
}) => void;
```

Defined in: [api/ElementAPIEvents.ts:25](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L25)

### Parameters

| Parameter | Type |
| ------ | ------ |
| `payload` | \{ `interactionId`: `string`; `event`: `"interaction.update"`; `payload`: `Interaction`; \} |
| `payload.interactionId` | `string` |
| `payload.event` | `"interaction.update"` |
| `payload.payload` | `Interaction` |

### Returns

`void`

***

## ConsultStatusChangedCallback()

```ts
type ConsultStatusChangedCallback = (payload: {
  interactionId: string;
  consultStatus: string;
  consultParty?: string;
  error?: string;
}) => void;
```

Defined in: [api/ElementAPIEvents.ts:30](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L30)

### Parameters

| Parameter | Type |
| ------ | ------ |
| `payload` | \{ `interactionId`: `string`; `consultStatus`: `string`; `consultParty?`: `string`; `error?`: `string`; \} |
| `payload.interactionId` | `string` |
| `payload.consultStatus` | `string` |
| `payload.consultParty?` | `string` |
| `payload.error?` | `string` |

### Returns

`void`

***

## CompleteAsConferenceCallback()

```ts
type CompleteAsConferenceCallback = (payload: {
  interactionId: string;
}) => void;
```

Defined in: [api/ElementAPIEvents.ts:36](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L36)

### Parameters

| Parameter | Type |
| ------ | ------ |
| `payload` | \{ `interactionId`: `string`; \} |
| `payload.interactionId` | `string` |

### Returns

`void`

***

## FeedMessageCallback()

```ts
type FeedMessageCallback = (message: Message, interactionId?: string) => void;
```

Defined in: [api/ElementAPIEvents.ts:44](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L44)

Callback for feed message events.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `message` | `Message` | The message received |
| `interactionId?` | `string` | Optional interaction ID the message belongs to |

### Returns

`void`

***

## ErrorCallback()

```ts
type ErrorCallback = (error: {
  code: string;
  message: string;
  details?: unknown;
}) => void;
```

Defined in: [api/ElementAPIEvents.ts:48](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L48)

### Parameters

| Parameter | Type |
| ------ | ------ |
| `error` | \{ `code`: `string`; `message`: `string`; `details?`: `unknown`; \} |
| `error.code` | `string` |
| `error.message` | `string` |
| `error.details?` | `unknown` |

### Returns

`void`

***

## AgentStateChangedCallback()

```ts
type AgentStateChangedCallback = (payload: {
  previousState: string;
  currentState: string;
  reason?: string;
}) => void;
```

Defined in: [api/ElementAPIEvents.ts:53](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L53)

### Parameters

| Parameter | Type |
| ------ | ------ |
| `payload` | \{ `previousState`: `string`; `currentState`: `string`; `reason?`: `string`; \} |
| `payload.previousState` | `string` |
| `payload.currentState` | `string` |
| `payload.reason?` | `string` |

### Returns

`void`

***

## CHANNEL\_NAMES

```ts
const CHANNEL_NAMES: {
  INTERACTION_STATUS_CHANGED: "interaction-status-changed";
  INTERACTION_ENDED: "on-interaction-ended";
  INTERACTION_ACCEPTED: "on-interaction-accepted";
  INTERACTION_UPDATED: "on-interaction-updated";
  CONSULT_STATUS_CHANGED: "consult-status-changed";
  COMPLETE_AS_CONFERENCE: "on-complete-as-conference";
  FEED_MESSAGE: "feed-message";
  AGENT_STATE_CHANGED: "agent-state-changed";
  INTER_ELEMENT: "inter-element";
};
```

Defined in: [api/ElementAPIEvents.ts:5](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L5)

### Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="interaction_status_changed"></a> `INTERACTION_STATUS_CHANGED` | `"interaction-status-changed"` | `"interaction-status-changed"` | [api/ElementAPIEvents.ts:7](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L7) |
| <a id="interaction_ended"></a> `INTERACTION_ENDED` | `"on-interaction-ended"` | `"on-interaction-ended"` | [api/ElementAPIEvents.ts:8](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L8) |
| <a id="interaction_accepted"></a> `INTERACTION_ACCEPTED` | `"on-interaction-accepted"` | `"on-interaction-accepted"` | [api/ElementAPIEvents.ts:9](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L9) |
| <a id="interaction_updated"></a> `INTERACTION_UPDATED` | `"on-interaction-updated"` | `"on-interaction-updated"` | [api/ElementAPIEvents.ts:10](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L10) |
| <a id="consult_status_changed"></a> `CONSULT_STATUS_CHANGED` | `"consult-status-changed"` | `"consult-status-changed"` | [api/ElementAPIEvents.ts:11](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L11) |
| <a id="complete_as_conference"></a> `COMPLETE_AS_CONFERENCE` | `"on-complete-as-conference"` | `"on-complete-as-conference"` | [api/ElementAPIEvents.ts:12](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L12) |
| <a id="feed_message"></a> `FEED_MESSAGE` | `"feed-message"` | `"feed-message"` | [api/ElementAPIEvents.ts:13](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L13) |
| <a id="agent_state_changed"></a> `AGENT_STATE_CHANGED` | `"agent-state-changed"` | `"agent-state-changed"` | [api/ElementAPIEvents.ts:14](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L14) |
| <a id="inter_element"></a> `INTER_ELEMENT` | `"inter-element"` | `"inter-element"` | [api/ElementAPIEvents.ts:16](../node_modules/@avaya/infinity-elements-api/src/api/ElementAPIEvents.ts#L16) |

***

## VERSION

```ts
const VERSION: "0.1.0" = "0.1.0";
```

Defined in: [index.ts:75](../node_modules/@avaya/infinity-elements-api/src/index.ts#L75)

***

## setupOAuthCallbackHandler()

```ts
function setupOAuthCallbackHandler(): void;
```

Defined in: [auth/KeycloakAuth.ts:74](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L74)

Setup OAuth callback handler - call once at app initialization

Sets up listener for redirect.html config requests

### Returns

`void`

***

## refreshAccessToken()

```ts
function refreshAccessToken(
   refreshToken: string, 
   tokenEndpoint: string, 
clientId: string): Promise<TokenResponse>;
```

Defined in: [auth/KeycloakAuth.ts:229](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L229)

Refresh an expired access token using the refresh token

Elements run in sandboxed iframes (about:srcdoc) which have origin "null".
Direct fetch to Keycloak fails due to CORS.

This function delegates the refresh request to the host (agent-ui) via
postMessage. The host has a proper origin and can make the request
without CORS issues. This is completely silent - no popups or visible UI.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `refreshToken` | `string` | The refresh token to use |
| `tokenEndpoint` | `string` | The token endpoint URL |
| `clientId` | `string` | The OAuth client ID |

### Returns

`Promise`\<[`TokenResponse`](#tokenresponse)\>

***

## getStoredTokenData()

```ts
function getStoredTokenData(jwtStorageKey: string): StoredTokenData | null;
```

Defined in: [auth/KeycloakAuth.ts:359](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L359)

Get stored token data from localStorage

### Parameters

| Parameter | Type |
| ------ | ------ |
| `jwtStorageKey` | `string` |

### Returns

[`StoredTokenData`](#storedtokendata) \| `null`

***

## isTokenExpired()

```ts
function isTokenExpired(tokenData: StoredTokenData): boolean;
```

Defined in: [auth/KeycloakAuth.ts:386](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L386)

Check if a token is expired

### Parameters

| Parameter | Type |
| ------ | ------ |
| `tokenData` | [`StoredTokenData`](#storedtokendata) |

### Returns

`boolean`

***

## isRefreshTokenExpired()

```ts
function isRefreshTokenExpired(tokenData: StoredTokenData): boolean;
```

Defined in: [auth/KeycloakAuth.ts:401](../node_modules/@avaya/infinity-elements-api/src/auth/KeycloakAuth.ts#L401)

Check if refresh token is expired

### Parameters

| Parameter | Type |
| ------ | ------ |
| `tokenData` | [`StoredTokenData`](#storedtokendata) |

### Returns

`boolean`
