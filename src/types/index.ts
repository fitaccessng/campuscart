export type Product = {
  id: string;
  vendor_id: string;
  title: string;
  description?: string;
  price: number;
  images: string[];
  stock: number;
  status: string;
  created_at?: string;
};

export type Vendor = {
  id: string;
  owner_id: string;
  store_name: string;
  slug?: string | null;
  description?: string;
  whatsapp_number?: string;
  category?: string | null;
  location?: string | null;
  template_id?: string | null;
  theme_id?: string | null;
  logo_url?: string | null;
  banner_url?: string | null;
  brand_color?: string | null;
  is_suspended?: boolean;
  suspended_reason?: string | null;
  suspended_at?: string | null;
  onboarding_data?: Record<string, unknown> | null;
  avatar_url?: string;
  created_at?: string;
  updated_at?: string;
};

export type User = {
  id: string;
  email?: string | null;
  phone?: string | null;
  role: string;
  is_suspended?: boolean;
  suspended_reason?: string | null;
  suspended_at?: string | null;
  full_name: string;
  created_at?: string;
  updated_at?: string;
};

export type AdminUser = User & {
  vendor?: Vendor | null;
};

export type AdminVendor = Vendor & {
  owner?: User | null;
};

export type AdminAuditLog = {
  id: string;
  actor_id: string;
  actor_name: string;
  action: string;
  target_type: string;
  target_id: string;
  target_name?: string | null;
  details?: Record<string, unknown> | null;
  created_at: string;
};

export type WhatsAppSession = {
  vendor_id: string;
  session_key: string;
  qr_code?: string | null;
  is_connected: boolean;
};

export type Order = {
  id: string;
  customer_id: string;
  vendor_id: string;
  status: string;
  total_amount: number;
  customer_note?: string;
  created_at?: string;
  items: Array<{
    id: string;
    product_id: string;
    quantity: number;
    unit_price: number;
  }>;
};

export type Notification = {
  id: string;
  vendor_id?: string | null;
  user_id?: string | null;
  title: string;
  message: string;
  type: string;
  action_url?: string | null;
  is_read: boolean;
  created_at: string;
};
