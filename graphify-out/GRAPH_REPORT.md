# Graph Report - belajar-pas  (2026-12-22)

## Corpus Check
- Corpus is ~27,235 words - fits in a single context window. You may not need a graph.

## Summary
- 288 nodes · 489 edges · 17 communities (12 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Landing Page & Animated UI
- Quiz Illustrations & Scoring Tests
- Interactive Quiz & Result Pages
- Product, Design & Agent Docs
- ESLint & Package Metadata
- shadcn/ui Registry Config
- Next.js App Layout & Config
- TypeScript Compiler Config
- Runtime Dependencies
- Identity Form & Zod Validation
- Dev & Linting Dependencies
- Package Automation Scripts
- Starter Asset: File SVG
- Starter Asset: Globe SVG
- Starter Asset: Next.js SVG
- Starter Asset: Vercel SVG
- Starter Asset: Window SVG

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 17 edges
2. `QuizClient()` - 15 edges
3. `DESIGN.md — Color-Coded Classroom Light Experience v2.0` - 12 edges
4. `next` - 11 edges
5. `ResultClient()` - 11 edges
6. `clearQuizSession()` - 10 edges
7. `scripts` - 9 edges
8. `areAllQuestionsAnswered()` - 9 edges
9. `LearningStyle` - 9 edges
10. `AGENTS.md — BelajarPas AI Agent Working Guidelines` - 9 edges

## Surprising Connections (you probably didn't know these)
- `pnpm-workspace.yaml — Build Script Allowlist` --conceptually_related_to--> `Project Foundation & Tooling Alignment`  [INFERRED]
  pnpm-workspace.yaml → doc/plan-execute/PE-001.md
- `Frontend Development Rules` --references--> `DESIGN.md — Color-Coded Classroom Light Experience v2.0`  [EXTRACTED]
  AGENTS.md → DESIGN.md
- `Node.js Built-in Scoring & Validation Unit Tests` --implements--> `Validation & Build Verification Pipeline`  [INFERRED]
  doc/plan-execute/PE-002.md → AGENTS.md
- `Project Foundation & Tooling Alignment` --conceptually_related_to--> `Open Sans Typography System`  [INFERRED]
  doc/plan-execute/PE-001.md → DESIGN.md
- `README.md — Next.js Starter Documentation` --conceptually_related_to--> `Open Sans Typography System`  [INFERRED]
  README.md → DESIGN.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Project Governance, Product & Design Triad** — agents_guidelines, prd_document, design_document [EXTRACTED 1.00]
- **BelajarPas End-to-End User & Data Flow** — prd_landing_page, prd_interactive_visual_quiz, prd_identity_form, prd_weighted_scoring, prd_session_persistence, prd_personalized_result [EXTRACTED 1.00]
- **PE-002 Core Implementation Architecture Pillars** — doc_plan_execute_pe_002_symmetric_weight_matrix, doc_plan_execute_pe_002_svg_illustration_system, doc_plan_execute_pe_002_session_sync_store, doc_plan_execute_pe_002_scoring_unit_tests [EXTRACTED 1.00]

## Communities (17 total, 5 thin omitted)

### Community 0 - "Landing Page & Animated UI"
Cohesion: 0.07
Nodes (35): gsap, lucide-react, react, BENEFIT_ICON_VARIANTS, HERO_STRIP_ITEMS, PROBLEM_ICON_VARIANTS, STEP_ICON_VARIANTS, BenefitCardIcon() (+27 more)

### Community 1 - "Quiz Illustrations & Scoring Tests"
Cohesion: 0.10
Nodes (29): framer-motion, ref_node_assert, ref_node_test, OptionSpotIllustration(), OptionSpotIllustrationProps, parseMode(), QuizSceneIllustration(), QuizSceneIllustrationProps (+21 more)

### Community 2 - "Interactive Quiz & Result Pages"
Cohesion: 0.13
Nodes (29): metadata, QuizClient(), focusQuestionHeading(), handleIdentitySubmit(), handleNext(), handlePrevious(), handleResetProgress(), handleSelectOption() (+21 more)

### Community 3 - "Product, Design & Agent Docs"
Cohesion: 0.13
Nodes (31): Clarification Gate, Frontend Development Rules, AGENTS.md — BelajarPas AI Agent Working Guidelines, Mandatory 4-Phase Workflow (Inspect, Plan, Clarification Gate, Build), Plan Execution (PE-XXX) Documentation Standard, Scope Protection & Documentation Synchronization, Validation & Build Verification Pipeline, Quizlet-Aligned & BelajarPas Green Color System (+23 more)

### Community 4 - "ESLint & Package Metadata"
Cohesion: 0.09
Nodes (22): eslintConfig, name, packageManager, private, version, @base-ui/react, class-variance-authority, cn (+14 more)

### Community 5 - "shadcn/ui Registry Config"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 6 - "Next.js App Layout & Config"
Cohesion: 0.11
Nodes (12): nextConfig, next, src_app_globals, metadata, openSans, metadata, BrandMark(), BrandMarkProps (+4 more)

### Community 7 - "TypeScript Compiler Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 8 - "Runtime Dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @base-ui/react, class-variance-authority, cn, framer-motion, gsap, lucide-react, next (+5 more)

### Community 9 - "Identity Form & Zod Validation"
Cohesion: 0.23
Nodes (10): zod, FieldErrors, IdentityForm(), handleBlur(), handleEmailChange(), handleNameChange(), validateField(), IdentityFormProps (+2 more)

### Community 10 - "Dev & Linting Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, eslint, eslint-config-next, prettier, tailwindcss, @tailwindcss/turbopack, @types/node, @types/react (+2 more)

### Community 11 - "Package Automation Scripts"
Cohesion: 0.22
Nodes (9): scripts, build, dev, format, format:check, lint, start, test (+1 more)

## Knowledge Gaps
- **127 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+122 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 141 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Next.js App Layout & Config` to `Landing Page & Animated UI`, `Quiz Illustrations & Scoring Tests`, `Interactive Quiz & Result Pages`, `ESLint & Package Metadata`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `Landing Page & Animated UI` to `Quiz Illustrations & Scoring Tests`, `Interactive Quiz & Result Pages`, `ESLint & Package Metadata`, `Next.js App Layout & Config`, `Identity Form & Zod Validation`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Runtime Dependencies` to `ESLint & Package Metadata`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `QuizClient()` (e.g. with `getQuizSessionServerSnapshot()` and `subscribeQuizSession()`) actually correct?**
  _`QuizClient()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _127 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Landing Page & Animated UI` be split into smaller, more focused modules?**
  _Cohesion score 0.06956521739130435 - nodes in this community are weakly interconnected._
- **Should `Quiz Illustrations & Scoring Tests` be split into smaller, more focused modules?**
  _Cohesion score 0.1006006006006006 - nodes in this community are weakly interconnected._