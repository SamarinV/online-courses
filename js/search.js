class CoursesSearch {
	constructor(coursesFilter) {
		this.searchInput = document.getElementById('searchInput')
		this.searchButton = document.getElementById('searchButton')
		this.coursesFilter = coursesFilter
		this.searchTimeout = null
		this.DEBOUNCE_DELAY = 500
		this.init()
	}

	init() {
		this.setupEventListeners()
	}

	setupEventListeners() {
		this.searchInput.addEventListener('keyup', (e) => {
			if (e.key === 'Enter') {
				this.performSearchImmediate()
			}
		})

		this.searchButton.addEventListener('click', () => {
			this.performSearchImmediate()
		})

		this.searchInput.addEventListener('input', () => {
			this.performSearchWithDelay()
		})
	}

	performSearchWithDelay() {
		if (this.searchTimeout) {
			clearTimeout(this.searchTimeout)
		}

		this.searchTimeout = setTimeout(() => {
			this.performSearchImmediate()
		}, this.DEBOUNCE_DELAY)
	}

	performSearchImmediate() {
		const searchTerm = this.searchInput.value.trim()
		this.coursesFilter.setSearchTerm(searchTerm)
		if (this.searchTimeout) {
			clearTimeout(this.searchTimeout)
			this.searchTimeout = null
		}
	}

	performSearch() {
		this.performSearchImmediate()
	}
}
window.CoursesSearch = CoursesSearch
