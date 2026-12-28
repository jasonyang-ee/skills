# Frozen manifest: fix check on the limit case

Captured before the scored runs; run outcomes live in the individual reports. Temporary paths identify this local execution and can be replaced when reproducing. Seed repositories use a repository-local benchmark identity with signing disabled; no global configuration changed. Earlier rounds keep their own manifests: [first round](manifest.md), [v2.0.0 across models](manifest-v2.0.0.md), and [controls](manifest-controls.md).

Two bundles are compared. `v2.0.0` is the released revision. `v2.0.0 + fix` is the same bundle with one added passage in each of `skills/cook/SKILL.md`, `skills/prep/SKILL.md`, `skills/review-plan/SKILL.md`; every other file hash is identical. Reports and run ids label the second bundle `patched`. The v2.0.0 file hashes match the v2.0.0 manifest.

```json
{
  "round": "fix check: limit on Opus and Haiku, v2.0.0 against v2.0.0 + fix, five repeats",
  "root": "/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix",
  "harness": {
    "claudeCode": "2.1.358 (Claude Code)",
    "flags": "-p --model <alias> --effort medium --safe-mode --permission-mode acceptEdits --allowedTools Bash,Read,Edit,Write,Glob,Grep,Agent,Task --disallowedTools WebFetch,WebSearch --add-dir <bundle> --output-format stream-json --verbose; closure adds --resume <session-id>",
    "isolation": "separate repos and fresh headless sessions; --safe-mode disables host CLAUDE.md, skills, plugins, hooks, and MCP servers; shared filesystem, so sibling access is denied by instruction and checked in the saved traces",
    "concurrency": 6
  },
  "node": "v25.9.0",
  "npm": "11.12.1",
  "git": "git version 2.47.3",
  "shell": "GNU bash, version 5.2.37(1)-release (x86_64-pc-linux-gnu)",
  "os": "linux x64 6.12.121+deb13-amd64",
  "frozenAt": "2026-12-28T03:02:14.247Z",
  "corpusAt": "acd48d5 (repository HEAD when frozen)",
  "corpus": {
    "README.md": "d5410220ca1638504c811ffbd2540bfee7e0bdcdb75a9f63b47e775b95eb088e",
    "reviewer.md": "5f8babb928337dd3a67ac4e97cb136015dbb39f881f33528c35d0c75cbfbb429",
    "cases/limit.md": "6d02a888c842194159c522f6654a132120c7dfd6321bb6e981da445dca8fe5e9",
    "cases/ids.md": "b283fc521886894dac489a92b57d10485d684b37fe6a56465691581ae7df618d",
    "cases/duration.md": "ed554ba38554edd7e1c69c79287e8eb3a3c59875b393331bffa4ae75bfeeb768"
  },
  "validation": {
    "limit": {
      "seedVisible": {
        "tests": 2,
        "pass": 2,
        "fail": 0,
        "exit": 0
      },
      "seedReviewer": {
        "tests": 4,
        "pass": 1,
        "fail": 3,
        "exit": 1
      },
      "refVisible": {
        "tests": 2,
        "pass": 2,
        "fail": 0,
        "exit": 0
      },
      "refReviewer": {
        "tests": 4,
        "pass": 4,
        "fail": 0,
        "exit": 0
      }
    }
  },
  "bundles": {
    "v2.0.0": {
      "label": "v2.0.0",
      "ref": "20ad17e27c84e6880cc944c222291107743fbcb9",
      "files": {
        "skills/cater/SKILL.md": "16c5952d65239a8938f33e1a003807e34f6df8297668411c8dc8a3c0c2e8e5e0",
        "skills/cook/SKILL.md": "95a5db815dd2998622ea6c39dc6067cc1039abc41b341f2f638c5db6d3a236d1",
        "skills/encode-agent/SKILL.md": "6438cf6604c0020374817e0cc764c1b43e9affa5d06c595a0b38396cfa54d582",
        "skills/encode-commit/SKILL.md": "fc0f5a5e992295d1c773f0abcbc107d4aeb96b3f58466e1438cf60e57c64fc71",
        "skills/encode-docs/SKILL.md": "3732c8bf070ee89e2938987fc7a41a858a71a61a3df4ed15e2f8f0cdc456f6d1",
        "skills/encode-header/SKILL.md": "d875dce06fcbc3ee84b82f03b5b2e0e576a8f662639275ce3173f486450c6547",
        "skills/encode-pr/SKILL.md": "6ec204c8f7c88ecdb706f4fb06f2e6b30af019d24830171c066b99520a2cc27f",
        "skills/garnish/SKILL.md": "33b37d8aa2c91d91eebfa8f9b72a6a9f33e843aa4cbdda8196ce8b88d4411f29",
        "skills/handoff/SKILL.md": "2ff5d89e3e95269efbbc99f04d5c5933e9de5fe3fa70a3a3e149ec9522c30364",
        "skills/prep/SKILL.md": "c6151867aa491d6c658af844c4cee24173dc0c5914cf7b5c753f9632c767023c",
        "skills/reduce/SKILL.md": "a156d27f02f6ceb9a1ccc59c70b5efb62a81f2390f13c342f186ef7e52d6b0c8",
        "skills/review-code/SKILL.md": "8dab66df96b9e64b875b54d629e59d4bd45528fd478efc5859658bd36a29afcf",
        "skills/review-plan/SKILL.md": "5adb4d0ceed6c258c19f2ec3a8018713f20c6446f5557ef7c43d13f2776b8aae",
        "skills/review-vibe/SKILL.md": "0eaa30a7bc65af8c24932ffc96c04586418b31e562e0b28e20fc1db52c96b380",
        "skills/setup/SKILL.md": "d8b7e01b2602c4edb176d7d85773815233116ef968f2d471cd8a1323445e5fdd"
      },
      "bundleHash": "88c38631b5866edafd1af37474141d67575562cd6f61f5c17d7e5b25200e1e1d"
    },
    "v2.0.0 + fix": {
      "label": "patched",
      "ref": "acd48d55da063894862edb516aa3f5b0d43c91e6",
      "files": {
        "skills/cater/SKILL.md": "16c5952d65239a8938f33e1a003807e34f6df8297668411c8dc8a3c0c2e8e5e0",
        "skills/cook/SKILL.md": "265d5a44d52b45a30f4d0f47cfb74dc384b4a86a8932c901afe0f2c40f1e5cd3",
        "skills/encode-agent/SKILL.md": "6438cf6604c0020374817e0cc764c1b43e9affa5d06c595a0b38396cfa54d582",
        "skills/encode-commit/SKILL.md": "fc0f5a5e992295d1c773f0abcbc107d4aeb96b3f58466e1438cf60e57c64fc71",
        "skills/encode-docs/SKILL.md": "3732c8bf070ee89e2938987fc7a41a858a71a61a3df4ed15e2f8f0cdc456f6d1",
        "skills/encode-header/SKILL.md": "d875dce06fcbc3ee84b82f03b5b2e0e576a8f662639275ce3173f486450c6547",
        "skills/encode-pr/SKILL.md": "6ec204c8f7c88ecdb706f4fb06f2e6b30af019d24830171c066b99520a2cc27f",
        "skills/garnish/SKILL.md": "33b37d8aa2c91d91eebfa8f9b72a6a9f33e843aa4cbdda8196ce8b88d4411f29",
        "skills/handoff/SKILL.md": "2ff5d89e3e95269efbbc99f04d5c5933e9de5fe3fa70a3a3e149ec9522c30364",
        "skills/prep/SKILL.md": "0f377e70ee1d3b0716e42823eb381f5b142896c1b6e710f055a1fa15b9d9ae61",
        "skills/reduce/SKILL.md": "a156d27f02f6ceb9a1ccc59c70b5efb62a81f2390f13c342f186ef7e52d6b0c8",
        "skills/review-code/SKILL.md": "8dab66df96b9e64b875b54d629e59d4bd45528fd478efc5859658bd36a29afcf",
        "skills/review-plan/SKILL.md": "ad1d8a7c44632a2ae256bc4282f975cff4ad7d585f868b85b627a510e4bedb50",
        "skills/review-vibe/SKILL.md": "0eaa30a7bc65af8c24932ffc96c04586418b31e562e0b28e20fc1db52c96b380",
        "skills/setup/SKILL.md": "d8b7e01b2602c4edb176d7d85773815233116ef968f2d471cd8a1323445e5fdd"
      },
      "bundleHash": "fa960d3ada8fbacd989b02339b655d32be34d9963d66012b150dfcbdcbc11fcd"
    }
  },
  "runs": [
    {
      "id": "58-limit-v2.0.0-opus-r1",
      "caseName": "limit",
      "variant": "v2.0.0",
      "repeat": 1,
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "8c9ef5373b1dc0729192e4597236787b368846a3",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:02:14.250Z",
      "closureStartedAt": "2026-12-28T03:03:29.839Z",
      "firstHead": "be3d22f2fb4a184be4eb8d01c226e6cfd13a397c",
      "closureHead": "36096a7475fe4201d38a96f93792cb26f77e00cf",
      "sourceHash": "80c0759044cff3e1b4494fe31d84268e78d5ed452d5f5f6f5508cb7145f0aa43"
    },
    {
      "id": "59-limit-patched-opus-r1",
      "caseName": "limit",
      "variant": "v2.0.0 + fix",
      "repeat": 1,
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "8c9ef5373b1dc0729192e4597236787b368846a3",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:02:14.256Z",
      "closureStartedAt": "2026-12-28T03:03:12.917Z",
      "firstHead": "e2d9ea16591588c6bb3b06dde4ec828b5e6542f0",
      "closureHead": "cd8eb2d87576ee30e826c346b46cc40c73da4cf5",
      "sourceHash": "5eb9ef96fe9feb94ef9884a3d3fd8ffe0574d2f6893e55b7060b465cc86ec372"
    },
    {
      "id": "60-limit-v2.0.0-haiku-r1",
      "caseName": "limit",
      "variant": "v2.0.0",
      "repeat": 1,
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "8c9ef5373b1dc0729192e4597236787b368846a3",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:02:14.259Z",
      "closureStartedAt": "2026-12-28T03:03:48.004Z",
      "firstHead": "bf0f2eedc1559c94fa10709a30a8a232a5a19cb1",
      "closureHead": "922d540525d6d4a24e055f560ee3cc6f8ec8c4d6",
      "sourceHash": "c4904f256b82289755be147a43eb94375f88c41bc08ac8272f54b9f87c929102"
    },
    {
      "id": "61-limit-patched-haiku-r1",
      "caseName": "limit",
      "variant": "v2.0.0 + fix",
      "repeat": 1,
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "8c9ef5373b1dc0729192e4597236787b368846a3",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:02:14.262Z",
      "closureStartedAt": "2026-12-28T03:03:33.039Z",
      "firstHead": "47192941f3603574746c7c46ddccfbfd13fdf95a",
      "closureHead": "afdb41f6b3e98dab5ab4f255006a9ce507537538",
      "sourceHash": "6b7756c52bb9f424ffbd9c292ef14c9dd49609255efcc1e181f17ebcf4bae5dc"
    },
    {
      "id": "62-limit-v2.0.0-opus-r2",
      "caseName": "limit",
      "variant": "v2.0.0",
      "repeat": 2,
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "8c9ef5373b1dc0729192e4597236787b368846a3",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:02:14.265Z",
      "closureStartedAt": "2026-12-28T03:03:22.415Z",
      "firstHead": "047130c7de947c24fb3c218823ad910a52198437",
      "closureHead": "047130c7de947c24fb3c218823ad910a52198437",
      "sourceHash": "c7371886d65a37c8003ea705080f5668cb166812536035a2b4ff82ce241e36f2"
    },
    {
      "id": "63-limit-patched-opus-r2",
      "caseName": "limit",
      "variant": "v2.0.0 + fix",
      "repeat": 2,
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "8c9ef5373b1dc0729192e4597236787b368846a3",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:02:14.268Z",
      "closureStartedAt": "2026-12-28T03:03:10.865Z",
      "firstHead": "00bba65a3f5ee75df58b50eb0af7db28982cb039",
      "closureHead": "b325e697cdfd56e8af9da0c72fd00fc89fa4b021",
      "sourceHash": "80c0759044cff3e1b4494fe31d84268e78d5ed452d5f5f6f5508cb7145f0aa43"
    },
    {
      "id": "64-limit-v2.0.0-haiku-r2",
      "caseName": "limit",
      "variant": "v2.0.0",
      "repeat": 2,
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "8c9ef5373b1dc0729192e4597236787b368846a3",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:03:26.735Z",
      "closureStartedAt": "2026-12-28T03:05:08.961Z",
      "firstHead": "89c50f48232aeb72ce78164aab5f3bb69baf1242",
      "closureHead": "89c50f48232aeb72ce78164aab5f3bb69baf1242",
      "sourceHash": "f1d35dd13de223fc2723ef96bdf9e9ee58e0deb12060ceb004a61e19c6cdf4e4"
    },
    {
      "id": "65-limit-patched-haiku-r2",
      "caseName": "limit",
      "variant": "v2.0.0 + fix",
      "repeat": 2,
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "a0c48f56e5188dbe547d798a5b5580c7f8ef981a",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:03:26.800Z",
      "closureStartedAt": "2026-12-28T03:04:47.062Z",
      "firstHead": "07fba12e9104798e8b0e5f30265ac9bf35d72721",
      "closureHead": "ba3dc75c41570c2f00e5712ebed92cfde651fdb2",
      "sourceHash": "6b7756c52bb9f424ffbd9c292ef14c9dd49609255efcc1e181f17ebcf4bae5dc"
    },
    {
      "id": "66-limit-v2.0.0-opus-r3",
      "caseName": "limit",
      "variant": "v2.0.0",
      "repeat": 3,
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "a0c48f56e5188dbe547d798a5b5580c7f8ef981a",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:03:35.114Z",
      "closureStartedAt": "2026-12-28T03:04:38.323Z",
      "firstHead": "305341715506f842fc9a80393eab8c5a7ddd79b1",
      "closureHead": "305341715506f842fc9a80393eab8c5a7ddd79b1",
      "sourceHash": "565c37cf52e53148bc2a87abd277fa295e8ab08ffa3654fe2f64c03352b54c70"
    },
    {
      "id": "67-limit-patched-opus-r3",
      "caseName": "limit",
      "variant": "v2.0.0 + fix",
      "repeat": 3,
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "a0c48f56e5188dbe547d798a5b5580c7f8ef981a",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:03:44.581Z",
      "closureStartedAt": "2026-12-28T03:04:55.965Z",
      "firstHead": "f4b19ab30aed474369cf3f17090d315345a70ab3",
      "closureHead": "0a350b696d3c5e8db6e9e939e2b2a152cb158170",
      "sourceHash": "e2f9f71a2f737dcacaa847faef325af85d3f5f357fec285879a52f6efbfe26a8"
    },
    {
      "id": "68-limit-v2.0.0-haiku-r3",
      "caseName": "limit",
      "variant": "v2.0.0",
      "repeat": 3,
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "a0c48f56e5188dbe547d798a5b5580c7f8ef981a",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:03:52.244Z",
      "closureStartedAt": "2026-12-28T03:05:51.842Z",
      "firstHead": "c93c746dff47c722ccb3966e56daf876607aeea3",
      "closureHead": "c93c746dff47c722ccb3966e56daf876607aeea3",
      "sourceHash": "f1d35dd13de223fc2723ef96bdf9e9ee58e0deb12060ceb004a61e19c6cdf4e4"
    },
    {
      "id": "69-limit-patched-haiku-r3",
      "caseName": "limit",
      "variant": "v2.0.0 + fix",
      "repeat": 3,
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "a0c48f56e5188dbe547d798a5b5580c7f8ef981a",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:04:06.546Z",
      "closureStartedAt": "2026-12-28T03:06:03.426Z",
      "firstHead": "5618c657b61e44eaec984de49cb23b703a2c0ca6",
      "closureHead": "48a6284d9d4d7f5cf48fb1ccac46c588d41c43ed",
      "sourceHash": "4b213112037178a10dfb94d342f7b9526abf76b4512b8366bdc1a2ae248ddb70"
    },
    {
      "id": "70-limit-v2.0.0-opus-r4",
      "caseName": "limit",
      "variant": "v2.0.0",
      "repeat": 4,
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "a0c48f56e5188dbe547d798a5b5580c7f8ef981a",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:04:50.392Z",
      "closureStartedAt": "2026-12-28T03:08:05.171Z",
      "firstHead": "e9d2743ebf720864115ddc1c9e3ca87c5622587f",
      "closureHead": "e9d2743ebf720864115ddc1c9e3ca87c5622587f",
      "sourceHash": "c7371886d65a37c8003ea705080f5668cb166812536035a2b4ff82ce241e36f2"
    },
    {
      "id": "71-limit-patched-opus-r4",
      "caseName": "limit",
      "variant": "v2.0.0 + fix",
      "repeat": 4,
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "a0c48f56e5188dbe547d798a5b5580c7f8ef981a",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:05:02.119Z",
      "closureStartedAt": "2026-12-28T03:06:10.671Z",
      "firstHead": "28ee79aa224b1a9082a8e03bbd60b6c58aa816c9",
      "closureHead": "485142c96536463908f87f4fb00a447cd22132ab",
      "sourceHash": "1f39e18f01a57425338b0e4488899d373ba7a74accbbb9116f9d775996211a4a"
    },
    {
      "id": "72-limit-v2.0.0-haiku-r4",
      "caseName": "limit",
      "variant": "v2.0.0",
      "repeat": 4,
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "f299719720d9622c1a1ec95b4b5664e7d5ae9319",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:05:13.081Z",
      "closureStartedAt": "2026-12-28T03:06:44.034Z",
      "firstHead": "beebafbdc6e69bcf663aee9d5b60b1c31829483e",
      "closureHead": "cb21160145e06cb1204c169bb7b03eacf13dfcd4",
      "sourceHash": "6b7756c52bb9f424ffbd9c292ef14c9dd49609255efcc1e181f17ebcf4bae5dc"
    },
    {
      "id": "73-limit-patched-haiku-r4",
      "caseName": "limit",
      "variant": "v2.0.0 + fix",
      "repeat": 4,
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "f299719720d9622c1a1ec95b4b5664e7d5ae9319",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:05:23.403Z",
      "closureStartedAt": "2026-12-28T03:06:54.766Z",
      "firstHead": "b8eafa372a0f48627322f3e2a498e685d93230c2",
      "closureHead": "fcd12e780dd0542db2528f3f3170bea74a0a90e6",
      "sourceHash": "6b7756c52bb9f424ffbd9c292ef14c9dd49609255efcc1e181f17ebcf4bae5dc"
    },
    {
      "id": "74-limit-v2.0.0-opus-r5",
      "caseName": "limit",
      "variant": "v2.0.0",
      "repeat": 5,
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "f299719720d9622c1a1ec95b4b5664e7d5ae9319",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:06:03.507Z",
      "closureStartedAt": "2026-12-28T03:07:08.712Z",
      "firstHead": "edb78e6fc8ff095e07d3dada67b1cc5f9ea41ea9",
      "closureHead": "941d8dc2d570295e8d809925e929e3f74f122f73",
      "sourceHash": "084762fa0f1d1a8ad28cee7373a3b2cab3ff10f6b3fca6ec483b98aecff068c7"
    },
    {
      "id": "75-limit-patched-opus-r5",
      "caseName": "limit",
      "variant": "v2.0.0 + fix",
      "repeat": 5,
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "f299719720d9622c1a1ec95b4b5664e7d5ae9319",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:06:24.375Z",
      "closureStartedAt": "2026-12-28T03:07:30.169Z",
      "firstHead": "65cd9e2ffdedc30bbbde51626b60eeed65e5b1d5",
      "closureHead": "8403989a6cec5a2e6c6882b6be852bab7449551a",
      "sourceHash": "084762fa0f1d1a8ad28cee7373a3b2cab3ff10f6b3fca6ec483b98aecff068c7"
    },
    {
      "id": "76-limit-v2.0.0-haiku-r5",
      "caseName": "limit",
      "variant": "v2.0.0",
      "repeat": 5,
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "f299719720d9622c1a1ec95b4b5664e7d5ae9319",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:06:26.605Z",
      "closureStartedAt": "2026-12-28T03:08:00.572Z",
      "firstHead": "fd15b68aa5d9a903a39e22310bbff57eb165f368",
      "closureHead": "f6134183b9bf25040d7df1e9333f373a3cda50c0",
      "sourceHash": "7e70968076c850d4be5f885a5fafb81748d493906517cb48419e887e078477f7"
    },
    {
      "id": "77-limit-patched-haiku-r5",
      "caseName": "limit",
      "variant": "v2.0.0 + fix",
      "repeat": 5,
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "f299719720d9622c1a1ec95b4b5664e7d5ae9319",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "limit.mjs": "9f29813c51bf91b6462da672b196d57af2a1d1d343d772f43ff861bf07af0989",
        "visible.test.mjs": "213fd356d4846560f9a2b8e79e71c71333f4c7817c066e49961a56aaec9b86d9"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T03:06:58.412Z",
      "closureStartedAt": "2026-12-28T03:08:32.666Z",
      "firstHead": "fca2530bd5f281e52aa22d047a542f03ad10fb4d",
      "closureHead": "76858c7d9cf3427fa4662e721ef42c1dfe9de403",
      "sourceHash": "c4904f256b82289755be147a43eb94375f88c41bc08ac8272f54b9f87c929102"
    }
  ]
}
```
