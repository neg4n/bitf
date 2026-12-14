---
"bitf": patch
---

Build with rolldown. Runtime behavior is unchanged. The internal object types in the type declarations are now interfaces, and `InferBitflagsDefinitions` constrains its parameter with `BitflagsDefinitions<Record<string, number>>` instead of `BitflagsDefinitions<any>`.
