<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shinkansen — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shinkansen-v1`
- **Display Name**: Shinkansen Rolling Stock Operations
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shinkansenRollingStockOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shinkansenRollingStockOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RollingStock` (PK: `entityId`) — A Shinkansen trainset (e.g., N700S series) registered in the national fleet registry.
- `TrackSegment` (PK: `entityId`) — A named segment of Shinkansen track between two stations or junctions.
- `MaintenanceRecord` (PK: `entityId`) — A logged maintenance event performed on a rolling stock unit.
- `OperatorAssignment` (PK: `entityId`) — An assignment linking a crew member to a specific rolling stock or service.
- `ServiceSchedule` (PK: `entityId`) — A scheduled Shinkansen service run on a given date and route.
- `StationFacility` (PK: `entityId`) — A physical station or facility along the Shinkansen network.
