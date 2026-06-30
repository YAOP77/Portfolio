// eslint-disable-next-line @typescript-eslint/no-explicit-any
import { addCollection } from "@iconify/react";
import iconData from "@/lib/icon-data.json";

// Pre-register icon data locally so icons don't depend on Iconify CDN at runtime.
// Generated from @iconify-json/simple-icons and @iconify-json/logos (only used icons).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
addCollection(iconData.simpleIcons as any);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
addCollection(iconData.logos as any);
