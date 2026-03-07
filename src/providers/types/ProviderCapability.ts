export type ProviderCapabilityType =
  | 'contract-deploy'
  | 'contract-call'
  | 'state-query'
  | 'transaction-submit'
  | 'block-monitoring'
  | 'event-filtering'
  | 'proxy-detection'
  | 'gas-estimation'
  | 'arc-optimization';

export interface ProviderCapability {
  name: ProviderCapabilityType;
  enabled: boolean;
}
