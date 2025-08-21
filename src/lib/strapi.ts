const {VITE_STRAPI_HOST,VITE_STRAPI_TOKEN,VITE_TEST} = import.meta.env;

export function queryStrapi(url:string){
    console.log(`Querying Strapi API: ${VITE_TEST}`);
    return fetch(`${VITE_STRAPI_HOST}/api/${url}`, {
        headers: {
            Authorization: `Bearer ${VITE_STRAPI_TOKEN}`
        }
    }).then((res) => res.json())
        .catch((err) => {
            console.error(err);
        });
}