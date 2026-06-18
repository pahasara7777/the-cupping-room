export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      menu_items: {
        Row: {
          id: string;
          name: string;
          category: string;
          price: number;
          tasting_notes: string;
          origin: string | null;
          process: string | null;
          image_url: string | null;
          available: boolean;
        };
        Insert: {
          id?: string;
          name: string;
          category: string;
          price: number;
          tasting_notes: string;
          origin?: string | null;
          process?: string | null;
          image_url?: string | null;
          available?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["menu_items"]["Insert"]>;
      };
      orders: {
        Row: {
          id: string;
          ticket_number: string;
          items: Json;
          status: string;
          pickup_time: string;
          total: number;
          created_at: string;
          customer_email: string | null;
        };
        Insert: {
          id?: string;
          ticket_number: string;
          items: Json;
          status?: string;
          pickup_time: string;
          total: number;
          created_at?: string;
          customer_email?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["orders"]["Insert"]>;
      };
      customers: {
        Row: {
          id: string;
          name: string;
          email: string;
          loyalty_points: number;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          loyalty_points?: number;
        };
        Update: Partial<Database["public"]["Tables"]["customers"]["Insert"]>;
      };
    };
  };
}
