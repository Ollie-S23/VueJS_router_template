const routes = [
    { path: '/', component: compName },
    { path: '/', component: compName, props: true }
];

const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes
});
