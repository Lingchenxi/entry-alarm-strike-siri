// Alarm on strike: replaced by the phone, specific scene, one line.
// Sixteen candidates were written and compared this round; this one landed fastest.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "You set me for 6:30, then whispered \"hey Siri, wake me at seven\" right in front of me, so this morning I let your new favourite handle it." + "\n");
// Edit beta this session: final line locked after candidate comparison.
