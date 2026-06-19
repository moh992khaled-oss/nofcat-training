// Database TypeScript types for the application

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          role: 'admin' | 'editor' | 'moderator' | 'user';
          avatar_url: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['users']['Insert']>;
      };
      pages: {
        Row: {
          id: string;
          title_ar: string;
          title_en: string;
          slug: string;
          content_ar: string;
          content_en: string;
          status: 'draft' | 'published' | 'scheduled';
          meta_description: string | null;
          featured_image: string | null;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['pages']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['pages']['Insert']>;
      };
      news: {
        Row: {
          id: string;
          title_ar: string;
          title_en: string;
          excerpt_ar: string;
          excerpt_en: string;
          content_ar: string;
          content_en: string;
          category: string;
          featured_image: string;
          status: 'draft' | 'published' | 'scheduled';
          published_at: string | null;
          author_id: string | null;
          views: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['news']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['news']['Insert']>;
      };
      programs: {
        Row: {
          id: string;
          title_ar: string;
          title_en: string;
          description_ar: string;
          description_en: string;
          category: 'technical' | 'admin' | 'tech';
          hours: number;
          level: string;
          icon: string;
          brochure_url: string | null;
          google_form_link: string | null;
          trainer_id: string | null;
          featured_image: string | null;
          status: 'active' | 'inactive';
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['programs']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['programs']['Insert']>;
      };
      trainers: {
        Row: {
          id: string;
          name_ar: string;
          name_en: string;
          title_ar: string;
          title_en: string;
          bio_ar: string;
          bio_en: string;
          avatar_url: string | null;
          email: string | null;
          phone: string | null;
          experience_years: number;
          rating: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['trainers']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['trainers']['Insert']>;
      };
      trainees: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          phone: string;
          program_id: string | null;
          status: 'active' | 'completed' | 'pending' | 'suspended';
          enrollment_date: string;
          completion_date: string | null;
          certificate_id: string | null;
          attendance_rate: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['trainees']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['trainees']['Insert']>;
      };
      certificates: {
        Row: {
          id: string;
          certificate_code: string;
          trainee_id: string;
          program_id: string;
          issue_date: string;
          qr_code: string;
          verification_count: number;
          status: 'active' | 'revoked';
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['certificates']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['certificates']['Insert']>;
      };
      messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string | null;
          subject: string;
          message: string;
          status: 'new' | 'read' | 'replied' | 'archived';
          reply: string | null;
          replied_at: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['messages']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['messages']['Insert']>;
      };
      partners: {
        Row: {
          id: string;
          name: string;
          name_en: string;
          logo_url: string;
          website_url: string | null;
          order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['partners']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['partners']['Insert']>;
      };
      stats: {
        Row: {
          id: string;
          icon: string;
          number: string;
          label_ar: string;
          label_en: string;
          order: number;
          is_active: boolean;
        };
        Insert: Omit<Database['public']['Tables']['stats']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['stats']['Insert']>;
      };
      media: {
        Row: {
          id: string;
          filename: string;
          file_url: string;
          file_type: string;
          file_size: number;
          uploaded_by: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['media']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['media']['Insert']>;
      };
      site_settings: {
        Row: {
          id: string;
          key: string;
          value: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['site_settings']['Row'], 'id' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['site_settings']['Insert']>;
      };
      activity_log: {
        Row: {
          id: string;
          user_id: string;
          action: string;
          entity_type: string;
          entity_id: string | null;
          details: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['activity_log']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['activity_log']['Insert']>;
      };
    };
  };
}