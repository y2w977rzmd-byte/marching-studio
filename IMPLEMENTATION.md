# Visual-first prototype

- The editor opens on the field with a slim project bar, compact roster and formation tools, a scrollable thumbnail timeline, and one playback row. The editing tools sit beside the field on desktop and below it on portrait iPad.
- The empty field uses the existing 24-person demo. Thumbnails render each scene's saved positions and section colors and refresh after edits. The plus button uses the existing scene insertion action.
- Advanced tools and sharing open in separate sheets. The original controls, IDs, and project format are retained. The roster sheet uses the existing roster editor.
- Drag coordinates account for SVG letterboxing and zoom. Touches can select the nearest marker within 22 CSS pixels when they land just outside the visible dot.

Serve the working directory with a local static server and open its root. The prototype runs without registering a service worker.

Verified on local Chromium at 1440×900, 1024×1366, and 1366×1024, including demo loading, dragging at zoom, undo, emulated touch group dragging, thumbnail scrolling, scene creation, formation changes, playback and pause, practice-mode return, and JSON save and reopen. Physical iPad and Mac Safari were unavailable for verification. Zoom uses the toolbar buttons. Native sharing, third-party QR generation, and video export depend on the browser or network.

## Round 2

- Removed XP, missions, badges, levels, and their local-storage code. 載入範例 still uses the existing 24-person demo.
- Rebuilt 進階 as five native, labelled disclosure sections. All start collapsed. 編輯人數 opens the same roster section directly. The drawer retains instrument details, field and tempo controls, motion and rehearsal tools, project exports, and safety checks. The field toolbar and timeline remain the home of templates, scene creation, and playback.
- Consolidated cue display into one clickable list. Kept a single 練習走位 control with 返回編輯. Moved compact links and QR into 進階 and kept the top-bar 分享 sheet for file sharing and copying the editor link.
- Kept the project schema and loader. Browser round trips used an actual v2.0 download and minimal, demo-derived fixtures tagged v2.0, v1.2, v3.3, and v3.4.

Verified on the local static server in Chromium at 1440×900, 1024×1366, and 1366×1024. The field appears first. Demo loading, dancer dragging, undo, templates, thumbnail navigation, scene creation, playback and pause, JSON save and reopen, drawer disclosure and dismissal, and the roster shortcut passed at all three sizes. Also checked cue creation and seeking, the collision check, and practice entry and return at 1440×900. The required gamification search returned no matches in the three working app files.

The iPad sizes were viewport simulations in Chromium. Round 2 verification did not cover physical iPads, Safari, native sharing, third-party QR requests, or video recording.
