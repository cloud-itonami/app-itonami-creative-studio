<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-creative-studio — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-creative-studio-v1`
- **Display Name**: Kami Creative Studio Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamiCreativeStudioToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamiCreativeStudioToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MediaProject` (PK: `entityId`) — A kami.media-project/v1 EDN document that binds the canonical kami-eizo-timeline video EDL to the kami-ongaku-project DAW session without copying either model.
- `EizoTimeline` (PK: `entityId`) — The canonical kami-eizo-timeline video EDL preserving integer frames on the video side.
- `OngakuProject` (PK: `entityId`) — The canonical kami-ongaku-project DAW session preserving integer ticks on the music side.
- `AssetRegistryEntry` (PK: `entityId`) — A single media asset resolved through :media/assets, referenced by the media project and timeline.
- `RenderPlan` (PK: `entityId`) — A pure ffmpeg command vector produced by generateRenderPlan, remaining deterministic and side-effect-free.
- `PlayheadPosition` (PK: `entityId`) — A derived transport position computed by computePlayheadPosition, providing frame, SMPTE, seconds, and music tick alignment.
