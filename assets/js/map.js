/**
 * NO PLAN ROUTE — Map Module
 * Leaflet map with CartoDB dark basemap, markers, filters
 */

(function() {
    'use strict';

    // Map config
    const MAP_CENTER = [14.0583, 108.2772]; // Vietnam center
    const MAP_ZOOM = 6;
    const TILE_URL = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    const TILE_ATTR = '&copy; OpenStreetMap &copy; CARTO';

    let map, markersLayer, allMarkers = [];
    let currentFilter = { city: 'all', category: 'all', search: '' };
    let selectedPlaceId = null;

    // Initialize map
    function initMap() {
        map = L.map('map', {
            center: MAP_CENTER,
            zoom: MAP_ZOOM,
            zoomControl: true,
            attributionControl: true
        });

        L.tileLayer(TILE_URL, {
            attribution: TILE_ATTR,
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(map);

        // Position zoom control
        map.zoomControl.setPosition('bottomleft');

        markersLayer = L.layerGroup().addTo(map);
    }

    // Create custom emoji marker
    function createMarker(place) {
        const cat = PlacesData.getCategory(place.category);
        const emoji = cat ? cat.emoji : '📍';

        const icon = L.divIcon({
            className: 'custom-marker',
            html: `<div style="font-size:1.6rem;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.5));cursor:pointer;">${emoji}</div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        });

        const marker = L.marker([place.lat, place.lng], { icon })
            .on('click', () => openPlaceSheet(place));

        marker._placeId = place.id;
        marker._city = place.city;
        marker._category = place.category;

        return marker;
    }

    // Render markers
    function renderMarkers(places) {
        markersLayer.clearLayers();
        allMarkers = [];

        places.forEach(place => {
            const marker = createMarker(place);
            allMarkers.push(marker);
            markersLayer.addLayer(marker);
        });
    }

    // Filter markers
    function filterMarkers() {
        const filtered = PlacesData.filter(currentFilter);
        renderMarkers(filtered);
        updateResultCount(filtered.length);
    }

    // Open place detail sheet
    function openPlaceSheet(place) {
        selectedPlaceId = place.id;
        const cat = PlacesData.getCategory(place.category);
        const city = PlacesData.getCity(place.city);

        document.getElementById('sheetEmoji').textContent = cat ? cat.emoji : '📍';
        document.getElementById('sheetTitle').textContent = place.name;
        document.getElementById('sheetLocation').textContent = city ? `${city.name}, Vietnam` : place.city;
        document.getElementById('sheetDesc').textContent = place.desc;
        document.getElementById('sheetRating').textContent = `★ ${place.rating}`;
        document.getElementById('sheetPrice').textContent = place.price || 'Free';
        document.getElementById('sheetCategory').textContent = cat ? cat.name : place.category;

        const tipEl = document.getElementById('sheetTip');
        if (place.tip) {
            tipEl.textContent = `💡 ${place.tip}`;
            tipEl.style.display = 'block';
        } else {
            tipEl.style.display = 'none';
        }

        // Update bookmark button
        const bookmarkBtn = document.getElementById('sheetBookmark');
        bookmarkBtn.textContent = PlacesData.isBookmarked(place.id) ? '✓ Saved' : 'Save';

        document.getElementById('placeSheet').classList.add('open');
        document.getElementById('placeSheet').scrollTop = 0;

        // Center map on place
        map.flyTo([place.lat, place.lng], 14, { duration: 0.8 });

        // Update URL hash
        window.location.hash = `#/map?place=${place.id}`;
    }

    // Close place sheet
    function closePlaceSheet() {
        document.getElementById('placeSheet').classList.remove('open');
        selectedPlaceId = null;
        window.location.hash = '#/map';
    }

    // Init category chips
    function initCategoryChips() {
        const container = document.getElementById('categoryChips');
        if (!container) return;

        // All chip
        const allChip = document.createElement('button');
        allChip.className = 'map-chip active';
        allChip.textContent = 'All';
        allChip.dataset.category = 'all';
        allChip.addEventListener('click', () => setCategory('all'));
        container.appendChild(allChip);

        PlacesData.categories.forEach(cat => {
            const chip = document.createElement('button');
            chip.className = 'map-chip';
            chip.textContent = `${cat.emoji} ${cat.name}`;
            chip.dataset.category = cat.id;
            chip.addEventListener('click', () => setCategory(cat.id));
            container.appendChild(chip);
        });
    }

    // Init city select
    function initCitySelect() {
        const select = document.getElementById('citySelect');
        if (!select) return;

        PlacesData.cities.forEach(city => {
            const opt = document.createElement('option');
            opt.value = city.id;
            opt.textContent = `${city.emoji} ${city.name} (${city.places_count})`;
            select.appendChild(opt);
        });

        select.addEventListener('change', () => {
            currentFilter.city = select.value;
            filterMarkers();

            // Fly to city
            if (select.value !== 'all') {
                const city = PlacesData.getCity(select.value);
                if (city) {
                    map.flyTo([city.lat, city.lng], 12, { duration: 0.8 });
                }
            } else {
                map.flyTo(MAP_CENTER, MAP_ZOOM, { duration: 0.8 });
            }
        });
    }

    // Set active category
    function setCategory(catId) {
        currentFilter.category = catId;

        document.querySelectorAll('.map-chip').forEach(chip => {
            chip.classList.toggle('active', chip.dataset.category === catId);
        });

        filterMarkers();
    }

    // Search handler
    function initSearch() {
        const input = document.getElementById('mapSearch');
        if (!input) return;

        let debounceTimer;
        input.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                currentFilter.search = input.value.trim();
                filterMarkers();
            }, 200);
        });
    }

    // Geolocation
    function initGeolocation() {
        const btn = document.getElementById('locateBtn');
        if (!btn) return;

        btn.addEventListener('click', () => {
            if (!navigator.geolocation) {
                showToast('Geolocation not supported');
                return;
            }

            btn.textContent = '⏳';
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    map.flyTo([latitude, longitude], 13, { duration: 1 });

                    // Add user location marker
                    L.circleMarker([latitude, longitude], {
                        radius: 8,
                        fillColor: '#10b981',
                        fillOpacity: 0.8,
                        color: '#fff',
                        weight: 2
                    }).addTo(map).bindPopup('You are here');

                    btn.textContent = '📍';
                    showToast('Showing your location');
                },
                (err) => {
                    btn.textContent = '📍';
                    showToast('Could not get location');
                },
                { enableHighAccuracy: true, timeout: 10000 }
            );
        });
    }

    // Bookmark handler
    function initBookmark() {
        const btn = document.getElementById('sheetBookmark');
        if (!btn) return;

        btn.addEventListener('click', () => {
            if (!selectedPlaceId) return;
            const isNowBookmarked = PlacesData.toggleBookmark(selectedPlaceId);
            btn.textContent = isNowBookmarked ? '✓ Saved' : 'Save';
            showToast(isNowBookmarked ? 'Place saved!' : 'Removed from saved');
        });
    }

    // Share handler
    function initShare() {
        const btn = document.getElementById('sheetShare');
        if (!btn) return;

        btn.addEventListener('click', () => {
            if (!selectedPlaceId) return;
            const url = `${window.location.origin}/map?place=${selectedPlaceId}`;

            if (navigator.clipboard) {
                navigator.clipboard.writeText(url).then(() => {
                    showToast('Link copied to clipboard!');
                });
            } else {
                // Fallback
                const input = document.createElement('input');
                input.value = url;
                document.body.appendChild(input);
                input.select();
                document.execCommand('copy');
                document.body.removeChild(input);
                showToast('Link copied!');
            }
        });
    }

    // Close sheet
    function initSheetClose() {
        document.getElementById('sheetClose')?.addEventListener('click', closePlaceSheet);
        document.getElementById('placeSheet')?.addEventListener('click', (e) => {
            if (e.target === e.currentTarget) closePlaceSheet();
        });
    }

    // Greeting based on time
    function initGreeting() {
        const greetingEl = document.getElementById('greeting');
        const textEl = document.getElementById('greetingText');
        const closeBtn = document.getElementById('greetingClose');

        if (!greetingEl || !textEl) return;

        const hour = new Date().getHours();
        let greeting = 'Good evening';
        if (hour < 12) greeting = 'Good morning';
        else if (hour < 18) greeting = 'Good afternoon';

        textEl.textContent = `${greeting} 🌏 Welcome to No Plan Route`;

        // Auto-hide after 5s
        setTimeout(() => {
            greetingEl.classList.add('hidden');
        }, 5000);

        closeBtn?.addEventListener('click', () => {
            greetingEl.classList.add('hidden');
        });
    }

    // Update result count (for debugging, could show in UI)
    function updateResultCount(count) {
        // Could show as a badge on filter
    }

    // Toast notification
    function showToast(message) {
        let toast = document.querySelector('.toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast';
            document.body.appendChild(toast);
        }

        toast.textContent = message;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Handle deep link: #/map?place=123
    function handleDeepLink() {
        const hash = window.location.hash;
        const match = hash.match(/place=(\d+)/);
        if (match) {
            const placeId = parseInt(match[1]);
            const place = PlacesData.places.find(p => p.id === placeId);
            if (place) {
                setTimeout(() => openPlaceSheet(place), 500);
            }
        }
    }

    // Handle hash city: #/map?city=da-nang
    function handleCityDeepLink() {
        const hash = window.location.hash;
        const match = hash.match(/city=([a-z-]+)/);
        if (match) {
            const cityId = match[1];
            const city = PlacesData.getCity(cityId);
            if (city) {
                currentFilter.city = cityId;
                const select = document.getElementById('citySelect');
                if (select) select.value = cityId;
                map.flyTo([city.lat, city.lng], 12, { duration: 0 });
                filterMarkers();
            }
        }
    }

    // Main init
    async function init() {
        await PlacesData.load();

        initMap();
        initCategoryChips();
        initCitySelect();
        initSearch();
        initGeolocation();
        initBookmark();
        initShare();
        initSheetClose();
        initGreeting();

        // Render all places
        renderMarkers(PlacesData.places);

        // Handle deep links
        handleDeepLink();
        handleCityDeepLink();
    }

    // Start when DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
