export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          extensions?: Json;
          operationName?: string;
          query?: string;
          variables?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      BoardMembers: {
        Row: {
          created_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'BoardMembers_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: true;
            referencedRelation: 'Users';
            referencedColumns: ['id'];
          },
        ];
      };
      CompositeGearItems: {
        Row: {
          id: string;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          id?: string;
          name: string;
        };
        Update: {
          id?: string;
          name?: string;
        };
        Relationships: [];
      };
      CompositeGearItems_GearItems: {
        Row: {
          amount: number;
          composite_gear_item_id: string;
          gear_item_id: string;
        };
        ComputedFields: never;
        Insert: {
          amount: number;
          composite_gear_item_id: string;
          gear_item_id: string;
        };
        Update: {
          amount?: number;
          composite_gear_item_id?: string;
          gear_item_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'CompositeGearItems_GearItems_composite_gear_item_id_fkey';
            columns: ['composite_gear_item_id'];
            isOneToOne: false;
            referencedRelation: 'CompositeGearItems';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'CompositeGearItems_GearItems_gear_item_id_fkey';
            columns: ['gear_item_id'];
            isOneToOne: false;
            referencedRelation: 'RentalItems';
            referencedColumns: ['id'];
          },
        ];
      };
      GearInventory: {
        Row: {
          created_at: string;
          details: string;
          id: string;
          lifespan: number;
          production_date: string | null;
          purchase_date: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          details?: string;
          id?: string;
          lifespan?: number;
          production_date?: string | null;
          purchase_date?: string | null;
        };
        Update: {
          created_at?: string;
          details?: string;
          id?: string;
          lifespan?: number;
          production_date?: string | null;
          purchase_date?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'GearInventory_Inventory_id_fkey';
            columns: ['id'];
            isOneToOne: true;
            referencedRelation: 'Inventory';
            referencedColumns: ['id'];
          },
        ];
      };
      Inventory: {
        Row: {
          amount: number;
          created_at: string;
          id: string;
          rental_item_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          amount: number;
          created_at?: string;
          id?: string;
          rental_item_id?: string | null;
        };
        Update: {
          amount?: number;
          created_at?: string;
          id?: string;
          rental_item_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'Inventory_rental_item_id_fkey';
            columns: ['rental_item_id'];
            isOneToOne: false;
            referencedRelation: 'RentalItems';
            referencedColumns: ['id'];
          },
        ];
      };
      InventoryItemEvents: {
        Row: {
          event: NonNullable<Json>;
          id: string;
          item_id: string;
          occured_on: string;
        };
        ComputedFields: never;
        Insert: {
          event: NonNullable<Json>;
          id?: string;
          item_id: string;
          occured_on?: string;
        };
        Update: {
          event?: NonNullable<Json>;
          id?: string;
          item_id?: string;
          occured_on?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'InventoryItemEvents_Inventory_id_fkey';
            columns: ['item_id'];
            isOneToOne: false;
            referencedRelation: 'Inventory';
            referencedColumns: ['id'];
          },
        ];
      };
      Memberships: {
        Row: {
          created_at: string;
          id: string;
          kbf_uiaa_member: Database['public']['Enums']['kbf_uiaa'];
          sportscard: boolean;
          student: Database['public']['Enums']['student'];
          user_id: string;
          year: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          kbf_uiaa_member: Database['public']['Enums']['kbf_uiaa'];
          sportscard: boolean;
          student: Database['public']['Enums']['student'];
          user_id?: string;
          year: number;
        };
        Update: {
          created_at?: string;
          id?: string;
          kbf_uiaa_member?: Database['public']['Enums']['kbf_uiaa'];
          sportscard?: boolean;
          student?: Database['public']['Enums']['student'];
          user_id?: string;
          year?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'Memberships_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'Users';
            referencedColumns: ['id'];
          },
        ];
      };
      Payments: {
        Row: {
          amount: number | null;
          approved: boolean;
          created_at: string;
          id: string;
          membership_id: string;
        };
        ComputedFields: never;
        Insert: {
          amount?: number | null;
          approved: boolean;
          created_at?: string;
          id: string;
          membership_id: string;
        };
        Update: {
          amount?: number | null;
          approved?: boolean;
          created_at?: string;
          id?: string;
          membership_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'Payments_membership_id_fkey';
            columns: ['membership_id'];
            isOneToOne: false;
            referencedRelation: 'Memberships';
            referencedColumns: ['id'];
          },
        ];
      };
      RentalItems: {
        Row: {
          created_at: string;
          deposit_fee: number;
          id: string;
          item_type: Database['public']['Enums']['rental_item_type'];
          name: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          deposit_fee: number;
          id?: string;
          item_type: Database['public']['Enums']['rental_item_type'];
          name: string;
        };
        Update: {
          created_at?: string;
          deposit_fee?: number;
          id?: string;
          item_type?: Database['public']['Enums']['rental_item_type'];
          name?: string;
        };
        Relationships: [];
      };
      Rentals: {
        Row: {
          board_member_id: string;
          comments: string | null;
          contact_info: string | null;
          created_at: string;
          date_borrow: string;
          date_return: string;
          deposit: number;
          deposit_returned: boolean;
          id: string;
          member_id: string | null;
          payment_method: Database['public']['Enums']['payment_method'];
        };
        ComputedFields: never;
        Insert: {
          board_member_id?: string;
          comments?: string | null;
          contact_info?: string | null;
          created_at?: string;
          date_borrow: string;
          date_return: string;
          deposit: number;
          deposit_returned?: boolean;
          id?: string;
          member_id?: string | null;
          payment_method: Database['public']['Enums']['payment_method'];
        };
        Update: {
          board_member_id?: string;
          comments?: string | null;
          contact_info?: string | null;
          created_at?: string;
          date_borrow?: string;
          date_return?: string;
          deposit?: number;
          deposit_returned?: boolean;
          id?: string;
          member_id?: string | null;
          payment_method?: Database['public']['Enums']['payment_method'];
        };
        Relationships: [
          {
            foreignKeyName: 'Rentals_board_member_id_fkey';
            columns: ['board_member_id'];
            isOneToOne: false;
            referencedRelation: 'Users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'Rentals_member_id_fkey';
            columns: ['member_id'];
            isOneToOne: false;
            referencedRelation: 'Users';
            referencedColumns: ['id'];
          },
        ];
      };
      RentedItems: {
        Row: {
          created_at: string;
          lost_amount: number;
          rental_id: string;
          rental_item_id: string;
          rented_amount: number;
          returned_amount: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          lost_amount?: number;
          rental_id: string;
          rental_item_id: string;
          rented_amount: number;
          returned_amount?: number;
        };
        Update: {
          created_at?: string;
          lost_amount?: number;
          rental_id?: string;
          rental_item_id?: string;
          rented_amount?: number;
          returned_amount?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'RentedItems_rental_id_fkey';
            columns: ['rental_id'];
            isOneToOne: false;
            referencedRelation: 'Rentals';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'RentedItems_rental_item_id_fkey';
            columns: ['rental_item_id'];
            isOneToOne: false;
            referencedRelation: 'RentalItems';
            referencedColumns: ['id'];
          },
        ];
      };
      Topos: {
        Row: {
          authors: string[];
          condition: Database['public']['Enums']['topo_condition'] | null;
          countries: string[];
          details: string | null;
          id: string;
          languages: string[];
          place_in_library: string;
          tags: string[];
          title: string;
          types_of_climbing: string[];
          year_published: number | null;
        };
        ComputedFields: never;
        Insert: {
          authors: string[];
          condition?: Database['public']['Enums']['topo_condition'] | null;
          countries: string[];
          details?: string | null;
          id?: string;
          languages: string[];
          place_in_library: string;
          tags: string[];
          title: string;
          types_of_climbing: string[];
          year_published?: number | null;
        };
        Update: {
          authors?: string[];
          condition?: Database['public']['Enums']['topo_condition'] | null;
          countries?: string[];
          details?: string | null;
          id?: string;
          languages?: string[];
          place_in_library?: string;
          tags?: string[];
          title?: string;
          types_of_climbing?: string[];
          year_published?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'Topos_Inventory_id_fkey';
            columns: ['id'];
            isOneToOne: true;
            referencedRelation: 'Inventory';
            referencedColumns: ['id'];
          },
        ];
      };
      Users: {
        Row: {
          created_at: string;
          email: string;
          first_name: string;
          has_newsletter: boolean;
          has_whatsapp: boolean;
          id: string;
          last_name: string;
          phone_number: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          email: string;
          first_name: string;
          has_newsletter?: boolean;
          has_whatsapp?: boolean;
          id?: string;
          last_name: string;
          phone_number?: string | null;
        };
        Update: {
          created_at?: string;
          email?: string;
          first_name?: string;
          has_newsletter?: boolean;
          has_whatsapp?: boolean;
          id?: string;
          last_name?: string;
          phone_number?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      create_gear_item: {
        Args: {
          p_amount: number;
          p_details: string;
          p_lifespan_in_years: number;
          p_production_date: string;
          p_purchase_date: string;
          p_rental_item_id: string;
        };
        Returns: string;
      };
      create_rental: {
        Args: {
          p_board_member_id: string;
          p_comments: string;
          p_contact_info: string;
          p_date_borrow: string;
          p_date_return: string;
          p_deposit: number;
          p_items: Json;
          p_member_id: string;
          p_payment_method: Database['public']['Enums']['payment_method'];
        };
        Returns: string;
      };
      create_topo: {
        Args: {
          p_authors: string[];
          p_condition: Database['public']['Enums']['topo_condition'];
          p_countries: string[];
          p_details: string;
          p_languages: string[];
          p_place_in_library: string;
          p_rental_item_id: string;
          p_tags: string[];
          p_title: string;
          p_types_of_climbing: string[];
          p_year_published: number;
        };
        Returns: string;
      };
      create_topo_with_rental_item: {
        Args: {
          p_authors: string[];
          p_condition: Database['public']['Enums']['topo_condition'];
          p_countries: string[];
          p_details: string;
          p_languages: string[];
          p_place_in_library: string;
          p_rental_item_name: string;
          p_tags: string[];
          p_title: string;
          p_types_of_climbing: string[];
          p_year_published: number;
        };
        Returns: Json;
      };
      edit_rental: {
        Args: {
          p_comments: string;
          p_contact_info: string;
          p_date_borrow: string;
          p_date_return: string;
          p_deposit: number;
          p_items: Json;
          p_payment_method: Database['public']['Enums']['payment_method'];
          p_rental_id: string;
        };
        Returns: string;
      };
      mark_item_as_lost: {
        Args: {
          p_inventory_item_id: string;
          p_lost_amount: number;
          p_rental_id: string;
          p_rental_item_id: string;
        };
        Returns: undefined;
      };
      save_membership: {
        Args: {
          p_kbf_uiaa_member: Database['public']['Enums']['kbf_uiaa'];
          p_sportscard: boolean;
          p_student: Database['public']['Enums']['student'];
          p_year: number;
        };
        Returns: string;
      };
      update_rental: {
        Args: {
          p_comments: string;
          p_date_return: string;
          p_deposit_returned: boolean;
          p_items: Json;
          p_rental_id: string;
        };
        Returns: undefined;
      };
    };
    Enums: {
      item_type: 'topo' | 'gear';
      kbf_uiaa: 'not' | 'kbf_luak' | 'kbf_other' | 'uiaa';
      payment_method: 'cash' | 'transfer';
      rental_item_type: 'topo' | 'gear';
      student: 'student_kul' | 'phd_kul' | 'student_other' | 'not_student';
      topo_condition:
        'as_good_as_new' | 'good' | 'used' | 'damaged' | 'falling_appart';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  storage: {
    Tables: {
      buckets: {
        Row: {
          allowed_mime_types: string[] | null;
          avif_autodetection: boolean | null;
          created_at: string | null;
          file_size_limit: number | null;
          id: string;
          name: string;
          owner: string | null;
          owner_id: string | null;
          public: boolean | null;
          type: Database['storage']['Enums']['buckettype'];
          updated_at: string | null;
        };
        ComputedFields: never;
        Insert: {
          allowed_mime_types?: string[] | null;
          avif_autodetection?: boolean | null;
          created_at?: string | null;
          file_size_limit?: number | null;
          id: string;
          name: string;
          owner?: string | null;
          owner_id?: string | null;
          public?: boolean | null;
          type?: Database['storage']['Enums']['buckettype'];
          updated_at?: string | null;
        };
        Update: {
          allowed_mime_types?: string[] | null;
          avif_autodetection?: boolean | null;
          created_at?: string | null;
          file_size_limit?: number | null;
          id?: string;
          name?: string;
          owner?: string | null;
          owner_id?: string | null;
          public?: boolean | null;
          type?: Database['storage']['Enums']['buckettype'];
          updated_at?: string | null;
        };
        Relationships: [];
      };
      buckets_analytics: {
        Row: {
          created_at: string;
          deleted_at: string | null;
          format: string;
          id: string;
          name: string;
          type: Database['storage']['Enums']['buckettype'];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          deleted_at?: string | null;
          format?: string;
          id?: string;
          name: string;
          type?: Database['storage']['Enums']['buckettype'];
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          deleted_at?: string | null;
          format?: string;
          id?: string;
          name?: string;
          type?: Database['storage']['Enums']['buckettype'];
          updated_at?: string;
        };
        Relationships: [];
      };
      buckets_vectors: {
        Row: {
          created_at: string;
          id: string;
          type: Database['storage']['Enums']['buckettype'];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id: string;
          type?: Database['storage']['Enums']['buckettype'];
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          type?: Database['storage']['Enums']['buckettype'];
          updated_at?: string;
        };
        Relationships: [];
      };
      iceberg_namespaces: {
        Row: {
          bucket_name: string;
          catalog_id: string;
          created_at: string;
          id: string;
          metadata: NonNullable<Json>;
          name: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          bucket_name: string;
          catalog_id: string;
          created_at?: string;
          id?: string;
          metadata?: NonNullable<Json>;
          name: string;
          updated_at?: string;
        };
        Update: {
          bucket_name?: string;
          catalog_id?: string;
          created_at?: string;
          id?: string;
          metadata?: NonNullable<Json>;
          name?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'iceberg_namespaces_catalog_id_fkey';
            columns: ['catalog_id'];
            isOneToOne: false;
            referencedRelation: 'buckets_analytics';
            referencedColumns: ['id'];
          },
        ];
      };
      iceberg_tables: {
        Row: {
          bucket_name: string;
          catalog_id: string;
          created_at: string;
          id: string;
          location: string;
          name: string;
          namespace_id: string;
          remote_table_id: string | null;
          shard_id: string | null;
          shard_key: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          bucket_name: string;
          catalog_id: string;
          created_at?: string;
          id?: string;
          location: string;
          name: string;
          namespace_id: string;
          remote_table_id?: string | null;
          shard_id?: string | null;
          shard_key?: string | null;
          updated_at?: string;
        };
        Update: {
          bucket_name?: string;
          catalog_id?: string;
          created_at?: string;
          id?: string;
          location?: string;
          name?: string;
          namespace_id?: string;
          remote_table_id?: string | null;
          shard_id?: string | null;
          shard_key?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'iceberg_tables_catalog_id_fkey';
            columns: ['catalog_id'];
            isOneToOne: false;
            referencedRelation: 'buckets_analytics';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'iceberg_tables_namespace_id_fkey';
            columns: ['namespace_id'];
            isOneToOne: false;
            referencedRelation: 'iceberg_namespaces';
            referencedColumns: ['id'];
          },
        ];
      };
      migrations: {
        Row: {
          executed_at: string | null;
          hash: string;
          id: number;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          executed_at?: string | null;
          hash: string;
          id: number;
          name: string;
        };
        Update: {
          executed_at?: string | null;
          hash?: string;
          id?: number;
          name?: string;
        };
        Relationships: [];
      };
      objects: {
        Row: {
          bucket_id: string | null;
          created_at: string | null;
          id: string;
          last_accessed_at: string | null;
          metadata: Json | null;
          name: string | null;
          owner: string | null;
          owner_id: string | null;
          path_tokens: string[] | null;
          updated_at: string | null;
          user_metadata: Json | null;
          version: string | null;
        };
        ComputedFields: never;
        Insert: {
          bucket_id?: string | null;
          created_at?: string | null;
          id?: string;
          last_accessed_at?: string | null;
          metadata?: Json | null;
          name?: string | null;
          owner?: string | null;
          owner_id?: string | null;
          path_tokens?: never;
          updated_at?: string | null;
          user_metadata?: Json | null;
          version?: string | null;
        };
        Update: {
          bucket_id?: string | null;
          created_at?: string | null;
          id?: string;
          last_accessed_at?: string | null;
          metadata?: Json | null;
          name?: string | null;
          owner?: string | null;
          owner_id?: string | null;
          path_tokens?: never;
          updated_at?: string | null;
          user_metadata?: Json | null;
          version?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'objects_bucketId_fkey';
            columns: ['bucket_id'];
            isOneToOne: false;
            referencedRelation: 'buckets';
            referencedColumns: ['id'];
          },
        ];
      };
      s3_multipart_uploads: {
        Row: {
          bucket_id: string;
          created_at: string;
          id: string;
          in_progress_size: number;
          key: string;
          metadata: Json | null;
          owner_id: string | null;
          upload_signature: string;
          user_metadata: Json | null;
          version: string;
        };
        ComputedFields: never;
        Insert: {
          bucket_id: string;
          created_at?: string;
          id: string;
          in_progress_size?: number;
          key: string;
          metadata?: Json | null;
          owner_id?: string | null;
          upload_signature: string;
          user_metadata?: Json | null;
          version: string;
        };
        Update: {
          bucket_id?: string;
          created_at?: string;
          id?: string;
          in_progress_size?: number;
          key?: string;
          metadata?: Json | null;
          owner_id?: string | null;
          upload_signature?: string;
          user_metadata?: Json | null;
          version?: string;
        };
        Relationships: [
          {
            foreignKeyName: 's3_multipart_uploads_bucket_id_fkey';
            columns: ['bucket_id'];
            isOneToOne: false;
            referencedRelation: 'buckets';
            referencedColumns: ['id'];
          },
        ];
      };
      s3_multipart_uploads_parts: {
        Row: {
          bucket_id: string;
          created_at: string;
          etag: string;
          id: string;
          key: string;
          owner_id: string | null;
          part_number: number;
          size: number;
          upload_id: string;
          version: string;
        };
        ComputedFields: never;
        Insert: {
          bucket_id: string;
          created_at?: string;
          etag: string;
          id?: string;
          key: string;
          owner_id?: string | null;
          part_number: number;
          size?: number;
          upload_id: string;
          version: string;
        };
        Update: {
          bucket_id?: string;
          created_at?: string;
          etag?: string;
          id?: string;
          key?: string;
          owner_id?: string | null;
          part_number?: number;
          size?: number;
          upload_id?: string;
          version?: string;
        };
        Relationships: [
          {
            foreignKeyName: 's3_multipart_uploads_parts_bucket_id_fkey';
            columns: ['bucket_id'];
            isOneToOne: false;
            referencedRelation: 'buckets';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 's3_multipart_uploads_parts_upload_id_fkey';
            columns: ['upload_id'];
            isOneToOne: false;
            referencedRelation: 's3_multipart_uploads';
            referencedColumns: ['id'];
          },
        ];
      };
      vector_indexes: {
        Row: {
          bucket_id: string;
          created_at: string;
          data_type: string;
          dimension: number;
          distance_metric: string;
          id: string;
          metadata_configuration: Json | null;
          name: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          bucket_id: string;
          created_at?: string;
          data_type: string;
          dimension: number;
          distance_metric: string;
          id?: string;
          metadata_configuration?: Json | null;
          name: string;
          updated_at?: string;
        };
        Update: {
          bucket_id?: string;
          created_at?: string;
          data_type?: string;
          dimension?: number;
          distance_metric?: string;
          id?: string;
          metadata_configuration?: Json | null;
          name?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'vector_indexes_bucket_id_fkey';
            columns: ['bucket_id'];
            isOneToOne: false;
            referencedRelation: 'buckets_vectors';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      allow_any_operation: {
        Args: { expected_operations: string[] };
        Returns: boolean;
      };
      allow_only_operation: {
        Args: { expected_operation: string };
        Returns: boolean;
      };
      can_insert_object: {
        Args: { bucketid: string; metadata: Json; name: string; owner: string };
        Returns: undefined;
      };
      extension: { Args: { name: string }; Returns: string };
      filename: { Args: { name: string }; Returns: string };
      foldername: { Args: { name: string }; Returns: string[] };
      get_common_prefix: {
        Args: { p_delimiter: string; p_key: string; p_prefix: string };
        Returns: string;
      };
      get_size_by_bucket: {
        Args: Record<PropertyKey, never>;
        Returns: {
          bucket_id: string;
          size: number;
        }[];
      };
      list_multipart_uploads_with_delimiter: {
        Args: {
          bucket_id: string;
          delimiter_param: string;
          max_keys?: number;
          next_key_token?: string;
          next_upload_token?: string;
          prefix_param: string;
        };
        Returns: {
          created_at: string;
          id: string;
          key: string;
        }[];
      };
      list_objects_with_delimiter: {
        Args: {
          _bucket_id: string;
          delimiter_param: string;
          max_keys?: number;
          next_token?: string;
          prefix_param: string;
          sort_order?: string;
          start_after?: string;
        };
        Returns: {
          created_at: string;
          id: string;
          last_accessed_at: string;
          metadata: Json;
          name: string;
          updated_at: string;
        }[];
      };
      operation: { Args: Record<PropertyKey, never>; Returns: string };
      search: {
        Args: {
          bucketname: string;
          levels?: number;
          limits?: number;
          offsets?: number;
          prefix: string;
          search?: string;
          sortcolumn?: string;
          sortorder?: string;
        };
        Returns: {
          created_at: string;
          id: string;
          last_accessed_at: string;
          metadata: Json;
          name: string;
          updated_at: string;
        }[];
      };
      search_by_timestamp: {
        Args: {
          p_bucket_id: string;
          p_level: number;
          p_limit: number;
          p_prefix: string;
          p_sort_column: string;
          p_sort_column_after: string;
          p_sort_order: string;
          p_start_after: string;
        };
        Returns: {
          created_at: string;
          id: string;
          key: string;
          last_accessed_at: string;
          metadata: Json;
          name: string;
          updated_at: string;
        }[];
      };
      search_v2: {
        Args: {
          bucket_name: string;
          levels?: number;
          limits?: number;
          prefix: string;
          sort_column?: string;
          sort_column_after?: string;
          sort_order?: string;
          start_after?: string;
        };
        Returns: {
          created_at: string;
          id: string;
          key: string;
          last_accessed_at: string;
          metadata: Json;
          name: string;
          updated_at: string;
        }[];
      };
    };
    Enums: {
      buckettype: 'STANDARD' | 'ANALYTICS' | 'VECTOR';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  'public'
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] &
        DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] &
        DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      item_type: ['topo', 'gear'],
      kbf_uiaa: ['not', 'kbf_luak', 'kbf_other', 'uiaa'],
      payment_method: ['cash', 'transfer'],
      rental_item_type: ['topo', 'gear'],
      student: ['student_kul', 'phd_kul', 'student_other', 'not_student'],
      topo_condition: [
        'as_good_as_new',
        'good',
        'used',
        'damaged',
        'falling_appart',
      ],
    },
  },
  storage: {
    Enums: {
      buckettype: ['STANDARD', 'ANALYTICS', 'VECTOR'],
    },
  },
} as const;
