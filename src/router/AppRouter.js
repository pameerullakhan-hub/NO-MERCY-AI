export class AppRouter {
    constructor(container, routes, store) {
        this.container = container;
        this.routes = routes;
        this.store = store;
        this.currentView = null;

        // Listen for route changes
        window.addEventListener('hashchange', () => this.handleRoute());
        
        // Add navigation links listeners
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const routeName = link.getAttribute('href').slice(1);
                this.navigate(routeName);
            });
        });

        // Add logo navigation
        const logo = document.getElementById('nav-logo');
        if (logo) {
            logo.addEventListener('click', () => {
                this.navigate('landing');
            });
        }
    }

    init() {
        this.handleRoute();
    }

    navigate(routeName) {
        window.location.hash = `#${routeName}`;
    }

    async handleRoute() {
        const hash = window.location.hash.slice(1) || 'landing';
        const ViewClass = this.routes[hash] || this.routes['landing'];

        // Highlight active navbar link
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            const route = link.getAttribute('href').slice(1);
            if (route === hash) {
                link.className = "text-sm font-semibold text-primary transition-colors";
            } else {
                link.className = "text-sm font-medium hover:text-primary transition-colors text-on-surface/80";
            }
        });

        // Animation transition: fade out
        if (this.currentView) {
            this.container.style.transition = 'opacity 0.15s ease-out';
            this.container.style.opacity = '0';
            await new Promise(resolve => setTimeout(resolve, 150));
            this.currentView.unmount();
        }

        // Instantiate and render new view
        this.currentView = new ViewClass(this.container, this.store, this);
        this.container.innerHTML = '';
        this.currentView.render();
        this.currentView.mount();

        // Animation transition: fade in
        this.container.style.transition = 'opacity 0.25s ease-in';
        this.container.style.opacity = '1';
    }
}
