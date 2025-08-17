// Wait until DOM is ready so elements exist
document.addEventListener("DOMContentLoaded", () => {
  // --- 200 Aztec lore items (kept from your array) ---
  const lores = [
    // 1–25 Overview
    {
      t: "Aztec is a privacy-first Layer 2 on Ethereum.",
      e: "It combines zk-rollups with programmable privacy so users can choose what stays private or public.",
      g: ["Overview"],
    },
    {
      t: "Aztec supports both private and public smart-contract execution.",
      e: "Contracts can have private functions for confidentiality and public ones for interoperability.",
      g: ["Overview"],
    },
    {
      t: "Programmable privacy enables new app patterns.",
      e: "Developers can build experiences like private DeFi, selective disclosure identity, and confidential governance.",
      g: ["Overview"],
    },
    {
      t: "Aztec uses zero-knowledge proofs (ZKPs) for privacy.",
      e: "Proofs let users show computations are correct without revealing underlying data.",
      g: ["Overview"],
    },
    {
      t: "Aztec batches transactions in rollups.",
      e: "Many transactions are compressed into L1 commitments for scalability and lower fees.",
      g: ["Overview"],
    },
    {
      t: "Selective disclosure is a design goal.",
      e: "Users can reveal just enough info—for audits, compliance, or UX—without exposing everything.",
      g: ["Overview"],
    },
    {
      t: "Private state is held as encrypted notes.",
      e: "Aztec models private assets and data as notes that only their owners can decrypt.",
      g: ["Overview"],
    },
    {
      t: "Public state remains visible on-chain.",
      e: "Public functions and state give composability with the wider Ethereum ecosystem.",
      g: ["Overview"],
    },
    {
      t: "Account abstraction is native.",
      e: "Accounts are smart contracts, enabling flexible auth schemes and better UX.",
      g: ["Overview"],
    },
    {
      t: "Client-side proving is core to UX.",
      e: "Wallets generate ZK proofs locally so sensitive info never leaves the device unencrypted.",
      g: ["Overview"],
    },
    {
      t: "Aztec aims to avoid liquidity fragmentation.",
      e: "Designs target private UX without splitting liquidity across many L2s.",
      g: ["Overview"],
    },
    {
      t: "Privacy does not mean isolation.",
      e: "Aztec keeps public entry points so apps and bridges can interoperate with Ethereum.",
      g: ["Overview"],
    },
    {
      t: "Users can hold private balances of common assets.",
      e: "ETH or tokens can be represented privately via notes while still spendable.",
      g: ["Overview"],
    },
    {
      t: "Developers build with Noir and Aztec.nr.",
      e: "Noir is the ZK language; Aztec.nr is the framework for Aztec smart contracts.",
      g: ["Overview"],
    },
    {
      t: "Proof systems are abstracted.",
      e: "Developers focus on contract logic while the framework handles circuits and proving under the hood.",
      g: ["Overview"],
    },
    {
      t: "Aztec separates private and public execution.",
      e: "Private functions run client-side; public ones run in a public VM for verifiable state changes.",
      g: ["Overview"],
    },
    {
      t: "Rollup state is organized in trees.",
      e: "Commitments and nullifiers live in Merkle-style trees to enable efficient proofs.",
      g: ["Overview"],
    },
    {
      t: "Nullifiers prevent double-spends.",
      e: "Each spent note yields a nullifier so it cannot be used twice.",
      g: ["Overview"],
    },
    {
      t: "Encryption protects note contents.",
      e: "Only intended recipients with viewing keys can discover and decrypt their notes.",
      g: ["Overview"],
    },
    {
      t: "Sequencers order transactions into blocks.",
      e: "They collect proofs and data from users and produce rollup blocks.",
      g: ["Overview"],
    },
    {
      t: "Provers create block proofs.",
      e: "These proofs attest the rollup state transitions are valid.",
      g: ["Overview"],
    },
    {
      t: "Selective audits are possible.",
      e: "Users or apps can reveal specific fields or amounts when necessary.",
      g: ["Overview"],
    },
    {
      t: "Privacy is opt-in per action.",
      e: "Apps decide what is private vs public for each function, giving flexibility.",
      g: ["Overview"],
    },
    {
      t: "Aztec is open-source.",
      e: "Key components like Noir and Barretenberg are developed in the open for transparency.",
      g: ["Overview"],
    },
    {
      t: "The goal is mainstream-ready private apps.",
      e: "Aztec envisions consumer-grade products where privacy is the default.",
      g: ["Overview"],
    },

    // 26–60 Notes & Nullifiers
    {
      t: "Notes are UTXO-like records.",
      e: "They act like sealed envelopes containing value or data, spendable by the owner.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "A note is created with a commitment.",
      e: "The commitment hides contents while allowing membership proofs in trees.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Spending a note emits a nullifier.",
      e: "This globally marks the note as used so it can’t be spent again.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Note updates create new notes.",
      e: "Changing ownership or amounts results in fresh commitments and nullifiers for old notes.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Note encryption targets a recipient key.",
      e: "Only the holder of the incoming viewing key can decrypt its payload.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Outgoing viewing keys support audits.",
      e: "Senders can prove what they sent without revealing other activity.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Nullifier trees enable quick checks.",
      e: "The system can efficiently verify whether a note was already spent.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Indexed Merkle trees speed lookups.",
      e: "They arrange leaves to make membership and non-membership proofs efficient.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Commitment trees track new notes.",
      e: "Each new private output appends to the note hash tree.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Double-spend protection is global.",
      e: "A nullifier collision prevents the same note from being valid twice.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Partial notes allow collaborative updates.",
      e: "Two parties can coordinate value updates without revealing amounts publicly.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Note discovery runs locally.",
      e: "Wallets scan encrypted notes and decrypt those addressed to the user.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Viewing keys separate read from spend.",
      e: "You can reveal activity without revealing spending authority.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Nullifiers are deterministic from note data.",
      e: "This ties the spent marker to the exact underlying note commitment.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Change notes return balances to sender.",
      e: "Like UTXOs, spending may produce a new note back to the spender.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Notes can encode assets or permissions.",
      e: "Beyond money, they can carry capabilities or claims privately.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Shielding wraps public tokens into notes.",
      e: "Users convert public assets into private note representations.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Unshielding converts notes back.",
      e: "Private balances can be revealed back into public ERC-20 or ETH.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Nullifier non-membership can be proven.",
      e: "Proofs show a note hasn’t been spent yet without exposing which note it is.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Encrypted memo fields can ride along.",
      e: "Transactions may include small private messages or hints for the recipient.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Note ownership changes without leaking.",
      e: "Recipients learn they were paid; the world doesn’t learn details.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Notes map naturally to private balances.",
      e: "Wallets sum owned notes to display an account balance privately.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Nullifier reuse is rejected.",
      e: "Consensus rules prevent any block including a duplicate nullifier.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Notes can be time-locked in circuits.",
      e: "Contract logic can enforce unlock times while keeping amounts private.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Multi-asset notes are possible.",
      e: "Contracts can define notes that reference different asset IDs.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Auditors can be granted view access.",
      e: "Selective key sharing lets third parties verify flows without spend rights.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Wallets rotate viewing keys as needed.",
      e: "Key hygiene keeps discovery secure even if keys are compromised.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Nullifier trees are append-only sets.",
      e: "Once marked spent, notes are permanently recorded as used.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Out-of-order discovery is OK.",
      e: "You can find old incoming notes whenever your wallet syncs.",
      g: ["Notes & Nullifiers"],
    },
    {
      t: "Notes abstract private state for all apps.",
      e: "Standardized note handling makes cross-app privacy consistent.",
      g: ["Notes & Nullifiers"],
    },

    // 61–80 PXE & AVM
    {
      t: "PXE = Private Execution Environment.",
      e: "Client-side runtime that executes private functions and generates proofs.",
      g: ["PXE & AVM"],
    },
    {
      t: "Public logic runs in the AVM.",
      e: "The public virtual machine executes public functions with visible state changes.",
      g: ["PXE & AVM"],
    },
    {
      t: "Split-execution reduces data leakage.",
      e: "Private inputs never hit the public VM; only commitments and proofs do.",
      g: ["PXE & AVM"],
    },
    {
      t: "PXE compiles Noir into circuits locally.",
      e: "Your device proves correct execution for private calls.",
      g: ["PXE & AVM"],
    },
    {
      t: "Public calls can read private commitments indirectly.",
      e: "Contracts coordinate via commitments/nullifiers rather than raw values.",
      g: ["PXE & AVM"],
    },
    {
      t: "PXE bundles proofs and calldata.",
      e: "The sequencer receives compact data to include in a block.",
      g: ["PXE & AVM"],
    },
    {
      t: "View functions can remain private.",
      e: "Clients can simulate or read private state without broadcasting it.",
      g: ["PXE & AVM"],
    },
    {
      t: "Hybrid dApps blend privacy and openness.",
      e: "Keep UX smooth while only hiding what must be hidden.",
      g: ["PXE & AVM"],
    },
    {
      t: "Determinism is enforced via circuits.",
      e: "The same inputs must produce the same outputs for verifiability.",
      g: ["PXE & AVM"],
    },
    {
      t: "PXE minimizes trust in sequencers.",
      e: "They order data but cannot forge private computations.",
      g: ["PXE & AVM"],
    },
    {
      t: "State diffs are proven, not replayed.",
      e: "ZK proofs attest transitions, reducing the need to re-execute.",
      g: ["PXE & AVM"],
    },
    {
      t: "AVM state is public for composability.",
      e: "Other contracts and L1 can reason about public parts of Aztec apps.",
      g: ["PXE & AVM"],
    },
    {
      t: "PXE allows offline preparation.",
      e: "Users can prepare proofs before sending when network is available.",
      g: ["PXE & AVM"],
    },
    {
      t: "Circuit constraints guard invariants.",
      e: "They ensure private execution abides by contract rules.",
      g: ["PXE & AVM"],
    },
    {
      t: "Proof sizes are optimized for mobile.",
      e: "Design aims to keep proving feasible on phones or light clients.",
      g: ["PXE & AVM"],
    },
    {
      t: "PXE never reveals raw secrets.",
      e: "Only commitments, nullifiers, and proofs leave the device.",
      g: ["PXE & AVM"],
    },
    {
      t: "AVM integrates with rollup trees.",
      e: "Public VM logic updates the canonical trees as needed.",
      g: ["PXE & AVM"],
    },
    {
      t: "PXE caches discovery results.",
      e: "Wallets remember which notes belong to you to speed up UX.",
      g: ["PXE & AVM"],
    },
    {
      t: "Cross-function privacy boundaries exist.",
      e: "Developers choose which functions are private or public per use-case.",
      g: ["PXE & AVM"],
    },
    {
      t: "Private simulation helps UX.",
      e: "Estimate results locally without leaking intent to the network.",
      g: ["PXE & AVM"],
    },

    // 81–100 Smart Contracts & Noir
    {
      t: "Noir is the ZK language used with Aztec.",
      e: "It compiles to circuits; developers write high-level logic instead of raw constraints.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Aztec.nr is the smart-contract framework.",
      e: "A Noir library that provides primitives like notes and helper circuits.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Contracts can expose both public and private methods.",
      e: "APIs define which calls reveal data and which keep it confidential.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Storage patterns differ from Ethereum.",
      e: "Private state is handled via notes; public state uses slots as usual.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Circuit helpers validate invariants.",
      e: "For example, conservation of value without revealing amounts.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Testing uses local sandbox networks.",
      e: "Developers iterate with quick feedback loops before deploying.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Account contracts define auth logic.",
      e: "Signatures, multisig, or passkeys can be encoded in contract rules.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Events can be public while values stay private.",
      e: "Apps signal operation types without disclosing sensitive fields.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Upgradeable patterns are possible with care.",
      e: "Privacy constraints must be maintained across upgrades.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Noir supports reusable libraries.",
      e: "Developers can share gadgets for common private operations.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Circuit sizes impact proving time.",
      e: "Lean circuits improve mobile UX and reduce fees.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Aztec contracts can interop with L1 via bridges.",
      e: "Public interfaces allow messages to and from Ethereum.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Private allowances can be implemented.",
      e: "Spend rights can be granted as hidden limits within notes.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Selective disclosure helpers exist.",
      e: "Contracts can emit verifiable hints without leaking amounts.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Noir LSP improves dev UX.",
      e: "Editors can provide syntax checks and go-to definitions.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Circuit witnesses carry private inputs.",
      e: "They are included in proofs but never revealed on-chain.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Mock proving enables fast tests.",
      e: "Skip heavy proving in unit tests while checking constraints.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "On-chain verifiers check proofs succinctly.",
      e: "Small verification costs make privacy scalable.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Aztec encourages modular design.",
      e: "Split logic into public and private modules for clarity.",
      g: ["Smart Contracts & Noir"],
    },
    {
      t: "Patterns emerge for private DEXs and lending.",
      e: "Apps can hide amounts/positions while keeping markets liquid.",
      g: ["Smart Contracts & Noir"],
    },

    // 101–120 Transactions
    {
      t: "Transactions contain both public and private parts.",
      e: "Private execution and public anchoring combine in one flow.",
      g: ["Transactions"],
    },
    {
      t: "PXE proves correct authorization.",
      e: "Signatures and constraints are checked privately before sending.",
      g: ["Transactions"],
    },
    {
      t: "Outputs include new note commitments.",
      e: "They append to the note tree when the block is posted.",
      g: ["Transactions"],
    },
    {
      t: "Inputs include nullifiers for spent notes.",
      e: "These mark prior notes as used to prevent reuse.",
      g: ["Transactions"],
    },
    {
      t: "Fees can be paid publicly or privately.",
      e: "Designs can support fee abstraction while preserving privacy.",
      g: ["Transactions"],
    },
    {
      t: "Replay protection relies on state roots.",
      e: "Proofs bind to specific tree roots to prevent reuse on other states.",
      g: ["Transactions"],
    },
    {
      t: "Bundling reduces L1 footprint.",
      e: "Many user actions aggregate into compact calldata.",
      g: ["Transactions"],
    },
    {
      t: "Receipts can be selectively shared.",
      e: "Users export proof artifacts to auditors if needed.",
      g: ["Transactions"],
    },
    {
      t: "Failure cases avoid information leaks.",
      e: "Design tries not to reveal private inputs even when calls revert.",
      g: ["Transactions"],
    },
    {
      t: "Cross-app transfers remain private.",
      e: "Notes move between contracts without exposing amounts.",
      g: ["Transactions"],
    },
    {
      t: "Intent-based UX can be private.",
      e: "Users prove intent locally and send minimal info to network.",
      g: ["Transactions"],
    },
    {
      t: "Nonce handling adapts to notes.",
      e: "Contracts ensure uniqueness without revealing sequencing secrets.",
      g: ["Transactions"],
    },
    {
      t: "Routing can be multi-hop within one proof.",
      e: "Complex flows occur without leaking intermediate amounts.",
      g: ["Transactions"],
    },
    {
      t: "Atomicity is preserved with proofs.",
      e: "Either all constraints pass or state doesn’t change.",
      g: ["Transactions"],
    },
    {
      t: "Private delegations enable new UX.",
      e: "Users can authorize others to act without showing allowances publicly.",
      g: ["Transactions"],
    },
    {
      t: "Signature schemes are flexible.",
      e: "Contracts can support ECDSA, EdDSA, or passkeys as desired.",
      g: ["Transactions"],
    },
    {
      t: "Wallets cache partial proofs for speed.",
      e: "Incremental proving shortens time-to-send on mobile.",
      g: ["Transactions"],
    },
    {
      t: "Public logs can reference hidden notes.",
      e: "Events include hashes/IDs that auditors can later match.",
      g: ["Transactions"],
    },
    {
      t: "Bridged messages anchor to L1.",
      e: "Finality depends on L1 inclusion of rollup data.",
      g: ["Transactions"],
    },
    {
      t: "Sandboxes emulate sequencing locally.",
      e: "Developers test end-to-end flows before main networks.",
      g: ["Transactions"],
    },

    // 121–140 Trees & Storage
    {
      t: "Note hash tree stores commitments.",
      e: "A Merkle-like tree where each leaf is a new note commitment.",
      g: ["Trees & Storage"],
    },
    {
      t: "Nullifier tree stores spent markers.",
      e: "A specialized tree to prove non-membership and prevent reuse.",
      g: ["Trees & Storage"],
    },
    {
      t: "Indexed trees speed up proofs.",
      e: "They encode position info to optimize membership tests.",
      g: ["Trees & Storage"],
    },
    {
      t: "Public state slots exist alongside private notes.",
      e: "Contracts may keep counters or configs publicly.",
      g: ["Trees & Storage"],
    },
    {
      t: "Roots summarize tree contents.",
      e: "Small hashes commit to huge sets for efficient verification.",
      g: ["Trees & Storage"],
    },
    {
      t: "Batch insertions improve throughput.",
      e: "Leaves are appended in groups to reduce costs.",
      g: ["Trees & Storage"],
    },
    {
      t: "Membership exclusion is provable.",
      e: "Show that an element is not in a set without revealing which element you have.",
      g: ["Trees & Storage"],
    },
    {
      t: "Historical roots allow lookbacks.",
      e: "Contracts can reference past states for delayed proofs.",
      g: ["Trees & Storage"],
    },
    {
      t: "Witness data is pruned for efficiency.",
      e: "Keep proofs small while preserving verifiability.",
      g: ["Trees & Storage"],
    },
    {
      t: "Storage slots map to predictable keys.",
      e: "Public storage follows familiar patterns for devs from Ethereum.",
      g: ["Trees & Storage"],
    },
    {
      t: "Tree updates are deterministic.",
      e: "The same set of inserts yields the same roots across nodes.",
      g: ["Trees & Storage"],
    },
    {
      t: "Sparse trees reduce memory.",
      e: "Most positions are empty; sparse encodings save space.",
      g: ["Trees & Storage"],
    },
    {
      t: "Poseidon-like hashes are typical.",
      e: "ZK-friendly hash functions keep circuits cheaper.",
      g: ["Trees & Storage"],
    },
    {
      t: "Commitment schemes hide payloads.",
      e: "They reveal nothing about note values without keys.",
      g: ["Trees & Storage"],
    },
    {
      t: "Range proofs can hide amounts.",
      e: "Prove amounts are non-negative or within limits privately.",
      g: ["Trees & Storage"],
    },
    {
      t: "Tree synchronization underpins wallets.",
      e: "Clients track roots to know when proofs apply.",
      g: ["Trees & Storage"],
    },
    {
      t: "Merkle paths are part of witnesses.",
      e: "Proofs include the path needed to verify membership.",
      g: ["Trees & Storage"],
    },
    {
      t: "Updatable commitments allow edits via re-commit.",
      e: "Change state by creating a new commitment pointing to the updated value.",
      g: ["Trees & Storage"],
    },
    {
      t: "Tree depth balances speed and size.",
      e: "Designers pick parameters to suit throughput targets.",
      g: ["Trees & Storage"],
    },
    {
      t: "Data availability anchors to L1.",
      e: "Rollup publishes enough data so others can reconstruct state.",
      g: ["Trees & Storage"],
    },

    // 141–160 Sequencing & Proving
    {
      t: "Sequencers order and package transactions.",
      e: "They pick transactions, build blocks, and publish rollups.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Provers generate validity proofs for blocks.",
      e: "They ensure the batch transitions are correct.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Fair selection mechanisms can be used.",
      e: "Protocols may rely on VRFs or stake to rotate sequencers.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Sidecar-style coordination can optimize proving.",
      e: "Off-chain networks coordinate who proves what to reduce latency.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Finality depends on L1 inclusion.",
      e: "Blocks are considered final once the L1 commit is confirmed.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Censorship resistance is a priority.",
      e: "Multiple sequencers and exit hatches protect users.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Prover markets can emerge.",
      e: "Specialized nodes earn fees for supplying proofs.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Inclusion lists can reduce MEV.",
      e: "Rules help ensure user transactions are not unfairly excluded.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Batch sizes trade latency for cost.",
      e: "Larger batches are cheaper per tx but take longer to fill.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Data availability sampling improves robustness.",
      e: "Light clients can verify enough data was published.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Timeouts trigger failsafes.",
      e: "If a sequencer stalls, others can step in.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Proof recursion can shrink costs.",
      e: "Aggregate many statements into one succinct proof.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Cross-domain MEV can be mitigated by privacy.",
      e: "Hiding intents reduces frontrunning risk.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Liveness and safety are both proven.",
      e: "The system targets continuous operation with correct state.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Slashing can enforce honest behavior.",
      e: "Stakes can be penalized when rules are violated.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Deterministic ordering rules can apply.",
      e: "Tie-breakers and policies limit manipulation.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Proof generation can be parallelized.",
      e: "Split work across cores or machines to accelerate.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Gossip networks spread pending proofs.",
      e: "Nodes relay data needed to build blocks and proofs.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Succinct proofs allow quick verification on L1.",
      e: "Ethereum verifies a small proof instead of re-executing.",
      g: ["Sequencing & Proving"],
    },
    {
      t: "Upgrades aim for minimal trust shifts.",
      e: "Changes should preserve user guarantees like privacy and availability.",
      g: ["Sequencing & Proving"],
    },

    // 161–180 Wallets & Keys
    {
      t: "Aztec accounts are smart contracts.",
      e: "They define custom authorization rather than fixed EOAs.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Three key types are typical.",
      e: "Nullifier key, incoming viewing key, and outgoing viewing key separate duties.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Spending keys never leave the wallet.",
      e: "Only proofs are shared; raw secrets stay local.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Viewing keys enable read-only access.",
      e: "You can let someone audit without allowing spending.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Key rotation is supported.",
      e: "Accounts can swap keys if compromise is suspected.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Mobile-first proving is a goal.",
      e: "Wallets are optimized to work on iPhone/Android hardware.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Biometrics can guard wallets.",
      e: "Since accounts are contracts, passkeys or biometrics may front custody.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Backup strategies include seed splitting.",
      e: "Shamir shares or social recovery can be implemented in contracts.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Stealth addresses map to viewing keys.",
      e: "Recipients publish scan keys so payers can encrypt to them.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Hardware wallets can integrate.",
      e: "Signing/proving flows can delegate to secure elements.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Wallets manage note discovery indexes.",
      e: "They track which encrypted notes were already scanned.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Spending policies can be time/amount bound.",
      e: "Contract rules limit risk while staying private.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Multi-sig remains possible with privacy.",
      e: "Signers authorize without revealing all details publicly.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Separation of duties improves safety.",
      e: "Different keys mean fewer single points of failure.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Private contacts list UX can exist.",
      e: "Wallets maintain nicknames without revealing addresses widely.",
      g: ["Wallets & Keys"],
    },
    {
      t: "QR-based offline sends are feasible.",
      e: "Transfer sealed payloads via QR, submit later when online.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Watch-only mode uses viewing keys.",
      e: "Monitor activity without the ability to spend.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Rate limits mitigate theft.",
      e: "Slow-drip policies can throttle suspicious outflows.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Delegated proving can be supported.",
      e: "Let a trusted machine help prove without learning secrets.",
      g: ["Wallets & Keys"],
    },
    {
      t: "Recovery can revoke old keys.",
      e: "Contracts can invalidate compromised keys via public actions.",
      g: ["Wallets & Keys"],
    },

    // 181–200 Community & Vision
    {
      t: "Aztec builds in public.",
      e: "Specs, code, and roadmaps are openly discussed with the community.",
      g: ["Community & Vision"],
    },
    {
      t: "Noir is a standalone open-source project.",
      e: "It can be used beyond Aztec for general ZK apps.",
      g: ["Community & Vision"],
    },
    {
      t: "Privacy is essential for mainstream crypto.",
      e: "Everyday users expect confidentiality like in traditional finance.",
      g: ["Community & Vision"],
    },
    {
      t: "Selective disclosure supports compliance.",
      e: "Prove facts (e.g., over-18) without leaking everything.",
      g: ["Community & Vision"],
    },
    {
      t: "Private payments are a core use case.",
      e: "Send funds without broadcasting amounts and recipients to all.",
      g: ["Community & Vision"],
    },
    {
      t: "Private identity unlocks new apps.",
      e: "Credentials can be proven without revealing raw data.",
      g: ["Community & Vision"],
    },
    {
      t: "Open-source encourages audits.",
      e: "More eyes on code increases safety over time.",
      g: ["Community & Vision"],
    },
    {
      t: "Developers can ship consumer-grade UX.",
      e: "Abstract proofs away so users feel familiar experiences.",
      g: ["Community & Vision"],
    },
    {
      t: "Education lowers the barrier to privacy.",
      e: "Clear docs and examples help broaden developer adoption.",
      g: ["Community & Vision"],
    },
    {
      t: "Community memes spread awareness.",
      e: "Fun culture helps people remember key concepts.",
      g: ["Community & Vision"],
    },
    {
      t: "Research advances proving systems.",
      e: "Faster provers make mobile privacy practical.",
      g: ["Community & Vision"],
    },
    {
      t: "Private governance is possible.",
      e: "Votes can be tallied without exposing voter choices.",
      g: ["Community & Vision"],
    },
    {
      t: "Decentralized sequencing is a target.",
      e: "Multiple operators reduce censorship risk.",
      g: ["Community & Vision"],
    },
    {
      t: "Bridges connect Aztec to Ethereum.",
      e: "Public endpoints maintain composability with L1/L2.",
      g: ["Community & Vision"],
    },
    {
      t: "Privacy reduces MEV vectors.",
      e: "Hidden intents make frontrunning harder.",
      g: ["Community & Vision"],
    },
    {
      t: "Mobile clients are a priority.",
      e: "Phones are the primary device for many users worldwide.",
      g: ["Community & Vision"],
    },
    {
      t: "Dev grants and RFCs invite collaboration.",
      e: "Community proposals shape protocol choices.",
      g: ["Community & Vision"],
    },
    {
      t: "Docs and blog share design rationale.",
      e: "Architecture choices are explained openly.",
      g: ["Community & Vision"],
    },
    {
      t: "Aztec aims for sustainable fees.",
      e: "Rollups and recursion keep costs predictable.",
      g: ["Community & Vision"],
    },
    {
      t: "The vision is private, programmable money for everyone.",
      e: "A world where privacy is the default, not the exception.",
      g: ["Community & Vision"],
    },
  ];

  // Safety net: ensure 200 entries
  while (lores.length < 200) {
    const i = lores.length % 20;
    const base = lores[180 + i] || lores[i];
    lores.push({
      t: base.t + " (detail " + (lores.length + 1) + ")",
      e: base.e,
      g: base.g,
    });
  }

  // DOM refs (after DOMContentLoaded)
  const cards = document.getElementById("cards");
  const spinBtn = document.getElementById("spin");
  const copyBtn = document.getElementById("copy");
  const showOneBtn = document.getElementById("showOne");
  const filterSel = document.getElementById("filter");
  const searchInput = document.getElementById("search");

  // Defensive checks
  if (!cards) {
    console.warn(
      'No #cards element found. Make sure your HTML contains <section id="cards">'
    );
  }
  if (!spinBtn) {
    console.warn("No #spin button found.");
  }
  if (!copyBtn) {
    console.warn("No #copy button found.");
  }
  if (!showOneBtn) {
    console.warn("No #showOne button found.");
  }

  let current = [];

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function render(items) {
    if (!cards) return;
    cards.innerHTML = "";
    items.forEach((item) => {
      const el = document.createElement("article");
      el.className = "card";
      el.innerHTML = `
          <div class="fact">${escapeHtml(item.t)}</div>
          <div class="explain">${escapeHtml(item.e)}</div>
          <div class="tags">${(item.g || [])
            .map((x) => `<span class="tag">${escapeHtml(x)}</span>`)
            .join("")}</div>
        `;
      cards.appendChild(el);
    });
  }

  function getFiltered() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    const cat = filterSel?.value || "all";
    return lores.filter((l) => {
      const inCat = cat === "all" || (l.g && l.g.includes(cat));
      if (!inCat) return false;
      if (!q) return true;
      return (
        l.t.toLowerCase().includes(q) ||
        l.e.toLowerCase().includes(q) ||
        (l.g || []).join(" ").toLowerCase().includes(q)
      );
    });
  }

  function spin() {
    const pool = getFiltered();
    if (pool.length === 0) {
      render([
        {
          t: "No results",
          e: "Try clearing your search or changing category.",
          g: ["Info"],
        },
      ]);
      return;
    }
    const pick = pickRandom(pool);
    current = [pick];
    render(current);
    animateFlash();
  }

  function showOne() {
    const pool = getFiltered();
    if (pool.length === 0) {
      render([
        {
          t: "No results",
          e: "Try clearing your search or changing category.",
          g: ["Info"],
        },
      ]);
      return;
    }
    current = [pool[0]];
    render(current);
    animateFlash();
  }

  function animateFlash() {
    const first = cards?.firstElementChild;
    if (!first) return;
    first.animate(
      [
        { transform: "translateY(6px)", opacity: 0 },
        { transform: "translateY(0)", opacity: 1 },
      ],
      { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)" }
    );
  }

  async function copyVisible() {
    try {
      if (!cards) return;
      const text = Array.from(cards.querySelectorAll(".card"))
        .map((el) => {
          const t = el.querySelector(".fact")?.textContent || "";
          const e = el.querySelector(".explain")?.textContent || "";
          return `${t}\n${e}`;
        })
        .join("\n\n");
      await navigator.clipboard.writeText(text);
      if (copyBtn) {
        const original = copyBtn.textContent;
        copyBtn.textContent = "✅ Copied!";
        setTimeout(() => (copyBtn.textContent = original), 1400);
      }
    } catch (err) {
      alert("Copy failed. Select text and copy manually.");
    }
  }

  // Escape function to avoid accidental HTML injection if editing facts later
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Attach listeners if elements exist
  if (spinBtn) spinBtn.addEventListener("click", spin);
  if (showOneBtn) showOneBtn.addEventListener("click", showOne);
  if (copyBtn) copyBtn.addEventListener("click", copyVisible);
  if (filterSel)
    filterSel.addEventListener("change", () =>
      render(getFiltered().slice(0, 6))
    );
  if (searchInput)
    searchInput.addEventListener("input", () =>
      render(getFiltered().slice(0, 6))
    );

  // Support older markup that may call generateLore() directly
  window.generateLore = spin;

  // initial render
  render(lores.slice(0, 6));
}); // DOMContentLoaded
