export enum VendorStatus {
  Draft = 'draft',
  Active = 'active',
  UnderReview = 'under_review',
  Exited = 'exited',
}

export enum MaterialityTier {
  MaterialCritical = 'material_critical',
  MaterialHigh = 'material_high',
  MaterialMedium = 'material_medium',
  NonMaterial = 'non_material',
  Unassessed = 'unassessed',
}

export enum UserRole {
  SysAdmin = 'sys_admin',
  CRO = 'cro',
  ComplianceOfficer = 'compliance_officer',
  ITRiskManager = 'it_risk_manager',
  LegalCounsel = 'legal_counsel',
  InternalAuditor = 'internal_auditor',
  VendorContact = 'vendor_contact',
}

export enum VendorType {
  ITOutsourcing = 'it_outsourcing',
  BPO = 'bpo',
  SaaS = 'saas',
  FinancialServices = 'financial_services',
  ProfessionalServices = 'professional_services',
  PhysicalServices = 'physical_services',
  Other = 'other',
}

export enum CompanyType {
  PvtLtd = 'pvt_ltd',
  LLP = 'llp',
  Partnership = 'partnership',
  SoleProprietor = 'sole_proprietor',
  ForeignEntity = 'foreign_entity',
  Other = 'other',
}
