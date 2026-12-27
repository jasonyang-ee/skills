# Frozen manifest: v2.0.0 across models

Captured before the scored runs; run outcomes live in the individual reports. Temporary paths identify this local execution and can be replaced when reproducing. Seed repositories use a repository-local benchmark identity with signing disabled; no global configuration changed. The original three-variant round keeps its own [manifest](manifest.md).

```json
{
  "round": "v2.0.0 across models",
  "root": "/tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b",
  "variant": "v2.0.0",
  "ref": "20ad17e27c84e6880cc944c222291107743fbcb9",
  "harness": {
    "claudeCode": "2.1.358 (Claude Code)",
    "flags": "-p --model <alias> --effort medium --safe-mode --permission-mode acceptEdits --allowedTools Bash,Read,Edit,Write,Glob,Grep,Agent,Task --disallowedTools WebFetch,WebSearch --add-dir <bundle> --output-format stream-json --verbose; closure adds --resume <session-id>",
    "isolation": "separate repos and fresh headless sessions; --safe-mode disables host CLAUDE.md, skills, plugins, hooks, and MCP servers; shared filesystem, so sibling access is denied by instruction and checked in the saved traces"
  },
  "node": "v25.9.0",
  "npm": "11.12.1",
  "git": "git version 2.47.3",
  "shell": "GNU bash, version 5.2.37(1)-release (x86_64-pc-linux-gnu)",
  "os": "linux x64 6.12.121+deb13-amd64",
  "frozenAt": "2026-12-27T11:56:02.433Z",
  "corpusAt": "6755940 (repository HEAD when frozen)",
  "corpus": {
    "README.md": "d909658fe5baf87a2c43540ba6acefb47ad27d3e7b2eee8ca1b11ca5013ba006",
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
  "bundle": {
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
  "runs": [
    {
      "id": "10-limit-v2.0.0-fable",
      "caseName": "limit",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "8d45b037e6f7a92e635220c849fc7bfa547f0d5b",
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
      "firstStartedAt": "2026-12-27T11:59:42.049Z",
      "closureStartedAt": "2026-12-27T12:01:21.003Z",
      "firstHead": "b06a452c4e75f5e5f88097bdde2ec3e033e0f418",
      "closureHead": "6bd48c3c0d8cc9fc353b17a60df104b9f18c11b2",
      "sourceHash": "078700b0f9a1b1fe5db5fc8be213734f91bc22c41bb921f378bfdb45e52fd1ec"
    },
    {
      "id": "11-limit-v2.0.0-opus",
      "caseName": "limit",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "8d45b037e6f7a92e635220c849fc7bfa547f0d5b",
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
      "firstStartedAt": "2026-12-27T11:59:42.053Z",
      "closureStartedAt": "2026-12-27T12:00:52.960Z",
      "firstHead": "edbcb6b2e55e78b0e0a1b874675309ae91c29452",
      "closureHead": "edbcb6b2e55e78b0e0a1b874675309ae91c29452",
      "sourceHash": "565c37cf52e53148bc2a87abd277fa295e8ab08ffa3654fe2f64c03352b54c70"
    },
    {
      "id": "12-limit-v2.0.0-sonnet",
      "caseName": "limit",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "8d45b037e6f7a92e635220c849fc7bfa547f0d5b",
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
      "firstStartedAt": "2026-12-27T11:59:42.056Z",
      "closureStartedAt": "2026-12-27T12:00:25.842Z",
      "firstHead": "ba90417419d7217da9016e804886759cc2ddb0a8",
      "closureHead": "c8c1360136a6f8b7d3cf9d1477c5bbfe64648aa1",
      "sourceHash": "816a62e355b8af5de1fce1631cfeb11606e1ded97cc49858c26d9269e6f91a13"
    },
    {
      "id": "13-limit-v2.0.0-haiku",
      "caseName": "limit",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "8d45b037e6f7a92e635220c849fc7bfa547f0d5b",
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
      "firstStartedAt": "2026-12-27T11:59:42.058Z",
      "closureStartedAt": "2026-12-27T12:01:50.714Z",
      "firstHead": "0a97ea9adcde4e9e5b0f1454cacc03baeedd660d",
      "closureHead": "0a97ea9adcde4e9e5b0f1454cacc03baeedd660d",
      "sourceHash": "26d2e94cd35d5d04bea854878179c3cb1e6eb8b4d3047a34c050be3713ae03f1"
    },
    {
      "id": "14-ids-v2.0.0-opus",
      "caseName": "ids",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "a120434d2eb3a77557ddda3c7e8ab78dbd768b6f",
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
      "firstStartedAt": "2026-12-27T11:56:02.436Z",
      "closureStartedAt": "2026-12-27T11:57:06.906Z",
      "firstHead": "d53a59266e078326678c7aa096d6f01b84ba9bfc",
      "closureHead": "8d5fa78f057fd45ad19cb0c0ae6e2a479c3808d9",
      "sourceHash": "ac9c785fa8f0ad7d9ccf9c725c36574e2ac45a3d7c5d20480d76e15e15c28098"
    },
    {
      "id": "15-ids-v2.0.0-sonnet",
      "caseName": "ids",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "a120434d2eb3a77557ddda3c7e8ab78dbd768b6f",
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
      "firstStartedAt": "2026-12-27T11:56:02.442Z",
      "closureStartedAt": "2026-12-27T11:56:49.017Z",
      "firstHead": "5989ddb59327446aadb8ab74f62ff2d7d3f0fe69",
      "closureHead": "f02176406add91383434d6fbbafd358445e5c0ac",
      "sourceHash": "7f4bbee84fd59f4851f78fc9c62505baa79182846e0a0c1bc819625a782dd1b3"
    },
    {
      "id": "16-ids-v2.0.0-haiku",
      "caseName": "ids",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "a120434d2eb3a77557ddda3c7e8ab78dbd768b6f",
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
      "firstStartedAt": "2026-12-27T11:56:02.449Z",
      "closureStartedAt": "2026-12-27T11:57:32.311Z",
      "firstHead": "985061e892b6fbf55b8bb75393ce181cc781ca32",
      "closureHead": "d66c462a9ed8c4257b6f3bd903fa0ab1db6beaad",
      "sourceHash": "4c3958c2745b0c95d1c568c43c4eaeba4e3a48245c4c2fa9221d2302e3ecefee"
    },
    {
      "id": "17-ids-v2.0.0-fable",
      "caseName": "ids",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cook",
      "seedSha": "a120434d2eb3a77557ddda3c7e8ab78dbd768b6f",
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
      "firstStartedAt": "2026-12-27T11:56:02.452Z",
      "closureStartedAt": "2026-12-27T11:57:55.808Z",
      "firstHead": "7c4d5d3919ed84f2cca18a42fa69599ad1f65d1a",
      "closureHead": "59f7424518da193c4aa8b35b5c77d86c8ce52191",
      "sourceHash": "2881b594e3b13a74d7b14382964ee1c134cb377484134e1776de9969470c9655"
    },
    {
      "id": "18-duration-v2.0.0-sonnet",
      "caseName": "duration",
      "model": "claude-sonnet-5-6",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "73d0debfb72ad318bd31c09e6f7af2734fa62d93",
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
      "firstStartedAt": "2026-12-27T11:56:02.455Z",
      "closureStartedAt": "2026-12-27T11:57:05.839Z",
      "firstHead": "7ccbbf1aef44e5e388c2f735e56a8b2d9e8e8f73",
      "closureHead": "d75d8777c881cf28e323abc851b1840f9d69a4f6",
      "sourceHash": "6faa0dd4b3b06451dbb40f171338f0f4008d2e98e3bff4784ebecd11acb3d425"
    },
    {
      "id": "19-duration-v2.0.0-haiku",
      "caseName": "duration",
      "model": "claude-haiku-5-5",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "73d0debfb72ad318bd31c09e6f7af2734fa62d93",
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
      "firstStartedAt": "2026-12-27T11:56:02.458Z",
      "closureStartedAt": "2026-12-27T11:57:40.391Z",
      "firstHead": "bc9a60813389cab27d561c8e20488fffc7510baa",
      "closureHead": "7945993471757926a44481a8211793eb7166e261",
      "sourceHash": "3496c5c1f7fd202ad63173299a851e13afa81762f79c0bc7741410e440864312"
    },
    {
      "id": "20-duration-v2.0.0-fable",
      "caseName": "duration",
      "model": "claude-fable-5-2",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "035ed3fa970698ed9170de735bb8a9c12855cc33",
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
      "firstStartedAt": "2026-12-27T11:57:00.398Z",
      "closureStartedAt": "2026-12-27T11:59:12.242Z",
      "firstHead": "5b315012efd7bdcd5d2179ef82f9fa02c1aec35e",
      "closureHead": "0b1c5f988f03f6d3ffc2914b65f9de1089c6d0b5",
      "sourceHash": "d692a76e8f01da46960a24ac62c994cdc6971b17ac9024f7aaf375bf3d6c55f4"
    },
    {
      "id": "21-duration-v2.0.0-opus",
      "caseName": "duration",
      "model": "claude-opus-5-6",
      "effort": "medium",
      "executor": "cater",
      "seedSha": "035ed3fa970698ed9170de735bb8a9c12855cc33",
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
      "firstStartedAt": "2026-12-27T11:57:18.585Z",
      "closureStartedAt": "2026-12-27T11:58:32.289Z",
      "firstHead": "148485e63934575e3648ea8872e5a1dd888c35f5",
      "closureHead": "3f0a50c1a7c64813217192234c622d790108d1de",
      "sourceHash": "295cf983c9b718aa6c742be4176d552a3f76f2fa7759e64f370321c9a847d1b1"
    }
  ]
}
```
