// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { buildModule } from '@nomicfoundation/hardhat-ignition/modules'

const boardOfDirectorsBeaconModule = buildModule('BoardOfDirectorsModule', (m) => {
  const beaconAdmin = m.getAccount(0)
  const boardOfDirectorsImplementation = m.contract('BoardOfDirectors')
  const beacon = m.contract('Beacon', [boardOfDirectorsImplementation], {
    from: beaconAdmin
  })

  return { beacon, boardOfDirectorsImplementation }
})

export default boardOfDirectorsBeaconModule
