# WellNesst — App Map & Roadmap (v1)

## 1. Purpose
A calm, low-pressure family wellness toolkit bridging adults' and children's reading/audio, children's nature packs, a family activity random generator with filters, and wellness tools and strategies for all ages.

- **Avoids (v1):** Streaks, guilt, "fixing" language, complex accounts, and public feeds.

## 2. Screen Map & User Flow
1. **First-Time Tutorial Screen**
   - Gentle walkthrough of how the toolkit works
   - **"Do not show again"** toggle (saved in `localStorage`)
2. **Starter / Welcome Screen**
   - WellNesst logo + tagline
   - **"Press to enter"** button
3. **Profile Screen**
   - Add profile (adults, teens, children)
   - Age options
   - Choose avatar
   - Choose **Guide Family** (for all ages)
4. **Nesst Hub**
   - 4-tile entry using soft pastel surfaces:
     - **The Calm Nesst** — `#E7EFE6` (Meditation, sleep & regulation)
     - **The Creative Nesst** — `#F5EFE0` (Music, art & imagination)
     - **The Connected Nesst** — `#E4ECF2` (Family, friendships & relationships)
     - **The Growing Nesst** — `#F3E6E5` (Learning, confidence & self-discovery)
5. **Reading & Listening (Adult Companion Shelf)**
   - Flagship: *The Forest We Carry* + 5 pairings
   - Drawer tabs: **Read / Listen**, **Meditation**, **Family Check-In**
6. **Pack / Drawer View**
   - Song, guided meditation, and opt-out family activity in one place
7. **Activity Random Generator** *(linked from Hub / Check-In)*
   - Low-pressure random family activity picker with age/energy/time filters

## 3. Feature Priority (MoSCoW)
- **Must-have (v1):**
  - Static / mobile-first shelf UI
  - Audio playback with drone / stem support
  - Opt-out check-in prompts
  - Design tokens: *Fraunces* + *Plus Jakarta Sans* and WellNesst pastel palette
- **Should-have (v1.1):**
  - Per-pack bridge links between adult and kids' versions
  - Saved favourites
- **Could-have (v2):**
  - Word-search generator port
  - Printable activity sheets
- **Won't-have (v1):**
  - Complex accounts
  - Public feeds
  - Streak counters

## 4. Phased Roadmap
- **Now:** Lock page map + reuse list; keep GitHub Pages prototype clean.
- **Next:** Port proven Boppa Family audio/activity modules into the new shelf structure.
- **Later:** Expand packs, community tie-ins, and any store/packaging updates.
