export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      about_highlights: {
        Row: {
          created_at: string
          id: string
          label: string
          sort_order: number
          updated_at: string
          visible: boolean
        }
        Insert: {
          created_at?: string
          id?: string
          label: string
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      certifications: {
        Row: {
          created_at: string
          id: string
          issuer: string
          sort_order: number
          status: string | null
          title: string
          updated_at: string
          visible: boolean
          year_range: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          issuer: string
          sort_order?: number
          status?: string | null
          title: string
          updated_at?: string
          visible?: boolean
          year_range?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          issuer?: string
          sort_order?: number
          status?: string | null
          title?: string
          updated_at?: string
          visible?: boolean
          year_range?: string | null
        }
        Relationships: []
      }
      education: {
        Row: {
          created_at: string
          description: string | null
          id: string
          institution: string
          period: string | null
          qualification: string
          sort_order: number
          updated_at: string
          visible: boolean
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          institution: string
          period?: string | null
          qualification: string
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          institution?: string
          period?: string | null
          qualification?: string
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      experiences: {
        Row: {
          company: string
          created_at: string
          description: string | null
          id: string
          period: string | null
          role: string
          sort_order: number
          updated_at: string
          visible: boolean
        }
        Insert: {
          company: string
          created_at?: string
          description?: string | null
          id?: string
          period?: string | null
          role: string
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Update: {
          company?: string
          created_at?: string
          description?: string | null
          id?: string
          period?: string | null
          role?: string
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          company: string | null
          created_at: string
          email: string
          id: string
          message: string
          name: string | null
          notes: string | null
          source: string | null
          status: Database["public"]["Enums"]["inquiry_status"]
          updated_at: string
        }
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          id?: string
          message: string
          name?: string | null
          notes?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["inquiry_status"]
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string | null
          notes?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["inquiry_status"]
          updated_at?: string
        }
        Relationships: []
      }
      packages: {
        Row: {
          best_for: string | null
          cadence: string | null
          created_at: string
          duration: string | null
          features: string[] | null
          highlight: boolean
          id: string
          name: string
          price: string | null
          slug: string
          sort_order: number
          tagline: string | null
          updated_at: string
          visible: boolean
        }
        Insert: {
          best_for?: string | null
          cadence?: string | null
          created_at?: string
          duration?: string | null
          features?: string[] | null
          highlight?: boolean
          id?: string
          name: string
          price?: string | null
          slug: string
          sort_order?: number
          tagline?: string | null
          updated_at?: string
          visible?: boolean
        }
        Update: {
          best_for?: string | null
          cadence?: string | null
          created_at?: string
          duration?: string | null
          features?: string[] | null
          highlight?: boolean
          id?: string
          name?: string
          price?: string | null
          slug?: string
          sort_order?: number
          tagline?: string | null
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      process_steps: {
        Row: {
          body: string | null
          created_at: string
          id: string
          sort_order: number
          step_number: string
          title: string
          updated_at: string
          visible: boolean
          week: string | null
        }
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          sort_order?: number
          step_number: string
          title: string
          updated_at?: string
          visible?: boolean
          week?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          sort_order?: number
          step_number?: string
          title?: string
          updated_at?: string
          visible?: boolean
          week?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          approach: string[] | null
          challenge: string | null
          client: string
          cover_image: string | null
          created_at: string
          duration: string | null
          id: string
          industry: string | null
          metric: string | null
          metrics: Json | null
          next_slug: string | null
          outcome: string | null
          published: boolean
          quote_author: string | null
          quote_role: string | null
          quote_text: string | null
          services: string[] | null
          slug: string
          sort_order: number
          stack: string[] | null
          summary: string | null
          tagline: string | null
          team: string | null
          title: string
          updated_at: string
          year: string | null
        }
        Insert: {
          approach?: string[] | null
          challenge?: string | null
          client: string
          cover_image?: string | null
          created_at?: string
          duration?: string | null
          id?: string
          industry?: string | null
          metric?: string | null
          metrics?: Json | null
          next_slug?: string | null
          outcome?: string | null
          published?: boolean
          quote_author?: string | null
          quote_role?: string | null
          quote_text?: string | null
          services?: string[] | null
          slug: string
          sort_order?: number
          stack?: string[] | null
          summary?: string | null
          tagline?: string | null
          team?: string | null
          title: string
          updated_at?: string
          year?: string | null
        }
        Update: {
          approach?: string[] | null
          challenge?: string | null
          client?: string
          cover_image?: string | null
          created_at?: string
          duration?: string | null
          id?: string
          industry?: string | null
          metric?: string | null
          metrics?: Json | null
          next_slug?: string | null
          outcome?: string | null
          published?: boolean
          quote_author?: string | null
          quote_role?: string | null
          quote_text?: string | null
          services?: string[] | null
          slug?: string
          sort_order?: number
          stack?: string[] | null
          summary?: string | null
          tagline?: string | null
          team?: string | null
          title?: string
          updated_at?: string
          year?: string | null
        }
        Relationships: []
      }
      service_areas: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          outcomes: string[] | null
          sort_order: number
          updated_at: string
          visible: boolean
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          outcomes?: string[] | null
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          outcomes?: string[] | null
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      site_visits: {
        Row: {
          created_at: string
          id: string
          path: string
          referrer: string | null
          session_id: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          path: string
          referrer?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          path?: string
          referrer?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      skills: {
        Row: {
          created_at: string
          icon_url: string | null
          id: string
          name: string
          percent: number
          sort_order: number
          updated_at: string
          visible: boolean
        }
        Insert: {
          created_at?: string
          icon_url?: string | null
          id?: string
          name: string
          percent?: number
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Update: {
          created_at?: string
          icon_url?: string | null
          id?: string
          name?: string
          percent?: number
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      team_members: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          github_url: string | null
          id: string
          linkedin_url: string | null
          name: string
          role: string | null
          sort_order: number
          updated_at: string
          visible: boolean
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          github_url?: string | null
          id?: string
          linkedin_url?: string | null
          name: string
          role?: string | null
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          github_url?: string | null
          id?: string
          linkedin_url?: string | null
          name?: string
          role?: string | null
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          author: string
          avatar_url: string | null
          company: string | null
          created_at: string
          featured: boolean
          id: string
          quote: string
          role: string | null
          sort_order: number
          updated_at: string
          visible: boolean
        }
        Insert: {
          author: string
          avatar_url?: string | null
          company?: string | null
          created_at?: string
          featured?: boolean
          id?: string
          quote: string
          role?: string | null
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Update: {
          author?: string
          avatar_url?: string | null
          company?: string | null
          created_at?: string
          featured?: boolean
          id?: string
          quote?: string
          role?: string | null
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      trusted_brands: {
        Row: {
          created_at: string
          id: string
          logo_url: string | null
          name: string
          sort_order: number
          updated_at: string
          visible: boolean
          website_url: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          logo_url?: string | null
          name: string
          sort_order?: number
          updated_at?: string
          visible?: boolean
          website_url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          logo_url?: string | null
          name?: string
          sort_order?: number
          updated_at?: string
          visible?: boolean
          website_url?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: never; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "editor"
      inquiry_status: "new" | "contacted" | "archived"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "editor"],
      inquiry_status: ["new", "contacted", "archived"],
    },
  },
} as const
