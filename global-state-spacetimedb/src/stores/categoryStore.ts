import {Category, DbConnection} from "@/module_bindings";
import {getDbConnection} from '@/utils/spacetimedb/connectionFactory';
import {onSubscriptionChange} from "@/utils/spacetimedb/subscriptionEvents";

class CategoryStore {
  private listeners: Set<() => void> = new Set();
  private connection: DbConnection | null = null;
  private cachedSnapshot: Category[] = [];
  private serverSnapshot: Category[] = [];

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
      if(typeof window !== 'undefined')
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
      this.connection.db.category.onInsert((ctx, row) => this.updateSnapshot());
      this.connection.db.category.onUpdate((ctx, oldRow, newRow) => this.updateSnapshot());
      this.connection.db.category.onDelete((ctx, row) => this.updateSnapshot());
    }
    return this.connection;
  }

  private updateSnapshot() {
    if (this.connection) {
      this.cachedSnapshot = Array.from(this.connection.db.category.iter());
      this.emitChange();
    }
  }

  private emitChange() {
    for (const listener of this.listeners) {
      listener();
    }
  }
}

export const categoryStore = new CategoryStore();