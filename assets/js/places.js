/**
 * NO PLAN ROUTE — Places Data Module
 * Loads and manages place/city/category data
 */

const PlacesData = {
    places: [],
    cities: [],
    categories: [],
    loaded: false,

    async load() {
        if (this.loaded) return;
        try {
            const [placesRes, citiesRes, catsRes] = await Promise.all([
                fetch('/assets/data/places.json'),
                fetch('/assets/data/cities.json'),
                fetch('/assets/data/categories.json')
            ]);
            this.places = await placesRes.json();
            this.cities = await citiesRes.json();
            this.categories = await catsRes.json();
            this.loaded = true;
        } catch (e) {
            console.error('Failed to load data:', e);
        }
    },

    getPlacesByCity(cityId) {
        return this.places.filter(p => p.city === cityId);
    },

    getPlacesByCategory(catId) {
        return this.places.filter(p => p.category === catId);
    },

    getCity(cityId) {
        return this.cities.find(c => c.id === cityId);
    },

    getCategory(catId) {
        return this.categories.find(c => c.id === catId);
    },

    search(query) {
        const q = query.toLowerCase();
        return this.places.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.desc.toLowerCase().includes(q) ||
            p.city.toLowerCase().includes(q)
        );
    },

    filter({ city, category, search }) {
        let results = [...this.places];
        if (city && city !== 'all') results = results.filter(p => p.city === city);
        if (category && category !== 'all') results = results.filter(p => p.category === category);
        if (search) {
            const q = search.toLowerCase();
            results = results.filter(p =>
                p.name.toLowerCase().includes(q) ||
                p.desc.toLowerCase().includes(q)
            );
        }
        return results;
    },

    getBookmarkIds() {
        try {
            return JSON.parse(localStorage.getItem('npr_bookmarks') || '[]');
        } catch { return []; }
    },

    toggleBookmark(placeId) {
        let ids = this.getBookmarkIds();
        if (ids.includes(placeId)) {
            ids = ids.filter(id => id !== placeId);
        } else {
            ids.push(placeId);
        }
        localStorage.setItem('npr_bookmarks', JSON.stringify(ids));
        return ids.includes(placeId);
    },

    isBookmarked(placeId) {
        return this.getBookmarkIds().includes(placeId);
    }
};

window.PlacesData = PlacesData;
