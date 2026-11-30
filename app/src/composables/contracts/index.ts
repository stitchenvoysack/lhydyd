// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// Contract-specific writes composables
export {
  deployOfficer,
  useDeployOfficer,
  useInvalidateOfficerQueries,
  formatDeployError,
  type DeployOfficerArgs,
  type OfficerDeploymentMetadata,
  type OfficerDeploymentResult
} from './useOfficerDeployment'
export { useOfficerRedeploy } from './useOfficerRedeploy'
