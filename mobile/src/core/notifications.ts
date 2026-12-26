import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { CloudSession } from '../data/social';
import { registerEdgePushToken } from './chatSocket';
import { saveCloudSession } from './cloudSync';

export const CHAT_NOTIFICATION_CHANNEL_ID = 'chat-messages';
const ANDROID_IMPORTANCE_MAX = 7;

let activeNotificationPeerId: string | null = null;
let handlerConfigured = false;
let channelReadyPromise: Promise<void> | null = null;

/** Tracks which peer thread is open so foreground banners do not cover an active conversation. */
export function setActiveNotificationPeerId(peerId: string | null): void {
  activeNotificationPeerId = peerId;
}

function isExpoGoAndroid(): boolean {
  return Platform.OS === 'android' && Boolean(Constants.expoGoConfig);
}

/** Configures how notifications behave while the app is open in the foreground. */
export function ensureNotificationHandlerConfigured(): void {
  if (handlerConfigured || Platform.OS === 'web') return;
  handlerConfigured = true;
  Notifications.setNotificationHandler({
    handleNotification: async (notification) => {
      const data = notification.request.content.data as
        | { type?: unknown; senderId?: unknown }
        | undefined;
      const senderId = typeof data?.senderId === 'string' ? data.senderId : null;
      const suppressBanner =
        Boolean(senderId) && senderId === activeNotificationPeerId;

      return {
        shouldPlaySound: !suppressBanner,
        shouldSetBadge: false,
        shouldShowBanner: !suppressBanner,
        shouldShowList: !suppressBanner,
      };
    },
  });
}

/** Creates the Android notification channel required on Android 13+ before requesting push permission. */
export function ensureChatNotificationChannel(): Promise<void> {
  if (Platform.OS !== 'android') return Promise.resolve();
  if (!channelReadyPromise) {
    channelReadyPromise = Notifications.setNotificationChannelAsync(
      CHAT_NOTIFICATION_CHANNEL_ID,
      {
        name: 'Chat Messages',
        importance: ANDROID_IMPORTANCE_MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#10B981',
      }
    )
      .then(() => undefined)
      .catch(() => {
        channelReadyPromise = null;
      });
  }
  return channelReadyPromise;
}

/**
 * Requests notification permission, obtains the native FCM/APNs device token,
 * and registers it with ChatHub (/push/register) when changed.
 */
export async function registerForChatPushNotifications(
  session: CloudSession
): Promise<CloudSession> {
  if (!session.edgeUrl || Platform.OS === 'web' || isExpoGoAndroid()) {
    return session;
  }

  ensureNotificationHandlerConfigured();
  await ensureChatNotificationChannel();

  try {
    const perms = await Notifications.getPermissionsAsync();
    let finalStatus = perms.status;
    if (finalStatus !== 'granted') {
      const requested = await Notifications.requestPermissionsAsync();
      finalStatus = requested.status;
    }
    if (finalStatus !== 'granted') {
      return session;
    }

    const tokenRes = await Notifications.getDevicePushTokenAsync();
    const pushToken = typeof tokenRes.data === 'string' ? tokenRes.data.trim() : '';
    if (!pushToken) {
      return session;
    }

    if (session.pushToken === pushToken) {
      return session;
    }

    const platform = Platform.OS === 'ios' ? 'ios' : 'android';
    await registerEdgePushToken(session, pushToken, platform);
    const updated: CloudSession = { ...session, pushToken };
    await saveCloudSession(updated);
    return updated;
  } catch {
    return session;
  }
}

/** Clears this device's push token inside ChatHub when the user signs out. */
export async function unregisterChatPushToken(session: CloudSession | null): Promise<void> {
  if (!session?.edgeUrl || !session.pushToken || Platform.OS === 'web') return;
  try {
    const platform = Platform.OS === 'ios' ? 'ios' : 'android';
    await registerEdgePushToken(session, '', platform);
  } catch {
    // non-fatal cleanup on sign-out
  }
}

/** Listens for notification taps (including cold launch) and rotated device push tokens. */
export function attachNotificationListeners(handlers: {
  onOpenSender: (senderId: string) => void;
  onTokenRotated?: (pushToken: string) => void;
}): () => void {
  if (Platform.OS === 'web') {
    return () => {};
  }

  ensureNotificationHandlerConfigured();

  const handleResponse = (response: Notifications.NotificationResponse | null) => {
    if (!response) return;
    const data = response.notification.request.content.data as
      | { senderId?: unknown }
      | undefined;
    const senderId = typeof data?.senderId === 'string' ? data.senderId.trim() : '';
    if (senderId) {
      handlers.onOpenSender(senderId);
    }
    try {
      Notifications.clearLastNotificationResponse();
    } catch {
      // ignore if unavailable
    }
  };

  try {
    handleResponse(Notifications.getLastNotificationResponse());
  } catch {
    // ignore in unsupported runtimes
  }

  const responseSub = Notifications.addNotificationResponseReceivedListener(handleResponse);
  const tokenSub =
    !isExpoGoAndroid() && handlers.onTokenRotated
      ? Notifications.addPushTokenListener((ev) => {
          const nextToken = typeof ev.data === 'string' ? ev.data.trim() : '';
          if (nextToken) {
            handlers.onTokenRotated?.(nextToken);
          }
        })
      : null;

  return () => {
    responseSub.remove();
    tokenSub?.remove();
  };
}
