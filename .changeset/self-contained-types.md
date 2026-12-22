---
"bitf": patch
---

Fix the type declarations for projects that do not have `type-fest` installed. They imported `Tagged` from `type-fest`, which bitf never listed as a dependency. The type is now part of bitf.
