import { reactive, computed } from 'vue';

export const state = reactive({
  routes: [
    {
      id: 1,
      path: '/user-profiles',
      namespace: 'custom-api',
      version: 'v1',
      method: 'GET',
      associatedAction: 'fetch_user_meta_data',
      status: 'Active',
      requireAuth: true,
      permissionCallback: 'is_user_logged_in',
      params: [
        { name: 'user_id', type: 'INT' },
        { name: 'fields', type: 'STRING' }
      ],
      blocks: [
        { id: 1, type: 'trigger', title: 'Incoming Request', method: 'GET' },
        { id: 2, type: 'db', title: 'Get User Meta', description: 'Query wp_usermeta where user_id matches request param.' }
      ]
    },
    {
      id: 2,
      path: '/update-cart',
      namespace: 'custom-api',
      version: 'v1',
      method: 'POST',
      associatedAction: 'process_cart_items',
      status: 'Active',
      requireAuth: true,
      permissionCallback: 'is_user_logged_in',
      params: [],
      blocks: [
        { id: 1, type: 'trigger', title: 'Incoming Request', method: 'POST' }
      ]
    },
    {
      id: 3,
      path: '/debug-log',
      namespace: 'custom-api',
      version: 'v1',
      method: 'GET',
      associatedAction: 'N/A',
      status: 'Draft',
      requireAuth: false,
      permissionCallback: 'manage_options',
      params: [],
      blocks: [
        { id: 1, type: 'trigger', title: 'Incoming Request', method: 'GET' }
      ]
    }
  ],
  activeRouteId: 1,
});

export const activeRoute = computed(() => {
  return state.routes.find(r => r.id === state.activeRouteId) || state.routes[0];
});

export const setActiveRoute = (id) => {
  state.activeRouteId = id;
};

export const addRoute = () => {
  const newId = state.routes.length > 0 ? Math.max(...state.routes.map(r => r.id)) + 1 : 1;
  const newRoute = {
    id: newId,
    path: '/new-route',
    namespace: 'custom-api',
    version: 'v1',
    method: 'GET',
    associatedAction: 'new_action',
    status: 'Draft',
    requireAuth: false,
    permissionCallback: 'is_user_logged_in',
    params: [],
    blocks: [
      { id: 1, type: 'trigger', title: 'Incoming Request', method: 'GET' }
    ]
  };
  state.routes.push(newRoute);
  state.activeRouteId = newId;
};

export const deleteRoute = (id) => {
  const index = state.routes.findIndex(r => r.id === id);
  if (index !== -1) {
    state.routes.splice(index, 1);
    if (state.activeRouteId === id) {
      state.activeRouteId = state.routes.length > 0 ? state.routes[0].id : null;
    }
  }
};

export const addBlock = (type) => {
    if (!activeRoute.value) return;
    const newId = activeRoute.value.blocks.length > 0 ? Math.max(...activeRoute.value.blocks.map(b => b.id)) + 1 : 1;
    let newBlock = { id: newId, type };

    switch(type) {
        case 'db':
            newBlock.title = 'DB Query';
            newBlock.description = 'Perform a database operation.';
            break;
        case 'mail':
            newBlock.title = 'Send Email';
            newBlock.description = 'Send an email notification.';
            break;
        case 'script':
            newBlock.title = 'Custom Script';
            newBlock.description = 'Run custom JavaScript/PHP logic.';
            break;
        case 'output':
            newBlock.title = 'Response Output';
            newBlock.description = 'Return data to the client.';
            break;
    }

    activeRoute.value.blocks.push(newBlock);
};

export const removeBlock = (id) => {
    if (!activeRoute.value) return;
    const index = activeRoute.value.blocks.findIndex(b => b.id === id);
    if (index !== -1 && activeRoute.value.blocks[index].type !== 'trigger') {
        activeRoute.value.blocks.splice(index, 1);
    }
};
