// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export const isUserPartOfTheTeam = (
  members: { address: string; name?: string | null }[],
  callerAddress: string
) => {
  return members.some((member) => member.address === callerAddress);
};
