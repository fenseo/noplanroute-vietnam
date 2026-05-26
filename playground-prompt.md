# GitLawb Playground — Prompt cho No Plan Route Nâng cấp

## Bước 1: Vào Playground

Mở: https://playground.gitlawb.com
Sign in với X (Twitter)

## Bước 2: Paste prompt này vào chat

---

Build a full-featured Vietnam travel map web app called "No Plan Route" — a decentralized travel guide for digital nomads and backpackers. Dark theme, mobile-first, PWA-ready.

## Pages (hash routing):

### 1. Landing Page (#/)
- Hero section with gradient dark background (#1a1028 to #0f0a1e), headline "Off the Tourist Path", subheadline about authentic Vietnam travel
- "Open Map" and "Browse Places" CTA buttons (sticky floating at bottom on mobile)
- "How it works" section: 3 cards (Explore Map → Get Local Tips → Travel Authentically)
- "Why I built this" storytelling section: personal story about spending months on a motorbike discovering hidden gems, frustration with tourist traps, building this for real travelers
- "What's inside" feature grid: 200+ verified places, 14 cities, real prices in EUR, zero tourist markup, Local AI assistant, offline-ready
- "Made for" section: 3 persona cards (Digital Nomad — needs wifi & workspace, Backpacker — budget-conscious explorer, Real Traveler — seeks authentic experiences)
- Testimonials section (placeholder design with avatar, quote, name)
- Pricing: Free map, Premium AI access (coming soon)
- Trust signals: "200+ places tested by the creator", "14 cities covered", "Real prices, no markup"
- Footer with links to Map, Browse, About, Privacy, Terms, Twitter/X

### 2. Map Page (#/map)
- Full-screen Leaflet map with CartoDB dark_all basemap
- Custom markers by category (emoji icons): 🏖️ Beaches, ☕ Cafes, 🏨 Accommodation, 🍜 Food, 💻 Workspaces, 🏛️ Culture, 🌿 Nature
- Filter bar at top: category chips + city dropdown (14 cities)
- Place detail card (slide-up bottom sheet): name, city, description, tip, rating (★), price range, "Show on map" button
- "MY LOCATION" geolocation button
- Search bar for place names
- Bookmark/save places (localStorage)
- Share button per place (copy link with hash)
- Zoom controls (+/-)

### 3. Browse Page (#/browse)
- City grid: 14 city cards with emoji, name, place count, top category
- Place list below: filterable cards with category, name, city, rating, price
- Category tab filter
- Rating filter (minimum stars)
- Sort: by rating, by name, by city

### 4. City Pages (#/city/:name)
- 14 cities: Hanoi, Ho Chi Minh, Da Nang, Hoi An, Hue, Nha Trang, Dalat, Quy Nhon, Phu Quoc, Can Tho, Ha Long, Sapa, Mui Ne, Cat Ba
- Each city page: overview paragraph, vibe description, top 5 places with cards, average costs (accommodation/food/transport), best season, digital nomad score (wifi: X/10, cost: X/10, community: X/10), embedded map centered on city, links to other cities

### 5. AI Chat Page (#/ai)
- Chat interface with dark theme
- Predefined prompt buttons: "Plan a 3-day trip to Da Nang", "Best cafes with fast wifi in Hanoi", "Budget for 1 month in Vietnam", "Hidden beaches near Quy Nhon"
- Chat message bubbles (user = right, AI = left)
- Typing indicator animation
- Note: "Powered by Local AI — ask anything about Vietnam"

### 6. About Page (#/about)
- Same content as landing page storytelling section
- Founder story
- Mission statement
- Contact/social links

### 7. Privacy Policy (#/privacy)
- Standard privacy policy text
- Data collection info (localStorage only, no accounts)
- Cookie policy
- GDPR compliance note

### 8. Terms of Service (#/terms)
- Usage terms
- Content disclaimer
- Limitation of liability

## Place Data (embed in JS):

```
cities = [
  { id: "hanoi", name: "Hanoi", emoji: "🏛️", places: 25 },
  { id: "ho-chi-minh", name: "Ho Chi Minh City", emoji: "🏙️", places: 30 },
  { id: "da-nang", name: "Da Nang", emoji: "🏖️", places: 20 },
  { id: "hoi-an", name: "Hoi An", emoji: "🏮", places: 15 },
  { id: "hue", name: "Hue", emoji: "🏯", places: 12 },
  { id: "nha-trang", name: "Nha Trang", emoji: "🌊", places: 15 },
  { id: "dalat", name: "Dalat", emoji: "🌸", places: 18 },
  { id: "quy-nhon", name: "Quy Nhon", emoji: "⛱️", places: 10 },
  { id: "phu-quoc", name: "Phu Quoc", emoji: "🌴", places: 15 },
  { id: "can-tho", name: "Can Tho", emoji: "🚣", places: 8 },
  { id: "ha-long", name: "Ha Long", emoji: "🏝️", places: 10 },
  { id: "sapa", name: "Sapa", emoji: "🏔️", places: 12 },
  { id: "mui-ne", name: "Mui Ne", emoji: "🏜️", places: 10 },
  { id: "cat-ba", name: "Cat Ba", emoji: "🐒", places: 8 }
]

categories = [
  { id: "beaches", emoji: "🏖️", label: "Beaches" },
  { id: "cafes", emoji: "☕", label: "Cafes" },
  { id: "accommodation", emoji: "🏨", label: "Stays" },
  { id: "food", emoji: "🍜", label: "Food" },
  { id: "workspaces", emoji: "💻", label: "Workspaces" },
  { id: "culture", emoji: "🏛️", label: "Culture" },
  { id: "nature", emoji: "🌿", label: "Nature" }
]
```

Sample places (embed 20+ across all cities):
```
places = [
  { id: 1, name: "Bai Xep Beach", city: "quy-nhon", category: "beaches", desc: "Hidden fishing village beach. Crystal water, zero crowds.", tip: "Bring sunscreen — UV is strong 11am-3pm", rating: 4.9, price: "Free", coords: [13.75, 109.2] },
  { id: 2, name: "The Workshop Coffee", city: "ho-chi-minh", category: "cafes", desc: "Industrial-chic workspace in District 1. Fast wifi, great espresso.", tip: "Order the egg coffee — it's their signature", rating: 4.7, price: "3-5€", coords: [10.78, 106.7] },
  { id: 3, name: "Ninetees Cafe", city: "hanoi", category: "cafes", desc: "Retro 90s Vietnamese cafe. Strong wifi, quiet upstairs.", tip: "Try the coconut coffee, best in the Old Quarter", rating: 4.8, price: "2-4€", coords: [21.03, 105.85] },
  { id: 4, name: "An Bang Beach", city: "hoi-an", category: "beaches", desc: "Clean sand, calm waves, beach bars with wifi.", tip: "Walk left from the main entrance for quieter spots", rating: 4.6, price: "Free", coords: [15.9, 108.35] },
  { id: 5, name: "Marble Mountains", city: "da-nang", category: "culture", desc: "Five limestone hills with caves, pagodas, and panoramic views.", tip: "Go early morning to avoid tour groups", rating: 4.5, price: "2€", coords: [16.0, 108.27] },
  { id: 6, name: "Bun Bo Hue O Phung", city: "hue", category: "food", desc: "Legendary bun bo hue. Rich broth, generous portions.", tip: "Ask for extra chili if you like it spicy", rating: 4.9, price: "1-2€", coords: [16.46, 107.6] },
  { id: 7, name: "Dreamers Cafe", city: "dalat", category: "workspaces", desc: "Mountain view coworking cafe. Fast fiber wifi, power outlets.", tip: "Get the window seat for the valley view", rating: 4.7, price: "2-4€", coords: [11.94, 108.44] },
  { id: 8, name: "Lan Ha Bay", city: "cat-ba", category: "nature", desc: "Quieter alternative to Ha Long Bay. Kayaking, floating villages.", tip: "Book a 2-day boat trip for the full experience", rating: 4.8, price: "15-30€", coords: [20.8, 107.05] },
  { id: 9, name: "Ta Van Village", city: "sapa", category: "nature", desc: "Terraced rice fields, homestays with local families.", tip: "Stay 2 nights minimum to explore the trails", rating: 4.6, price: "8-15€/night", coords: [22.33, 103.87] },
  { id: 10, name: "Cai Rang Floating Market", city: "can-tho", category: "culture", desc: "Mekong Delta's largest floating market. Dawn boat tours.", tip: "Arrive by 5am for the best experience", rating: 4.5, price: "5-10€", coords: [10.03, 105.78] },
  { id: 11, name: "Ong Dia Reef Beach", city: "mui-ne", category: "beaches", desc: "Windsurfing paradise. Strong winds, kite surfers everywhere.", tip: "Best wind conditions from November to April", rating: 4.4, price: "Free", coords: [10.93, 108.25] },
  { id: 12, name: "Vinpearl Cable Car", city: "nha-trang", category: "nature", desc: "World's longest over-sea cable car. Island theme park.", tip: "Go at sunset for incredible views", rating: 4.3, price: "10-15€", coords: [12.22, 109.2] },
  { id: 13, name: "Rang Beach", city: "phu-quoc", category: "beaches", desc: "Long Beach's quieter neighbor. Beach bars, hammocks, sunsets.", tip: "Stay for the sunset — best on the island", rating: 4.7, price: "Free", coords: [10.22, 103.96] },
  { id: 14, name: "Cong Caphe", city: "hanoi", category: "cafes", desc: "Military-themed Vietnamese coffee chain. Coconut coffee icon.", tip: "The yogurt coffee is underrated", rating: 4.5, price: "2-3€", coords: [21.03, 105.85] },
  { id: 15, name: "Son Tra Peninsula", city: "da-nang", category: "nature", desc: "Monkey mountain with Lady Buddha statue and jungle trails.", tip: "Rent a motorbike for the coastal road", rating: 4.6, price: "Free", coords: [16.1, 108.27] },
  { id: 16, name: "Madam Khanh Banh Mi", city: "hoi-an", category: "food", desc: "The legendary 'Banh Mi Queen'. Crispy bread, fresh herbs.", tip: "Go before 10am to avoid the queue", rating: 4.8, price: "1€", coords: [15.88, 108.33] },
  { id: 17, name: "Toong Coworking", city: "hanoi", category: "workspaces", desc: "Premium coworking space. Fast wifi, meeting rooms, coffee bar.", tip: "Day pass includes free coffee", rating: 4.6, price: "5-10€/day", coords: [21.03, 105.85] },
  { id: 18, name: "Cu Chi Tunnels", city: "ho-chi-minh", category: "culture", desc: "War history underground tunnel network. Guided tours available.", tip: "Take the less crowded Ben Duoc entrance", rating: 4.4, price: "3-5€", coords: [11.05, 106.5] },
  { id: 19, name: "Ha Long Bay Cruise", city: "ha-long", category: "nature", desc: "UNESCO limestone karst bay. Junk boat cruises, cave exploration.", tip: "Book 3-day/2-night for less touristy routes", rating: 4.7, price: "30-80€", coords: [20.9, 107.0] },
  { id: 20, name: "Lang Co Beach", city: "hue", category: "beaches", desc: "Lagoon beach between Hue and Da Nang. Mountains backdrop.", tip: "Stop here on the Hai Van Pass drive", rating: 4.5, price: "Free", coords: [16.22, 108.1] },
  { id: 21, name: "Bui Vien Walking Street", city: "ho-chi-minh", category: "food", desc: "Backpacker street. Cheap beer, street food, live music.", tip: "Try the banh trang nuong (Vietnamese pizza)", rating: 4.2, price: "1-3€", coords: [10.77, 106.69] },
  { id: 22, name: "Xuan Huong Lake", city: "dalat", category: "nature", desc: "Heart-shaped lake in city center. Pedal boats, cherry blossoms.", tip: "Rent a bike and cycle around the lake", rating: 4.4, price: "Free", coords: [11.94, 108.43] },
  { id: 23, name: "Hue Imperial Citadel", city: "hue", category: "culture", desc: "UNESCO World Heritage Nguyen Dynasty palace complex.", tip: "Hire a guide — the history is incredible", rating: 4.7, price: "5€", coords: [16.47, 107.58] },
  { id: 24, name: "Tam Coc Boat Ride", city: "hanoi", category: "nature", desc: "Ha Long Bay on land. Rowboat through limestone caves and rice paddies.", tip: "Visit May-June for golden rice fields", rating: 4.6, price: "5-8€", coords: [20.22, 105.9] }
]
```

## Design Requirements:
- Dark theme: bg #1a1028, cards #251a35, accent #8b5cf6 purple, accent2 #22d3ee cyan
- Font: Inter for body, JetBrains Mono for code/prices
- Mobile-first: bottom nav (Map, Browse, AI, About), responsive grid
- Animations: smooth page transitions, card hover effects, loading shimmer
- CSS-only phone mockups for screenshots (no external images)
- All data embedded in JS (no external API calls)
- PWA: manifest.json, service worker for offline caching
- SEO: proper meta tags, JSON-LD WebApplication schema, Open Graph, sitemap.xml
- Hash-based routing (SPA): #/map, #/browse, #/city/hanoi, #/ai, #/about, #/privacy, #/terms

## Key Features to Stand Out:
1. Floating "Open Map" CTA button visible on all pages
2. Shareable place links: #/map?place=1
3. Bookmark places (localStorage)
4. Time-aware greeting ("Good morning/afternoon/evening")
5. Digital nomad score per city (wifi, cost, community — each /10)
6. Price transparency: all prices in EUR range
7. Practical tips per place (not generic tourist advice)
8. Category emoji icons for visual scanning
9. "Near me" geolocation filter
10. Smooth bottom-sheet place details on map page

---

## Bước 3: Review & iterate

Sau khi AI generate xong, review preview và request changes:
- "Add more places to Hanoi"
- "Make the map markers cluster when zoomed out"
- "Add a dark/light theme toggle"
- "Improve the AI chat with typing animation"
- "Add breadcrumbs to city pages"

## Bước 4: Publish

Khi hài lòng → bấm Publish → nhận URL `your-app-name.gitlawb.app`
