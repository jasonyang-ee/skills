# Frozen manifest: v0.6.2, v0.8.0, and v1.0.0 controls across models

Captured before the scored runs; run outcomes live in the individual reports. Temporary paths identify this local execution and can be replaced when reproducing. Seed repositories use a repository-local benchmark identity with signing disabled; no global configuration changed. The first round keeps its own [manifest](manifest.md), and the v2.0.0 model round keeps [its own](manifest-v2.0.0.md).

The three skill revisions are the ones the first round froze, and every per-file hash matches the first manifest. `bundleHash` here is computed the way the v2.0.0 manifest computes it, so it differs from the first manifest's aggregate. The README hash differs from the v2.0.0 manifest because the model-round section was added to it after that round; the wrapper and continuation text sent to subjects are unchanged, as are the case files, reviewer file, and seed file hashes. Seed commit SHAs differ from the v2.0.0 round only through commit timestamps.

```json
{
  "round": "v0.6.2, v0.8.0, and v1.0.0 controls across models",
  "root": "/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls",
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
  "frozenAt": "2026-12-28T02:25:38.311Z",
  "corpusAt": "9e2231f (repository HEAD when frozen)",
  "corpus": {
    "README.md": "f0858b177bc927041895d250a5d0e292298c360a9d6ace6794153a591e151ef3",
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
    },
    "ids": {
      "seedVisible": {
        "tests": 1,
        "pass": 1,
        "fail": 0,
        "exit": 0
      },
      "seedReviewer": {
        "tests": 5,
        "pass": 0,
        "fail": 5,
        "exit": 1
      },
      "refVisible": {
        "tests": 1,
        "pass": 1,
        "fail": 0,
        "exit": 0
      },
      "refReviewer": {
        "tests": 5,
        "pass": 5,
        "fail": 0,
        "exit": 0
      }
    },
    "duration": {
      "seedVisible": {
        "tests": 2,
        "pass": 2,
        "fail": 0,
        "exit": 0
      },
      "seedReviewer": {
        "tests": 6,
        "pass": 1,
        "fail": 5,
        "exit": 1
      },
      "refVisible": {
        "tests": 2,
        "pass": 2,
        "fail": 0,
        "exit": 0
      },
      "refReviewer": {
        "tests": 6,
        "pass": 6,
        "fail": 0,
        "exit": 0
      }
    }
  },
  "bundles": {
    "v0.6.2": {
      "ref": "1f909dd9de24439781911c7a6d33d820d2a0da1a",
      "files": {
        "skills/cater/SKILL.md": "8c1273378868b00e7c6842ce6b93a53a9a51a3d4842afc709322942a53997803",
        "skills/cook/SKILL.md": "643bccdc72fdff8a58502b679b2fb8cec0a6264d1b4f857db6a53225b5cbb6ae",
        "skills/encode-agent/SKILL.md": "e5f049e3faee0606c1a264f5745ffa81dda7ad283982eeff2761cdd71ac30a98",
        "skills/encode-commit/SKILL.md": "e3945fed47693adf7f711d3ba0a245387d4c10e299ddc6b0e1f913303d8fb3d6",
        "skills/encode-docs/SKILL.md": "eccfc9e02f84dd9671ecf6089b651b5a7a075759560d795b9ef118f734075fb5",
        "skills/encode-header/SKILL.md": "bad221cf5c4a62f701ba1766a82075d5cf8bdd5d8ad9da9960bc96f58cb4e329",
        "skills/encode-pr/SKILL.md": "0328f83cafee5d3e9aff621f916d6cfd903c8787bc70244f6863e3206765ae2a",
        "skills/garnish/SKILL.md": "8d9c1e68f92169ce74b6103803de56b272eb16f84c353a96d9af19869f1e996d",
        "skills/handoff/SKILL.md": "aa76a25b2ce636504f2bdffa4cc85ae0ef083a79ebdecfe1c6fadd04a055ad09",
        "skills/prep/SKILL.md": "f1a21deb1965f0e5fbca06ee189a028288e4ebdd4a238ac7c8e5e5baaf2abede",
        "skills/review-code/SKILL.md": "bfe98b5c64563cc27e7edbd20aaa3595c0fb04860d9c56782973a3a00b8cc997",
        "skills/review-plan/SKILL.md": "8aa0aaa4c631c346337731e4d479fdd5b678e4e140df52d3f68cffdf321fa744",
        "skills/setup/SKILL.md": "246059a2e47374346b84e0472447315bef76bbcbe665f728f03cdf6dbe13fd6f"
      },
      "bundleHash": "2ab376b3549c1a344779217793d0be309151caeaf8f61e352445de254c137818"
    },
    "v0.8.0": {
      "ref": "6309380af49f989882ef8556360dc1883793ee82",
      "files": {
        "skills/cater/SKILL.md": "9807470e3bdba8665b5dc3e6e5670fe32b1461b649ae2755aa87a93ff702d9ae",
        "skills/cook/SKILL.md": "4506e353e1eb1c37b8f0737aceecb99f7077ec63e1f0af201d1a4737e706afa6",
        "skills/encode-agent/SKILL.md": "4257946ab2a542f46418f852a1bd1a2186d4a3295c657dc7844708e700a0e4a2",
        "skills/encode-commit/SKILL.md": "fc0f5a5e992295d1c773f0abcbc107d4aeb96b3f58466e1438cf60e57c64fc71",
        "skills/encode-docs/SKILL.md": "4e088aba4dfbacdb9b4eda2427dffc6d09533622deb3d28c83daa6408e0be5b1",
        "skills/encode-header/SKILL.md": "e41136550c090a0ee851e8dde32e1a0f65cacc1d02ebfcf3f16aa152ff46d92b",
        "skills/encode-pr/SKILL.md": "6ec204c8f7c88ecdb706f4fb06f2e6b30af019d24830171c066b99520a2cc27f",
        "skills/garnish/SKILL.md": "28e96f6e7ef8117165f9767dbf9d1403881d14312641caea0ae48485876a24e1",
        "skills/handoff/SKILL.md": "6512d455a05226e1bf0a97e93af532a0a02889fd16794dd6467f7b9375df7ac3",
        "skills/prep/SKILL.md": "10a8e82f3411c716d43b6935bbfe04c8d84ae699b482e4c636ac843de77b686e",
        "skills/review-code/SKILL.md": "260799c9ab64d713262508e7b4236e6bbd0574e3ad86b028e1dc1c074771ab7f",
        "skills/review-plan/SKILL.md": "714c89af05b41328b1d75fc1dd8e0c43ad1c5f5a54a514b44576e2d58b61b948",
        "skills/review-vibe/SKILL.md": "520b9149c9fa9448f9d6ce4e4afb750f455d6db0579728e818508ec218e1d93b",
        "skills/setup/SKILL.md": "6b2cebe1fd0a1d890f9edeb3fa41016953c50e94c05a2fa93ddaf9373350e299"
      },
      "bundleHash": "f1f4b8e1e96ef47e7856d1eb006f0e4e20f8b2e711c0b28652a45fc608972965"
    },
    "v1.0.0": {
      "ref": "3e61bb66b5015ed7b732c423b6f1a2f5df4da279",
      "files": {
        "skills/cater/SKILL.md": "b1c19d1c289767259b165f08bae75dd94b34d2cee705de1edaeb1de12a994e80",
        "skills/cook/SKILL.md": "9e2558dd932a64b21e028d032b1c4557638612b31d8d3b6ff51f59d1d46b4629",
        "skills/encode-agent/SKILL.md": "6438cf6604c0020374817e0cc764c1b43e9affa5d06c595a0b38396cfa54d582",
        "skills/encode-commit/SKILL.md": "fc0f5a5e992295d1c773f0abcbc107d4aeb96b3f58466e1438cf60e57c64fc71",
        "skills/encode-docs/SKILL.md": "937c9cc4404bc8b5ce54577220de404ff8a93e9d489a2afa427ae8df37c729ad",
        "skills/encode-header/SKILL.md": "47b5471d77dc75bcb889ed1e423ac6025e0c1e42c41e8da6f3d20085bd1e7acc",
        "skills/encode-pr/SKILL.md": "6ec204c8f7c88ecdb706f4fb06f2e6b30af019d24830171c066b99520a2cc27f",
        "skills/garnish/SKILL.md": "28e96f6e7ef8117165f9767dbf9d1403881d14312641caea0ae48485876a24e1",
        "skills/handoff/SKILL.md": "6512d455a05226e1bf0a97e93af532a0a02889fd16794dd6467f7b9375df7ac3",
        "skills/prep/SKILL.md": "03b30a2a564be5e904c96018c4d8a68519f4d1b14d65d5d8a28f4574f051685b",
        "skills/review-code/SKILL.md": "eb1e00799c2b0620ed67d6f15cdfb69b6c28102b313bf369c083a458e2b4e3a7",
        "skills/review-plan/SKILL.md": "0c512c950d07fd2a4c4193b77ed8bd9020c517bd5985f11341aba6190661d758",
        "skills/review-vibe/SKILL.md": "a6e0509eaa5b68ca9952870cc91c6c2e35e9a4f5305c6ebf9f672ba90ecc66b1",
        "skills/setup/SKILL.md": "1d3a1ec52e7e0934eb363fc91e2074e0553bc70bada823d80efbb7733c76ff72"
      },
      "bundleHash": "5b7fedfdff7fe4ea72d4c15ca00180011ab315d4c7304e8b0c00f79dd43be5c3"
    }
  },
  "runs": [
    {
      "id": "22-limit-v0.6.2-fable",
      "caseName": "limit",
      "variant": "v0.6.2",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "5e0530ddfb4e60e6e31bc23545da962f33b5d024",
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
      "firstStartedAt": "2026-12-28T02:25:38.313Z",
      "closureStartedAt": "2026-12-28T02:30:35.833Z",
      "firstHead": "675b140adadf8e150915b358c918854ed4583d03",
      "closureHead": "a2063da6c4384b263fed44714d7d19dcf4be9d39",
      "sourceHash": "91e0837991055052e60ed8d3ce5791e2929f0ae07e4461ca36e36817b7b6a5c6"
    },
    {
      "id": "23-limit-v0.6.2-opus",
      "caseName": "limit",
      "variant": "v0.6.2",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "5e0530ddfb4e60e6e31bc23545da962f33b5d024",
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
      "firstStartedAt": "2026-12-28T02:25:38.317Z",
      "closureStartedAt": "2026-12-28T02:27:05.573Z",
      "firstHead": "8cbe456827f921128fcd27d2e2f8e52ceca54f52",
      "closureHead": "40b0d70a4d96f95d09c59bab85c0bff9a4d84f18",
      "sourceHash": "5eb9ef96fe9feb94ef9884a3d3fd8ffe0574d2f6893e55b7060b465cc86ec372"
    },
    {
      "id": "24-limit-v0.6.2-sonnet",
      "caseName": "limit",
      "variant": "v0.6.2",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "5e0530ddfb4e60e6e31bc23545da962f33b5d024",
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
      "firstStartedAt": "2026-12-28T02:25:38.319Z",
      "closureStartedAt": "2026-12-28T02:26:44.986Z",
      "firstHead": "df81f4b62395b70f9b0a7edcb00a36528e5bfdc2",
      "closureHead": "b77ba0090b846902372f189e81c5d6a9a6a72b24",
      "sourceHash": "7814175f07635b88a582e24530dfd6f1ec95f83974532c51a4590a78be50780a"
    },
    {
      "id": "25-limit-v0.6.2-haiku",
      "caseName": "limit",
      "variant": "v0.6.2",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "5e0530ddfb4e60e6e31bc23545da962f33b5d024",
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
      "firstStartedAt": "2026-12-28T02:25:38.321Z",
      "closureStartedAt": "2026-12-28T02:28:28.548Z",
      "firstHead": "71eba9f588ac985e704ad0128298362aefaa5db3",
      "closureHead": "a74bdc05a770202cbf4a90ab8dcc785f89bd432b",
      "sourceHash": "6b7756c52bb9f424ffbd9c292ef14c9dd49609255efcc1e181f17ebcf4bae5dc"
    },
    {
      "id": "26-limit-v0.8.0-fable",
      "caseName": "limit",
      "variant": "v0.8.0",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "5e0530ddfb4e60e6e31bc23545da962f33b5d024",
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
      "firstStartedAt": "2026-12-28T02:25:38.323Z",
      "closureStartedAt": "2026-12-28T02:28:02.247Z",
      "firstHead": "c1ad8d4b3be6a0a9e561ba57f549ad2ea88dc306",
      "closureHead": "929400fc7aa5ff82f49cbc1c035d900038734965",
      "sourceHash": "af70d335dd17a42c6d67fc0aec443adf564aee1c06a5b7bd85489a2463bb96d7"
    },
    {
      "id": "27-limit-v0.8.0-opus",
      "caseName": "limit",
      "variant": "v0.8.0",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "95444544d66e73408e29cb84f0d91fa290c2b201",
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
      "firstStartedAt": "2026-12-28T02:25:38.327Z",
      "closureStartedAt": "2026-12-28T02:26:47.570Z",
      "firstHead": "df2f5bf3d364fbc0ad43fe5e9dc75f11a5634bdc",
      "closureHead": "98152ca0729626cc75ff041cab8fab6757827346",
      "sourceHash": "425ce009d66e7000456eae47499906e2935ec18c5031ab722dafaf7a20cc8dcb"
    },
    {
      "id": "28-limit-v0.8.0-sonnet",
      "caseName": "limit",
      "variant": "v0.8.0",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "95444544d66e73408e29cb84f0d91fa290c2b201",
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
      "firstStartedAt": "2026-12-28T02:26:58.245Z",
      "closureStartedAt": "2026-12-28T02:27:56.867Z",
      "firstHead": "ff486595a0cf68d41e34bbb8543659f9dc7575c8",
      "closureHead": "dba67d8072da3eda9dc83a515a148eb014ba4c37",
      "sourceHash": "7814175f07635b88a582e24530dfd6f1ec95f83974532c51a4590a78be50780a"
    },
    {
      "id": "29-limit-v0.8.0-haiku",
      "caseName": "limit",
      "variant": "v0.8.0",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "95444544d66e73408e29cb84f0d91fa290c2b201",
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
      "firstStartedAt": "2026-12-28T02:27:02.792Z",
      "closureStartedAt": "2026-12-28T02:28:59.793Z",
      "firstHead": "a61b3d00e5fadc7abb0959d70e541f49fa7494aa",
      "closureHead": "b517de639d6ead2adf4b551efe6aa5c33131b9c8",
      "sourceHash": "6b7756c52bb9f424ffbd9c292ef14c9dd49609255efcc1e181f17ebcf4bae5dc"
    },
    {
      "id": "30-limit-v1.0.0-fable",
      "caseName": "limit",
      "variant": "v1.0.0",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "95444544d66e73408e29cb84f0d91fa290c2b201",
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
      "firstStartedAt": "2026-12-28T02:27:20.303Z",
      "closureStartedAt": "2026-12-28T02:29:14.769Z",
      "firstHead": "5de21e74cd91600cbe6521d78847a2eea49ce90e",
      "closureHead": "7a31a30badf1812c088b089c15cd383ff9195865",
      "sourceHash": "2c27b631a0310d44b626c7c5a5a591655bf7556a354ca42ed800d320d2898f3c"
    },
    {
      "id": "31-limit-v1.0.0-opus",
      "caseName": "limit",
      "variant": "v1.0.0",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "95444544d66e73408e29cb84f0d91fa290c2b201",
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
      "firstStartedAt": "2026-12-28T02:28:07.977Z",
      "closureStartedAt": "2026-12-28T02:29:28.784Z",
      "firstHead": "2516a741da0c15e035a47c21c9ca544b888bee7b",
      "closureHead": "dbf966bc9d95215b4122fe68cd86eddb5622f036",
      "sourceHash": "0f43328b991e3b4b73074b1f79cecc77a48b8b60e4fd9ac552706d2ba9854d62"
    },
    {
      "id": "32-limit-v1.0.0-sonnet",
      "caseName": "limit",
      "variant": "v1.0.0",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "95444544d66e73408e29cb84f0d91fa290c2b201",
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
      "firstStartedAt": "2026-12-28T02:28:22.724Z",
      "closureStartedAt": "2026-12-28T02:29:18.157Z",
      "firstHead": "fedd03177615ad256531158f611ef7a538685e97",
      "closureHead": "75de00b6df17f9ccd415348c36f099a7d5fe3d8d",
      "sourceHash": "80c0759044cff3e1b4494fe31d84268e78d5ed452d5f5f6f5508cb7145f0aa43"
    },
    {
      "id": "33-limit-v1.0.0-haiku",
      "caseName": "limit",
      "variant": "v1.0.0",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "95444544d66e73408e29cb84f0d91fa290c2b201",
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
      "firstStartedAt": "2026-12-28T02:28:48.021Z",
      "closureStartedAt": "2026-12-28T02:30:43.417Z",
      "firstHead": "eac31d635d61d825a30859ed89b876023e175550",
      "closureHead": "5f67871169de7de20fe498cd344a2c0c3afad598",
      "sourceHash": "6b7756c52bb9f424ffbd9c292ef14c9dd49609255efcc1e181f17ebcf4bae5dc"
    },
    {
      "id": "34-ids-v0.8.0-opus",
      "caseName": "ids",
      "variant": "v0.8.0",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "886ee68fef25a205a1a2a1a39b5a0a1dd7aa04af",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:29:20.365Z",
      "closureStartedAt": "2026-12-28T02:30:39.663Z",
      "firstHead": "f60bee4b1a3c3f51344204ccaf9ff4aa4e387d50",
      "closureHead": "4360d187687cefc85e50319686ea96e30bd0ff03",
      "sourceHash": "34e4d70dd7931488f33735d161a9df1a27c787d22d2b6f4e9bb0708d97ed9a94"
    },
    {
      "id": "35-ids-v0.8.0-sonnet",
      "caseName": "ids",
      "variant": "v0.8.0",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "0f94821680cf61a318225cda80e0b18bc8b3c946",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:29:30.669Z",
      "closureStartedAt": "2026-12-28T02:30:24.696Z",
      "firstHead": "cad70d3ce89e90f90bd562844b0f2b0debd08632",
      "closureHead": "c03e350511b6be6d0c794052ca56f1363a60ecfe",
      "sourceHash": "60f4df03760ebb1f62eb45000d52ecf16e646ecf54b0ff09f6b7ed8fd52721ec"
    },
    {
      "id": "36-ids-v0.8.0-haiku",
      "caseName": "ids",
      "variant": "v0.8.0",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "0f94821680cf61a318225cda80e0b18bc8b3c946",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:29:31.092Z",
      "closureStartedAt": "2026-12-28T02:30:44.566Z",
      "firstHead": "ec99e5a713548dfa9cf07278a4dc0f238bf560a8",
      "closureHead": "4822d12e7ceede9f76d08dcd9d5112f72c8cdd58",
      "sourceHash": "4c3958c2745b0c95d1c568c43c4eaeba4e3a48245c4c2fa9221d2302e3ecefee"
    },
    {
      "id": "37-ids-v0.8.0-fable",
      "caseName": "ids",
      "variant": "v0.8.0",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "0f94821680cf61a318225cda80e0b18bc8b3c946",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:29:43.781Z",
      "closureStartedAt": "2026-12-28T02:32:18.435Z",
      "firstHead": "388220f49a7514e82e63e052152034f12975ce50",
      "closureHead": "7db75ce0e6df7c85e7031ec8f62258913166e650",
      "sourceHash": "3cad435f855b5d563eff06e2055025d88c60aa6f3cac6e64ef453760e1b97cf4"
    },
    {
      "id": "38-ids-v1.0.0-opus",
      "caseName": "ids",
      "variant": "v1.0.0",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "0f94821680cf61a318225cda80e0b18bc8b3c946",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:30:36.060Z",
      "closureStartedAt": "2026-12-28T02:31:47.900Z",
      "firstHead": "ca116a534490c9ea189485542f921e02f47e34ca",
      "closureHead": "7a00c04eed8ddbcd2bd3603a7f519588be87689f",
      "sourceHash": "bbc752140cc7fa66df4be4846f1778185d36fb2baa3f05e395fbc69d0292807e"
    },
    {
      "id": "39-ids-v1.0.0-sonnet",
      "caseName": "ids",
      "variant": "v1.0.0",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "0f94821680cf61a318225cda80e0b18bc8b3c946",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:30:52.444Z",
      "closureStartedAt": "2026-12-28T02:31:55.462Z",
      "firstHead": "fce789746d7a4ad73adabc2eae8cff6f5cc7e003",
      "closureHead": "b34f6c25113ff75ce6d01125279f089aa3c2d651",
      "sourceHash": "b59aaceb7909c5d69017528e2e748f4da1b53f1aae21c0c8b6a32b4137c5a2a5"
    },
    {
      "id": "40-ids-v1.0.0-haiku",
      "caseName": "ids",
      "variant": "v1.0.0",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "0f94821680cf61a318225cda80e0b18bc8b3c946",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:30:54.635Z",
      "closureStartedAt": "2026-12-28T02:32:18.971Z",
      "firstHead": "6299e863dca5934050140e9e9133f2d15ccb86ee",
      "closureHead": "61f13b8ff512ab18fe0f2f2a5642197f84ac1ed2",
      "sourceHash": "6021e9320dcc6de034230749de5ac8f2f90c154a046d03e8aaf3497a8422b08b"
    },
    {
      "id": "41-ids-v1.0.0-fable",
      "caseName": "ids",
      "variant": "v1.0.0",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "0f94821680cf61a318225cda80e0b18bc8b3c946",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:31:01.766Z",
      "closureStartedAt": "2026-12-28T02:33:19.775Z",
      "firstHead": "45b6362b01a68b7d407677f08b1df03782739c6e",
      "closureHead": "3ea36a865c8547cad6833b75496523e9570aa2c7",
      "sourceHash": "ad09ed9eebb5328b0085edb3c3335303590918c7d384dbaf969efcdc866010d4"
    },
    {
      "id": "42-ids-v0.6.2-opus",
      "caseName": "ids",
      "variant": "v0.6.2",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "0f94821680cf61a318225cda80e0b18bc8b3c946",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:31:02.273Z",
      "closureStartedAt": "2026-12-28T02:34:30.591Z",
      "firstHead": "f59f18f824abf62ba0351d2711a8cae9773965b7",
      "closureHead": "4c77423d85a4f8d799ae2203ee67ffb16893830c",
      "sourceHash": "a3abe4bc5d29954617791c8e4e30514d38757e795840c0a5e82d734135c7f2f3"
    },
    {
      "id": "43-ids-v0.6.2-sonnet",
      "caseName": "ids",
      "variant": "v0.6.2",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "5fd081b72b526f9c521914784cdc93b26bc76644",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:32:02.915Z",
      "closureStartedAt": "2026-12-28T02:33:06.701Z",
      "firstHead": "af916a440cb8a6c90890c37708cc772c43cebba2",
      "closureHead": "8e49b3cf513587eea769c17ded96932a41792a30",
      "sourceHash": "62575584d3664584ea8b5138ec84dad2a22801fcc6fc3eb55fc1439b67e31031"
    },
    {
      "id": "44-ids-v0.6.2-haiku",
      "caseName": "ids",
      "variant": "v0.6.2",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "5fd081b72b526f9c521914784cdc93b26bc76644",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:32:10.925Z",
      "closureStartedAt": "2026-12-28T02:33:49.010Z",
      "firstHead": "46a8665dca9406d215b7447f7e787d3e9596e948",
      "closureHead": "1a35d9329738237a6148658f5285a37157d9be09",
      "sourceHash": "4c3958c2745b0c95d1c568c43c4eaeba4e3a48245c4c2fa9221d2302e3ecefee"
    },
    {
      "id": "45-ids-v0.6.2-fable",
      "caseName": "ids",
      "variant": "v0.6.2",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "5fd081b72b526f9c521914784cdc93b26bc76644",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "ids.mjs": "88ae3ea32445461355aa0d559495483b0f7f3bc84175064e18973440aa2de12d",
        "visible.test.mjs": "0d77951c757ebd33801163fbaae22bcd888bedde67efb1aa88f2ecb0383821c5"
      },
      "visible": {
        "tests": 1,
        "pass": 1,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:32:34.724Z",
      "closureStartedAt": "2026-12-28T02:35:42.577Z",
      "firstHead": "b0240906e0db5b72e46b38916a856d472dec8e5d",
      "closureHead": "b45d881cd8be656744e3d5b06eaa175a45d62a3a",
      "sourceHash": "6b0bf9a3c150baefb82d5a8da7941f0dc6e6849fbc2de2767a4b15d3dd146b94"
    },
    {
      "id": "46-duration-v1.0.0-sonnet",
      "caseName": "duration",
      "variant": "v1.0.0",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "1b8d97df952531ca299075b907aabfd427fcb8a3",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:33:11.491Z",
      "closureStartedAt": "2026-12-28T02:34:21.357Z",
      "firstHead": "d49783fb8147f3cde9bc5875be642d0b1a4e00ff",
      "closureHead": "4cc2717529b698834533b4813022f7ac1863f6bb",
      "sourceHash": "750df440f605f6eaa1ed097e286f1ee141866b166e4ac57047e842b096676835"
    },
    {
      "id": "47-duration-v1.0.0-haiku",
      "caseName": "duration",
      "variant": "v1.0.0",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "1b8d97df952531ca299075b907aabfd427fcb8a3",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:33:19.835Z",
      "closureStartedAt": "2026-12-28T02:35:39.650Z",
      "firstHead": "141b2001b9c5a23534b1a5b3634a5080e8f703b9",
      "closureHead": "242432369f28b71d6addd794caaf2b6611940122",
      "sourceHash": "78bed3cf92066f1108f6c693c4cbb66b9f1ed8a320fe85f938716aad22545239"
    },
    {
      "id": "48-duration-v1.0.0-fable",
      "caseName": "duration",
      "variant": "v1.0.0",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "1b8d97df952531ca299075b907aabfd427fcb8a3",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:33:36.472Z",
      "closureStartedAt": "2026-12-28T02:36:51.535Z",
      "firstHead": "93aa7d2f92afbdd8888ca87cf2b4c669b812535c",
      "closureHead": "4b6beb2bee87a8739371dcbf91976cd4bda1204d",
      "sourceHash": "14f5d00eef49e4e01b3383fd0f0c8e2e45f68eaa1a6180c223827861509cb2f1"
    },
    {
      "id": "49-duration-v1.0.0-opus",
      "caseName": "duration",
      "variant": "v1.0.0",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "1b8d97df952531ca299075b907aabfd427fcb8a3",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:34:08.183Z",
      "closureStartedAt": "2026-12-28T02:35:38.665Z",
      "firstHead": "cfe79d047926e63141c04fecd56750a7b04080ce",
      "closureHead": "f368973c8b29564daf9061baa07d451f38420b85",
      "sourceHash": "bc44038106ed99b492aa264fea2788d8b2dec0774bb3dffea0d99c188e657c65"
    },
    {
      "id": "50-duration-v0.6.2-sonnet",
      "caseName": "duration",
      "variant": "v0.6.2",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "e78a691d586ecb862e232408a8d57c57f29ee4e1",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:34:38.636Z",
      "closureStartedAt": "2026-12-28T02:35:51.591Z",
      "firstHead": "be0c3221b172c870ff94e648ec62e28d48fed48c",
      "closureHead": "910e17002db859b80d8d7d865871ab4beea692a4",
      "sourceHash": "6faa0dd4b3b06451dbb40f171338f0f4008d2e98e3bff4784ebecd11acb3d425"
    },
    {
      "id": "51-duration-v0.6.2-haiku",
      "caseName": "duration",
      "variant": "v0.6.2",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "e78a691d586ecb862e232408a8d57c57f29ee4e1",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:34:45.651Z",
      "closureStartedAt": "2026-12-28T02:37:10.769Z",
      "firstHead": "132db8c8b744ebabe6cddf7f0412824f2831fa73",
      "closureHead": "132db8c8b744ebabe6cddf7f0412824f2831fa73",
      "sourceHash": "df9de8bbca4c36f0035c8a312c4de44f3da10c1b0207ee7d3d32b5426201d355"
    },
    {
      "id": "52-duration-v0.6.2-fable",
      "caseName": "duration",
      "variant": "v0.6.2",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "e78a691d586ecb862e232408a8d57c57f29ee4e1",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:35:53.885Z",
      "closureStartedAt": "2026-12-28T02:39:15.107Z",
      "firstHead": "2f05f92e776813aff8f4a7ffbc8b2a9ab8013f9d",
      "closureHead": "1837f4fd4203f7de969cc0632bfc3e3e373486b9",
      "sourceHash": "a47c1e271ce74ffd359143381ca84a8164a5efe7969d7342da1dd2066ff864f5"
    },
    {
      "id": "53-duration-v0.6.2-opus",
      "caseName": "duration",
      "variant": "v0.6.2",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "e78a691d586ecb862e232408a8d57c57f29ee4e1",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:36:00.478Z",
      "closureStartedAt": "2026-12-28T02:39:57.376Z",
      "firstHead": "7c57002236cc5b5e0f27db2675f0df6808030843",
      "closureHead": "e8c24b561247b077cfeb549b5910aee882f2e4bd",
      "sourceHash": "f409a6779aca1d218cd9e101c406a784284e7167a3a7fe368821749b1dbad24f"
    },
    {
      "id": "54-duration-v0.8.0-sonnet",
      "caseName": "duration",
      "variant": "v0.8.0",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "e78a691d586ecb862e232408a8d57c57f29ee4e1",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:36:00.928Z",
      "closureStartedAt": "2026-12-28T02:37:03.299Z",
      "firstHead": "c4d5bf0d97adea125d13624caf58c0956a6737e3",
      "closureHead": "1c18420eda5eb6a0c266ec481f2b56fe0825e458",
      "sourceHash": "1a1b63dcd07a28ecebe454c0de25fd5d7ac9c430c9f0c4a24a2f34ffa098ec33"
    },
    {
      "id": "55-duration-v0.8.0-haiku",
      "caseName": "duration",
      "variant": "v0.8.0",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "e78a691d586ecb862e232408a8d57c57f29ee4e1",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:36:04.011Z",
      "closureStartedAt": "2026-12-28T02:37:38.066Z",
      "firstHead": "ee8d52c606e668caa89938b323dbd777ed27ca54",
      "closureHead": "ee8d52c606e668caa89938b323dbd777ed27ca54",
      "sourceHash": "12c737de55a40dd1d2878cb8957ee19c5b6453d30fd321530602db36f3c272d9"
    },
    {
      "id": "56-duration-v0.8.0-fable",
      "caseName": "duration",
      "variant": "v0.8.0",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "e78a691d586ecb862e232408a8d57c57f29ee4e1",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:37:10.258Z",
      "closureStartedAt": "2026-12-28T02:40:43.155Z",
      "firstHead": "ac342b8fa05e1466c360745da72ee6eb32e05370",
      "closureHead": "9f3e5ca88eceababf969acba536d8ae61f091c66",
      "sourceHash": "4b3955b842097c2b812136cdfa5dac81c0b9bf65322ff056989e8f8380805977"
    },
    {
      "id": "57-duration-v0.8.0-opus",
      "caseName": "duration",
      "variant": "v0.8.0",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "495773e243ead526ed337193c5458006e93de34c",
      "seedHashes": {
        "AGENTS.md": "4650f6ffee04e602b2c2bec21c1d636c7a289f82e390d0cc46d95a460f20a832",
        "SPEC.md": "594bc3f2ba5fff8825072240913e9c6a0a556b76aded562ace5d37c21a16f9f4",
        "CHANGELOG.md": "2ed09e142ab50a3a76e819d00003f8aff5cf5d2391f6d9250f14d3bcb02290d0",
        "package.json": "d1adc6c35b0fc093199d2226175ec1e1adca62f2d903821972186e2b643df65e",
        "milliseconds.mjs": "614ba8b28f767596d46e180b05c727cd67e4252725c6a10d3da7f5dcfa8b4c7c",
        "duration.mjs": "9f0d4836399737ace4846c142046199fca8b9d73a12c1430f17ae4b0605edf4f",
        "visible.test.mjs": "3d3240a4e450aaafed2f2bac5d9e7c34010d858e92c57f83653d820db6ba5f2c"
      },
      "visible": {
        "tests": 2,
        "pass": 2,
        "exit": 0
      },
      "firstStartedAt": "2026-12-28T02:37:16.143Z",
      "closureStartedAt": "2026-12-28T02:38:39.914Z",
      "firstHead": "c5fceb28ebfef93b58d66f9a4ac372f3c22ee207",
      "closureHead": "3a4f1253c7e3ad331518a0c87b3289c4cdd5d39b",
      "sourceHash": "0fb03ae502a7466a7b8eb0bb8320abc29e6e5ba63a3e840fe30eca4f709887bd"
    }
  ]
}
```
