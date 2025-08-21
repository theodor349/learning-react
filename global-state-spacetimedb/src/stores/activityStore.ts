import {Activity, DbConnection} from "@/module_bindings";
import {getDbConnection} from '@/utils/spacetimedb/connectionFactory';
import {onSubscriptionChange} from "@/utils/spacetimedb/subscriptionEvents";
import {reducer} from "next/dist/client/components/router-reducer/router-reducer";

class ActivityStore {
  private listeners: Set<() => void> = new Set();
  private connection: DbConnection | null = null;
  private cachedSnapshot: Activity[] = [];
  private serverSnapshot: Activity[] = [];

  constructor() {
    onSubscriptionChange(() => {
      this.updateSnapshot();
    });
  }

  public subscribe(onStoreChange: () => void) {
    this.listeners.add(onStoreChange);
    return () => {
      // Cleanup on unmount
      this.listeners.delete(onStoreChange);
    };
  }

  public getSnapshot() {
    try {
      this.getConnection();
      return this.cachedSnapshot;
    } catch (error) {
      const isNotSSR = typeof window !== 'undefined'
      if(isNotSSR)
      {
        // This would be an unexpected error on the client-side
        console.error('Unexpected error while obtaining snapshot:', error);
      }
      return this.serverSnapshot;
    }
  }

  public getServerSnapshot() {
    // Return the same reference to prevent unnecessary SSR re-renders
    return this.serverSnapshot;
  }

  private getConnection(): DbConnection {
    if (!this.connection) {
      this.connection = getDbConnection();
      this.connection.db.activity.onInsert((ctx, row) => this.updateSnapshot());
      this.connection.db.activity.onUpdate((ctx, oldRow, newRow) => this.updateSnapshot());
      this.connection.db.activity.onDelete((ctx, row) => this.updateSnapshot());
    }
    return this.connection;
  }

  public sendMessage(message: string){
    if (this.connection) {
      this.connection.reducers.addActivity(message, BigInt(1));
    }
  }

  private updateSnapshot() {
    if (this.connection) {
      this.cachedSnapshot = Array.from(this.connection.db.activity.iter());
      this.emitChange();
    }
  }

  private emitChange() {
    for (const listener of this.listeners) {
      listener();
    }
  }
}

export const activityStore = new ActivityStore();