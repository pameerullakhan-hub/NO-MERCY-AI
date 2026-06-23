export class BaseView {
    constructor(container, store, router) {
        this.container = container;
        this.store = store;
        this.router = router;
    }

    // Generate and inject HTML content
    render() {
        this.container.innerHTML = ``;
    }

    // Executed after content is mounted in DOM (e.g. adding listeners)
    mount() {}

    // Executed before mounting a new view (e.g. removing listeners or intervals)
    unmount() {}
}
