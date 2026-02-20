export function generateRegisterRestRoute(route) {
    if (!route) return '';

    const namespace = `${route.namespace}/${route.version}`;
    const path = route.path;
    const methods = route.method;
    const callback = route.associatedAction;

    let args = `[\n        'methods' => '${methods}',\n        'callback' => '${callback}',`;

    if (route.requireAuth) {
        args += `\n        'permission_callback' => '${route.permissionCallback}',`;
    } else {
        args += `\n        'permission_callback' => '__return_true',`;
    }

    if (route.params && route.params.length > 0) {
        args += `\n        'args' => [`;
        route.params.forEach(param => {
            args += `\n            '${param.name}' => [\n                'validate_callback' => function($param, $request, $key) {\n                    return ${param.type === 'INT' ? 'is_numeric($param)' : 'is_string($param)'};\n                }\n            ],`;
        });
        args += `\n        ],`;
    }

    args += `\n    ]`;

    return `register_rest_route( '${namespace}', '${path}', ${args} );`;
}
