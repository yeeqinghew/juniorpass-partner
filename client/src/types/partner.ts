export type PartnerProfile = {
  partner_id?: string | number;
  partner_name?: string;
  email?: string;
  requires_password_change?: boolean;
  uen?: string | null;
  uen_verification_status?: "MATCHED" | "INACTIVE" | "NOT_FOUND" | null;
  uen_official_name?: string | null;
  uen_entity_type?: string | null;
  uen_registry_status?: string | null;
  uen_verified_at?: string | null;
  [key: string]: unknown;
};
