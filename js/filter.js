class CoursesFilter {
	constructor() {
		this.currentFilter = 'all'
		this.filterButtons = document.querySelectorAll('.filter__button')
		this.coursesGrid = document.getElementById('coursesGrid')
		this.searchTerm = ''
		this.searchInput = document.getElementById('searchInput')
		this.mobileFilter = document.getElementById('mobileFilter')
		this.init()
	}

	init() {
		this.setupEventListeners()
	}

	setupEventListeners() {
		this.filterButtons.forEach((button) => {
			button.addEventListener('click', (e) => {
				this.handleFilterClick(e.target)
				if (this.mobileFilter) {
					this.mobileFilter.value = e.target.getAttribute('data-filter')
				}
			})
		})

		if (this.mobileFilter) {
			this.mobileFilter.addEventListener('change', (e) => {
				this.handleMobileFilterChange(e.target.value)
			})
		}
	}

	handleFilterClick(button) {
		this.filterButtons.forEach((btn) => btn.classList.remove('filter__button_active'))
		button.classList.add('filter__button_active')
		button.style.transform = 'scale(0.95)'
		setTimeout(() => {
			button.style.transform = ''
		}, 150)

		const filter = button.getAttribute('data-filter')
		this.applyFilter(filter)
	}

	handleMobileFilterChange(value) {
		this.currentFilter = value
		this.filterButtons.forEach((btn) => {
			btn.classList.remove('filter__button_active')
			if (btn.getAttribute('data-filter') === value) {
				btn.classList.add('filter__button_active')
			}
		})
		this.renderFilteredCourses()
	}

	applyFilter(filter) {
		this.currentFilter = filter
		this.renderFilteredCourses()
	}

	setSearchTerm(term) {
		this.searchTerm = term.toLowerCase().trim()
		this.renderFilteredCourses()
	}

	getFilteredCourses() {
		let filteredCourses = COURSES_DATA
		if (this.currentFilter !== 'all') {
			filteredCourses = filteredCourses.filter((course) => {
				const matches = course.category === this.currentFilter
				return matches
			})
		}

		if (this.searchTerm) {
			filteredCourses = filteredCourses.filter((course) => {
				const matches = course.title.toLowerCase().includes(this.searchTerm)
				return matches
			})
		}
		return filteredCourses
	}

	renderFilteredCourses() {
		this.coursesGrid.innerHTML = ''

		const coursesToRender = this.getFilteredCourses()

		if (coursesToRender.length === 0) {
			const noResultsMessage = document.getElementById('noResultsMessage')
			if (noResultsMessage) {
				noResultsMessage.style.display = 'block'
				noResultsMessage.classList.add('courses__empty_visible')
			}
			return
		}

		const noResultsMessage = document.getElementById('noResultsMessage')
		if (noResultsMessage) {
			noResultsMessage.style.display = 'none'
			noResultsMessage.classList.remove('courses__empty_visible')
		}

		coursesToRender.forEach((course, index) => {
			const courseElement = this.createCourseElement(course, index)
			this.coursesGrid.appendChild(courseElement)
		})
	}

	createCourseElement(course, index) {
		const courseElement = document.createElement('article')
		courseElement.className = 'course-card'
		courseElement.setAttribute('data-id', course.id)
		const category = CATEGORY_NAMES[course.category] || course.category

		courseElement.innerHTML = `
            <div class="course-card__content">
				<img src="images/image${course.id}.jpg" alt="${course.title}" class="course-card__image" />

				<div class="course-card__description">
					<div class="course-card__category course-card__category_${course.category}">${category}</div>
					<h3 class="course-card__title">${course.title}</h3>
					<div class="course-card__price">${course.price}</div>
					<div class="course-card__author">${course.author}</div>
				</div>
            </div>
        `
		courseElement.style.animationDelay = `${index * 0.1}s`
		this.addCardHoverEffects(courseElement)

		return courseElement
	}

	addCardHoverEffects(card) {
		const header = card.querySelector('.course-card__header')

		card.addEventListener('mouseenter', () => {
			if (header) {
				header.style.transform = 'scaleX(1.05)'
			}
		})

		card.addEventListener('mouseleave', () => {
			if (header) {
				header.style.transform = ''
			}
		})
	}
}

window.CoursesFilter = CoursesFilter
