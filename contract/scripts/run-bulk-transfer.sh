#!/bin/bash
# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh

# Bulk ETH Transfer Script Runner (localhost only)

echo "🚀 Bulk ETH Transfer — localhost"
echo "================================"

npx hardhat run ./scripts/bulkSendEth.ts --network localhost
