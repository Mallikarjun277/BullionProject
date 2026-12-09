import Login from './components/login/login.vue';
import Landing from './components/landing/landing.vue';
import Bill from './components/bill/bill.vue';
import StockEntry from './components/stock-entry/stock-entry.vue';
import Search from './components/search/search.vue';
import AuditReport from './components/audit-report/audit-report.vue';
import BillInvoice from './components/invoice/bill-invoice.vue';
import {createRouter, createWebHistory} from 'vue-router';

const routes = [
    {
      path: '/login',
      name: 'Bullion Login',
      meta: {title: 'Bullion Login', requiresAuth: false},
      component: Login,
    },
    {
        path: '/home',
        name: 'Home Page',
        meta: {title: 'Home', requiresAuth: true},
        component: Landing,
    },
    {
        path: '/bill',
        name: 'Billing',
        meta: {title: 'Billing', requiresAuth: true},
        component: Bill,
    },
    {
        path: '/stock',
        name: 'Stock Entry',
        meta: {title: 'Stock Entry', requiresAuth: true},
        component: StockEntry,
    },
    {
        path: '/search',
        name: 'Search',
        meta: {title: 'Search', requiresAuth: true},
        component: Search,
    },
    {
        path: '/audit',
        name: 'Audit Report',
        meta: {title: 'Audit Report', requiresAuth: true},
        component: AuditReport,
    },
    {
        path: '/invoice',
        name: 'Invoice',
        meta: {title: 'Invoice', requiresAuth: true},
        component: BillInvoice,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: {name: 'Home Page'},
    }
];

const router = createRouter({
    routes,
    history: createWebHistory(),
});

function isAuthenticated() {
    const returnVal = sessionStorage.getItem('isUserLoggedIn') === 'true';
    return returnVal;
}

router.beforeEach((to, from, next) => {
    if (to.matched.some((record) => record.meta.requiresAuth)) {
        if (isAuthenticated()) {
            next()
        } else {
            next('/login')
        }
    } else {
       next();
    }
});

export {router};
