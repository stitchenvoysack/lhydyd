> 🚀 **free trading signals — daily picks** — [start here](https://194-242-56-10.sslip.io/m/gh)

# CNC Portal

CNC Portal helps open-source projects recognize contributors' micro-contributions and coordinate governance effectively.

## Start here

- **Human contributors:** Read [CONTRIBUTION.md](./CONTRIBUTION.md) for the shared workflow and validation requirements, then choose the relevant
  [development guide](./docs/development-guide/README.md).
- **Project documentation:** Visit the [documentation hub](./docs/README.md) to find the owners for product, architecture, contract, and platform topics.
- **AI agents:** Begin with [AGENTS.md](./AGENTS.md) alongside the shared contribution contract.
- **Local environment:** Use the component `.env.example` files and the development Compose configuration. Each component's `package.json` defines the exact runtime requirements and commands; there is no root npm workspace.

## AI agent skills

Install the complete W3 Frame collection for your user and select your agents:

```sh
npx skills add W3-Frame/agent-skills --skill '*' --global
```

Start a new agent session if needed. For project-specific rules, see [AGENTS.md](./AGENTS.md) and the [CNC GitHub workflow](./docs/development-guide/github-workflow.md).

## Components

| Component                    | Purpose                                      | Setup and executable source                                                                                                               |
| ---------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| [`app/`](./app/)             | Vue client application                       | [`package.json`](./app/package.json), [environment example](./app/.env.example), and [E2E guide](./app/test/README.md)                    |
| [`backend/`](./backend/)     | Express API and Prisma data layer            | [`package.json`](./backend/package.json) and [environment example](./backend/.env.example)                                                |
| [`dashboard/`](./dashboard/) | Nuxt backoffice dashboard                    | [`package.json`](./dashboard/package.json) and [environment example](./dashboard/.env.example)                                            |
| [`contract/`](./contract/)   | Solidity contracts, deployment, and upgrades | [`package.json`](./contract/package.json), [contract guide](./contract/README.md), and [upgrade strategy](./contract/UPGRADE_STRATEGY.md) |

Use each component's scripts and configuration as the executable setup contract. Do not copy dependency versions, command lists, or environment-variable values into this overview.

## Documentation and contributions

- [Contribution requirements](./CONTRIBUTION.md)
- [Documentation hub](./docs/README.md)
- [Documentation maintenance policy](./docs/platform/documentation-maintenance.md)
- [Current roadmap](./docs/ROADMAP.md)

---

### 📡 Follow

free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
