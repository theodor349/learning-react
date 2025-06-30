'use client'

import {DbConnection} from '@/module_bindings';
import {onConnect, onConnectError, onDisconnect} from "@/utils/spacetimedb/connectionHandlers";
import {cleanupConnectionListener} from "@/utils/spacetimedb/connectionEvents";
import {cleanupSubscriptionListener} from "@/utils/spacetimedb/subscriptionEvents";

let singletonConnection: DbConnection | null = null;

export const getDbConnection = (): DbConnection => {
  const isSSR = typeof window === 'undefined';
  if (isSSR) {
    throw new Error('Cannot use SpacetimeDB on the server.');
  }

  if (singletonConnection) {
    return singletonConnection;
  }

  singletonConnection = buildDbConnection()
  return singletonConnection;
};

const buildDbConnection = () => {
  console.log('[SpacetimeDB] Connecting...');
  return DbConnection.builder()
  .withUri('ws://localhost:3000')
  .withModuleName('weekly-review-ui')
  .withToken(getAuthToken())
  .onConnect(onConnect)
  .onDisconnect(onDisconnect)
  .onConnectError(onConnectError)
  .build();
}

const getAuthToken = () => {
  const token = localStorage.getItem('auth_token');
  if(token)
    return token;
   return "";
}

export const disconnectDbConnection = () => {
  if (singletonConnection) {
    console.log('[SpacetimeDB] Disconnecting...');
    singletonConnection.disconnect();
    singletonConnection = null;
  }
  cleanupConnectionListener();
  cleanupSubscriptionListener();
};