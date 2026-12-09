import { printTaggedLinks, VIDEOS } from "../src/lib/videos";

const text = printTaggedLinks();
console.log(text || `No videos in the registry (${VIDEOS.length}).`);
