'use client'

import {DbConnection} from '@/module_bindings';
import {onConnect, onConnectError, onDisconnect} from "@/utils/spacetimedb/connectionHandlers";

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
  console.log('[SpacetimeDB] Building connection...');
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